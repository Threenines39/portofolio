"use client";
/**
 * ID card 3D bergantung tali lanyard dengan fisika Rapier (pola komponen Lanyard React Bits).
 * Perbedaan dari aslinya: kartu & tali dibuat prosedural (CanvasTexture) sehingga tidak
 * memerlukan file .glb — foto dan teks kartu diambil dari `profile` di data/portfolio.ts.
 * Kartu dapat di-drag dan akan berayun kembali secara alami.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, extend, useFrame, type ThreeElement } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
  type RigidBodyProps,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { profile } from "@/data/portfolio";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: Omit<ThreeElement<typeof MeshLineMaterial>, "args"> & {
      args?: ConstructorParameters<typeof MeshLineMaterial>;
    };
  }
}

const CARD_W = 1.6;
const CARD_H = 2.25;

/* ---------- Tekstur prosedural ---------- */

function useCardTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 900;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);

  useEffect(() => {
    const canvas = texture.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d")!;
    const W = canvas.width;
    const H = canvas.height;

    const draw = (photo?: HTMLImageElement) => {
      // latar kartu
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#f5f0fa");
      bg.addColorStop(1, "#ddd0ec");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // header kecil
      ctx.fillStyle = "#3b0764";
      ctx.font = "700 30px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(profile.universityShort, W / 2, 70);

      // area foto
      const px = 150, py = 110, pw = 430, ph = 600;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 24);
      ctx.clip();
      if (photo) {
        const s = Math.max(pw / photo.width, ph / photo.height);
        const dw = photo.width * s;
        const dh = photo.height * s;
        ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
      } else {
        const g = ctx.createLinearGradient(px, py, px + pw, py + ph);
        g.addColorStop(0, "#c4b5fd");
        g.addColorStop(0.5, "#e9d5ff");
        g.addColorStop(1, "#a5f3fc");
        ctx.fillStyle = g;
        ctx.fillRect(px, py, pw, ph);
        // siluet placeholder
        ctx.fillStyle = "rgba(59,7,100,0.25)";
        ctx.beginPath();
        ctx.arc(px + pw / 2, py + 230, 90, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(px + pw / 2, py + ph + 40, 190, 260, 0, Math.PI, 0);
        ctx.fill();
      }
      ctx.restore();

      // teks vertikal besar di kiri
      ctx.save();
      ctx.translate(105, py + ph);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = "#2e0249";
      ctx.font = "900 78px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(profile.cardLabel, 0, 0, ph);
      ctx.restore();

      // nama
      ctx.fillStyle = "#2e0249";
      ctx.font = "800 46px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(profile.name.toUpperCase(), W / 2, 790, W - 80);
      ctx.fillStyle = "#6d28d9";
      ctx.font = "600 26px monospace";
      ctx.fillText(profile.role.toUpperCase(), W / 2, 840, W - 80);

      texture.needsUpdate = true;
    };

    draw();
    if (profile.cardPhoto) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => draw(img);
      img.src = profile.cardPhoto;
    }
  }, [texture]);

  return texture;
}

function useBandTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#2e0249";
    ctx.fillRect(0, 0, 512, 64);
    ctx.fillStyle = "#7c3aed";
    ctx.fillRect(0, 0, 512, 6);
    ctx.fillRect(0, 58, 512, 6);
    ctx.fillStyle = "#f5f0fa";
    ctx.font = "700 26px sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(`${profile.cardLabel} • ${profile.initials} •`, 16, 33);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }, []);
}

/* ---------- Band + kartu ---------- */

function Band({ maxSpeed = 50, minSpeed = 0 }) {
  const band = useRef<THREE.Mesh>(null);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const lerped = useRef<{ j1?: THREE.Vector3; j2?: THREE.Vector3 }>({});

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  const segmentProps: RigidBodyProps = {
    type: "dynamic",
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  const cardTexture = useCardTexture();
  const bandTexture = useBandTexture();
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
  );
  curve.curveType = "chordal";

  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, CARD_H / 2 + 0.33, 0]]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current) return;

    // haluskan titik tengah tali agar tidak bergetar
    const dt = Math.min(delta, 1 / 30);
    (["j1", "j2"] as const).forEach((key) => {
      const body = key === "j1" ? j1.current : j2.current;
      const t = body.translation();
      const cur = (lerped.current[key] ??= new THREE.Vector3(t.x, t.y, t.z));
      const target = new THREE.Vector3(t.x, t.y, t.z);
      const clamped = Math.max(0.1, Math.min(1, cur.distanceTo(target)));
      cur.lerp(target, dt * (minSpeed + clamped * (maxSpeed - minSpeed)));
    });

    curve.points[0].copy(j3.current.translation() as THREE.Vector3);
    curve.points[1].copy(lerped.current.j2!);
    curve.points[2].copy(lerped.current.j1!);
    curve.points[3].copy(fixed.current.translation() as THREE.Vector3);
    (band.current?.geometry as unknown as MeshLineGeometry | undefined)?.setPoints(curve.getPoints(32));

    // kartu cenderung kembali menghadap depan
    ang.copy(card.current.angvel() as THREE.Vector3);
    rot.copy(card.current.rotation() as unknown as THREE.Vector3);
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
  });

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[2, 0, 0]} ref={card} {...segmentProps} type={dragged ? "kinematicPosition" : "dynamic"}>
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.01]} />
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              (e.target as Element).releasePointerCapture?.(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              const t = card.current.translation();
              drag(new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(t.x, t.y, t.z)));
            }}
          >
            {/* badan kartu */}
            <RoundedBox args={[CARD_W, CARD_H, 0.03]} radius={0.06} smoothness={4}>
              <meshPhysicalMaterial color="#f4effa" clearcoat={1} clearcoatRoughness={0.15} roughness={0.5} />
            </RoundedBox>
            {/* sisi depan bertekstur */}
            <mesh position={[0, 0, 0.0165]}>
              <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
              <meshPhysicalMaterial map={cardTexture} clearcoat={1} clearcoatRoughness={0.2} roughness={0.6} />
            </mesh>
            {/* sisi belakang */}
            <mesh position={[0, 0, -0.0165]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
              <meshStandardMaterial color="#2e0249" roughness={0.6} />
            </mesh>
            {/* klip logam */}
            <mesh position={[0, CARD_H / 2 + 0.08, 0]}>
              <boxGeometry args={[0.36, 0.16, 0.06]} />
              <meshStandardMaterial color="#b8b4c4" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0, CARD_H / 2 + 0.24, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.09, 0.025, 12, 24]} />
              <meshStandardMaterial color="#b8b4c4" metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={new THREE.Vector2(1000, 1000)}
          useMap={1}
          map={bandTexture}
          repeat={new THREE.Vector2(-4, 1)}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}

type Props = { className?: string; gravity?: [number, number, number] };

export default function Lanyard3D({ className = "", gravity = [0, -40, 0] }: Props) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 30], fov: 16 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={1 / 60} interpolate>
          <Band />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
          <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
