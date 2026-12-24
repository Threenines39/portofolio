"use client";
import { useEffect, useRef, useState } from "react";
import { Instrument_Serif } from "next/font/google";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { contacts, profile } from "@/data/portfolio";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/Icon";
import styles from "./ContactSection.module.css";

const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], preload: false });
const socialIcons = { LinkedIn: LinkedinIcon, GitHub: GithubIcon, Instagram: InstagramIcon };

function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timer.current = window.setTimeout(() => setStatus("idle"), 3500);
  }

  return (
    <div className={`copy-email ${styles.copy}`}>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        data-copied={status === "copied"}
      >
        {status === "copied" ? <Check /> : <Copy />}
      </button>
      <span aria-hidden hidden={status === "error"} className={styles.hint} data-visible={status === "copied"}>
        {status === "copied" ? "Copied" : "Copy email"}
      </span>
      <span role="status" aria-live="polite" className={status === "error" ? styles.error : "sr-only"}>
        {status === "copied" && "Copied"}
        {status === "error" && "Couldn’t copy automatically. Select the address to copy it."}
      </span>
    </div>
  );
}

function PaperPlane() {
  return (
    <svg className={styles.art} viewBox="0 0 560 430" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="flight-path" x1="0" x2="295" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c7a8ff" stopOpacity="0" />
          <stop offset=".45" stopColor="#b898f4" />
          <stop offset="1" stopColor="#efdcff" />
        </linearGradient>
        <linearGradient id="paper-far" x1="135" y1="133" x2="215" y2="244" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fffaff" />
          <stop offset=".29" stopColor="#e2d6fc" />
          <stop offset=".66" stopColor="#ae90e4" />
          <stop offset="1" stopColor="#583690" />
        </linearGradient>
        <linearGradient id="paper-fold" x1="258" y1="184" x2="295" y2="233" gradientUnits="userSpaceOnUse">
          <stop stopColor="#56348d" />
          <stop offset=".42" stopColor="#8964cc" />
          <stop offset="1" stopColor="#cfb3ff" />
        </linearGradient>
        <linearGradient id="paper-shadow" x1="260" y1="299" x2="311" y2="207" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a887eb" />
          <stop offset=".52" stopColor="#5c38a5" />
          <stop offset="1" stopColor="#1c0d37" />
        </linearGradient>
        <linearGradient id="paper-near" x1="303" y1="188" x2="459" y2="279" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fffaff" />
          <stop offset=".25" stopColor="#f1eaff" />
          <stop offset=".72" stopColor="#c7adfb" />
          <stop offset="1" stopColor="#8862c9" />
        </linearGradient>
      </defs>

      {/* The flight path uses the same Bézier handles as the hero. */}
      <g stroke="url(#flight-path)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M-12 366C105 440 237 307 156 282C84 260 130 465 288 266" strokeDasharray="5 8" />
        <path d="M84 260 237 307" strokeWidth="1" opacity=".7" />
      </g>
      <g fill="#ddc7ff">
        <circle cx="84" cy="260" r="3" />
        <circle cx="237" cy="307" r="3" />
        <rect x="152" y="278" width="8" height="8" transform="rotate(17 156 282)" />
      </g>

      <g className={styles.plane} strokeLinejoin="round">
        <path d="M100 152 511 43 267 199Z" fill="url(#paper-far)" stroke="#dfceff" />
        <path d="M267 199 511 43 264 303Z" fill="url(#paper-fold)" stroke="#b294e6" />
        <path d="M264 303 297 214 511 43Z" fill="url(#paper-shadow)" stroke="#8561c7" />
        <path d="M297 214 511 43 404 306Z" fill="url(#paper-near)" stroke="#efdeff" />
        <path d="M100 152 511 43 297 214" stroke="white" strokeWidth="1.6" />
        <path d="M267 199 511 43" stroke="#fff6ff" strokeOpacity=".6" />
      </g>
    </svg>
  );
}

export function ContactSection() {
  const [mailbox, domain] = profile.email.split("@");
  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.contact}>
      <div className="section-shell">
        <div className={styles.intro}>
          <div className={styles.copyBlock}>
            <p className={`eyebrow ${styles.label}`}>Contact</p>
            <h2 id="contact-title" className={styles.title}>
              Let’s <em className={serif.className}>talk</em>
            </h2>
            <p className={styles.invitation}>
              {profile.available && <span>I’m looking for a UI/UX internship. </span>}
              I’d love to hear what your team is building.
            </p>
            <div className={styles.actions}>
              <a href={`mailto:${profile.email}`} className={styles.email}>
                <span>{mailbox}<wbr />@{domain}</span>
                <ArrowUpRight aria-hidden />
              </a>
              <CopyEmail />
            </div>
          </div>
          <PaperPlane />
        </div>

        <ul className={styles.socials}>
          {contacts.map((contact) => {
            const Icon = socialIcons[contact.type];
            return (
              <li key={contact.type}>
                <a href={contact.href} target="_blank" rel="noopener noreferrer">
                  <Icon className={styles.brand} />
                  <span>
                    {contact.type}
                    <span className={styles.handle}>{contact.handle}</span>
                  </span>
                  <ArrowUpRight className={styles.arrow} aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
