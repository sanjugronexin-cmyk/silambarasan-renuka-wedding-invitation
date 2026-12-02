"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const media = "https://elegant-wedding-invitation-9obl.vercel.app/assets/media";

export function InvitationOpening({ children }: { readonly children: ReactNode }) {
  const [stage, setStage] = useState<"closed" | "playing" | "open">("closed");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const invitation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stage !== "open") return;
    invitation.current?.focus({ preventScroll: true });
    const sectionId = window.location.hash.slice(1);
    if (sectionId) document.getElementById(sectionId)?.scrollIntoView();
  }, [stage]);

  function openInvitation() {
    setStage("playing");
    void audio.current?.play().catch(() => setMusicPlaying(false));
    const opening = video.current;
    if (!opening) {
      setStage("open");
      return;
    }
    void opening.play().catch(() => setStage("open"));
  }

  function toggleMusic() {
    const track = audio.current;
    if (!track) return;
    if (track.paused) {
      void track.play().catch(() => setMusicPlaying(false));
    } else {
      track.pause();
    }
  }

  return (
    <>
      <audio
        ref={audio}
        src={`${media}/wedding-audio.mpeg`}
        preload="metadata"
        loop
        onPlaying={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
        onError={() => setMusicPlaying(false)}
      />
      {stage === "open" ? (
        <div ref={invitation} tabIndex={-1} className="outline-none">
          {children}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label="Wedding music"
            aria-pressed={musicPlaying}
            className="fixed bottom-4 right-4 z-50 grid size-11 place-items-center rounded-full bg-[#681d1e] text-[#fff3d9] shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#681d1e]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              {musicPlaying ? (
                <path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />
              ) : (
                <path d="m16 9 6 6m0-6-6 6" />
              )}
            </svg>
          </button>
        </div>
      ) : (
        <section
          aria-label="Wedding invitation opening"
          className="relative h-[100svh] w-full overflow-hidden bg-[#381910]"
        >
          <video
            ref={video}
            src={`${media}/intro-video.mp4`}
            poster={`${media}/intro-video-poster.jpeg`}
            muted
            playsInline
            preload="metadata"
            onEnded={() => setStage("open")}
            onError={() => {
              if (stage === "playing") setStage("open");
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {stage === "closed" && (
            <button
              type="button"
              onClick={openInvitation}
              className="absolute bottom-[12%] left-1/2 min-h-11 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#f2c975] bg-[#681d1e] px-6 py-3 font-invitation-heading text-[#fff3d9] shadow-lg"
            >
              Open Invitation
            </button>
          )}
          {stage === "playing" && (
            <button
              type="button"
              onClick={() => setStage("open")}
              className="absolute bottom-4 right-4 rounded-full bg-black/65 px-4 py-2 text-sm text-white"
            >
              Skip intro
            </button>
          )}
        </section>
      )}
    </>
  );
}
