"use client";

import { useEffect, useState } from "react";

const introStorageKey = "priinteve-intro-seen";
const introDuration = 2200;

export function HomeIntro() {
  const [progress, setProgress] = useState(1);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(introStorageKey) === "true") {
        document.documentElement.dataset.introSeen = "true";
        return;
      }
    } catch {
      // Keep the intro available for this visit when storage is disabled.
    }

    let frame = 0;
    let startedAt = 0;
    const animate = (time: number) => {
      if (!startedAt) startedAt = time;
      const ratio = Math.min((time - startedAt) / introDuration, 1);
      const eased = 1 - (1 - ratio) ** 3;
      setProgress(Math.min(100, Math.max(1, Math.floor(1 + eased * 99))));

      if (ratio < 1) {
        frame = window.requestAnimationFrame(animate);
        return;
      }

      try {
        window.localStorage.setItem(introStorageKey, "true");
      } catch {
        // The intro still completes even when storage is disabled.
      }
      document.documentElement.dataset.introSeen = "true";
      setFinished(true);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="home-intro"
      data-finished={finished || undefined}
      aria-hidden={finished}
    >
      <div className="home-intro-grid" aria-hidden="true" />
      <div className="home-intro-content">
        <p className="home-intro-kicker"><span>PRIINTEVE</span><span>AHMEDABAD · IN</span></p>
        <div className="home-intro-center">
          <span className="home-intro-mark" aria-hidden="true">P<span>.</span></span>
          <p>Ideas into form.<br />Systems into motion.</p>
        </div>
        <div className="home-intro-progress">
          <div className="home-intro-progress-label">
            <span>Preparing the studio</span>
            <span className="home-intro-number">{progress}%</span>
          </div>
          <div
            className="home-intro-track"
            role="progressbar"
            aria-label="Loading homepage"
            aria-valuemin={1}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
      <span className="home-intro-coordinate" aria-hidden="true">23°01&apos;N / 72°34&apos;E</span>
    </div>
  );
}
