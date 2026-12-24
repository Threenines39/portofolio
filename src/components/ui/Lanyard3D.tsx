"use client";
/**
 * ID card 3D bergantung tali lanyard dengan fisika Rapier (pola komponen Lanyard React Bits).
 * Perbedaan dari aslinya: kartu & tali dibuat prosedural (CanvasTexture) sehingga tidak
 * memerlukan file .glb — foto dan teks kartu diambil dari `profile` di data/portfolio.ts.
 * Kartu dapat di-drag dan akan berayun kembali secara alami.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useInView, useReducedMotion } from "motion/react";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import {
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { profile } from "@/data/portfolio";

const CAMERA_Z = 30;
const FOV = 11.65;
const HALF_VIEW = CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const BAND_WIDTH = 0.18;
const RING_RADIUS = 0.09;
const CARD_W = 1.6;
const CARD_H = 2.25;
const CLIP_X = -0.15;
const CLIP_Y = CARD_H / 2 + 0.24;

/* ---------- Tekstur prosedural ---------- */

function useCardTexture() {
  const invalidate = useThree((state) => state.invalidate);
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
        // Gunakan inisial profil dan bentuk dari ikon situs bila foto belum tersedia.
        const g = ctx.createLinearGradient(px, py, px + pw, py + ph);
        g.addColorStop(0, "#260442");
        g.addColorStop(1, "#6d28d9");
        ctx.fillStyle = g;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = "#a78bfa";
        ctx.lineWidth = 20;
        for (const radius of [162, 207, 252]) {
          ctx.beginPath();
          ctx.arc(px + 90, py + ph, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.lineWidth = 33;
        ctx.beginPath();
        ctx.arc(px + 300, py + 90, 115, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#ec4899";
        ctx.beginPath();
        ctx.arc(px + 112, py + 122, 37, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.font = "900 150px sans-serif";
        ctx.fillText(profile.initials, px + pw / 2, py + 355, pw - 50);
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
      invalidate();
    };

    draw();
    if (profile.cardPhoto) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => draw(img);
      img.src = profile.cardPhoto;
      return () => { img.onload = null; };
    }
  }, [texture, invalidate]);

  return texture;
}

function useBandTexture(compact: boolean) {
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
    ctx.font = compact ? "700 32px sans-serif" : "700 26px sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    const label = compact ? profile.initials : `${profile.cardLabel} • ${profile.initials}`;
    ctx.fillText(label, 256, 33, 460);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [compact]);
}

/* ---------- Band + kartu ---------- */

function BadgeScene({ reduced }: { reduced: boolean }) {
  const size = useThree((state) => state.size);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const compact = size.height < 360;
  const zoom = compact ? HALF_VIEW / 1.93 : Math.min(1, 2.35 * size.width / size.height, 1000 / size.height);
  const halfHeight = HALF_VIEW / zoom;

  // Titik gantung (0, 0) selalu tepat di tengah sisi atas kanvas.
  useLayoutEffect(() => {
    camera.position.y = -halfHeight;
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    invalidate();
  }, [camera, halfHeight, invalidate, zoom]);

  // Tambah panjang hanya per satuan utuh agar sendi tidak dibuat ulang tiap piksel saat resize.
  const length = compact ? 0.95 : 2.15 + Math.round(halfHeight - HALF_VIEW);
  return <Band key={length} length={length} halfWidth={halfHeight * size.width / size.height} reduced={reduced} />;
}

type Drag = { grabOffset: THREE.Vector3; clipOffset: THREE.Vector3 };

function Band({ length, halfWidth, reduced }: { length: number; halfWidth: number; reduced: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  const band = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const fixed = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const target = useMemo(() => new THREE.Vector3(), []);
  const clip = useMemo(() => new THREE.Vector3(), []);
  const cardTexture = useCardTexture();
  const bandTexture = useBandTexture(length < 1);
  const [dragged, drag] = useState<Drag | null>(null);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed, card, [[0, 0, 0], [CLIP_X, CLIP_Y, 0], length]);

  // Rapier meneruskan kecepatan pointer ketika kartu kembali dinamis.
  // Batasi momentum satu kali saat dilepas, termasuk setelah sapuan cepat.
  useEffect(() => {
    if (dragged || !card.current) return;
    const { x, y } = card.current.linvel();
    card.current.setLinvel(target.set(x, y, 0).clampLength(0, 1.6), true);
    invalidate();
  }, [dragged, invalidate, target]);

  useEffect(() => {
    if (!hovered && !dragged) return;
    const previous = document.body.style.cursor;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = previous;
    };
  }, [hovered, dragged]);

  useEffect(() => () => {
    cardTexture.dispose();
    bandTexture.dispose();
  }, [bandTexture, cardTexture]);

  // Sebelum langkah fisika, proyeksikan pointer ke bidang kartu dan batasi tarikan
  // di dalam jangkauan tali agar kartu tidak menyentak saat dilepas.
  useFrame(({ pointer, camera }) => {
    if (!dragged || !card.current) return;
    target.set(pointer.x, pointer.y, 0.5).unproject(camera).sub(camera.position);
    target.multiplyScalar(-camera.position.z / target.z).add(camera.position).sub(dragged.grabOffset);

    const limit = Math.max(0, halfWidth - CARD_W / 2 - 0.16);
    target.x = THREE.MathUtils.clamp(target.x, -limit, limit);
    target.add(dragged.clipOffset);
    const minDrop = Math.min(1, length * 0.5);
    const reach = Math.sqrt(length ** 2 - minDrop ** 2);
    target.x = THREE.MathUtils.clamp(target.x, -reach, reach);
    target.y = THREE.MathUtils.clamp(target.y, -Math.sqrt(length ** 2 - target.x ** 2), -minDrop);
    target.sub(dragged.clipOffset);
    target.z = 0;
    card.current.wakeUp();
    card.current.setNextKinematicTranslation(target);
  }, -2);

  // Baca posisi cincin setelah interpolasi Rapier. Satu pita datar menghindari
  // lipatan pada sambungan dan menjaga ukuran cetakan saat pita memendek.
  useFrame(() => {
    if (!ring.current || !band.current) return;
    ring.current.getWorldPosition(clip);
    const span = Math.max(0, clip.length() - RING_RADIUS / 2);
    band.current.rotation.z = Math.atan2(clip.y, clip.x);
    band.current.position.copy(clip).setLength(span / 2);
    band.current.scale.x = span;
    bandTexture.repeat.x = span / (BAND_WIDTH * 8);
    bandTexture.offset.x = (1 - bandTexture.repeat.x) / 2;
  });

  return (
    <>
      <RigidBody ref={fixed} type="fixed" colliders={false} />
      <RigidBody
        position={[reduced ? 0 : 0.52, -length - CLIP_Y, 0]}
        rotation={[0, 0, reduced ? Math.atan2(CLIP_X, CLIP_Y) : 0.1]}
        ref={card}
        colliders={false}
        enabledTranslations={[true, true, false]}
        enabledRotations={[false, false, true]}
        angularDamping={4}
        linearDamping={4}
        type={dragged ? "kinematicPosition" : "dynamic"}
      >
        <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.01]} />
        <group
          onPointerOver={() => hover(true)}
          onPointerOut={() => hover(false)}
          onPointerCancel={() => drag(null)}
          onPointerUp={(e) => {
            (e.target as Element).releasePointerCapture?.(e.pointerId);
            drag(null);
          }}
          onPointerDown={(e) => {
            if (!ring.current) return;
            e.stopPropagation();
            invalidate();
            (e.target as Element).setPointerCapture?.(e.pointerId);
            const center = e.eventObject.getWorldPosition(new THREE.Vector3());
            drag({
              grabOffset: e.point.clone().sub(center),
              clipOffset: ring.current.getWorldPosition(new THREE.Vector3()).sub(center),
            });
          }}
        >
          {/* badan kartu */}
          <RoundedBox args={[CARD_W, CARD_H, 0.03]} radius={0.06} smoothness={4}>
            <meshPhysicalMaterial color="#f4effa" clearcoat={1} clearcoatRoughness={0.15} roughness={0.5} />
          </RoundedBox>
          {/* sisi depan bertekstur */}
          <mesh position={[0, 0, 0.0165]}>
            <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
            <meshBasicMaterial map={cardTexture} toneMapped={false} />
          </mesh>
          {/* sisi belakang */}
          <mesh position={[0, 0, -0.0165]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
            <meshStandardMaterial color="#2e0249" roughness={0.6} />
          </mesh>
          {/* klip logam */}
          <mesh position={[CLIP_X, CARD_H / 2 + 0.08, 0]}>
            <boxGeometry args={[0.36, 0.16, 0.06]} />
            <meshStandardMaterial color="#b8b4c4" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh ref={ring} position={[CLIP_X, CLIP_Y, 0]}>
            <torusGeometry args={[RING_RADIUS, 0.025, 12, 24]} />
            <meshStandardMaterial color="#b8b4c4" metalness={0.9} roughness={0.25} />
          </mesh>
        </group>
      </RigidBody>
      <mesh ref={band}>
        <planeGeometry args={[1, BAND_WIDTH]} />
        <meshBasicMaterial map={bandTexture} toneMapped={false} />
      </mesh>
    </>
  );
}

type Props = { className?: string; gravity?: [number, number, number] };

export default function Lanyard3D({ className = "", gravity = [0, -40, 0] }: Props) {
  const wrapper = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapper);
  const reduced = useReducedMotion();

  return (
    <div ref={wrapper} className={className}>
      <Canvas
        camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
        frameloop={inView ? "demand" : "never"}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={1 / 60} interpolate updatePriority={-1}>
          <BadgeScene reduced={!!reduced} />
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
