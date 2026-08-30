import { useEffect, useState } from "react";
import GlowLogo from "../assets/GlowLogo";
import glowVideo from "../assets/glow-logo.mp4";
import "./SplashScreen.css";

const SplashScreen = ({ onFinish }) => {
  const [phase, setPhase] = useState("enter");
  const [hasVideoError, setHasVideoError] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 400);
    const t2 = setTimeout(() => setPhase("exit"), 1400);
    const t3 = setTimeout(() => onFinish(), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onFinish]);

  return (
    <div
      className={`splash-root splash-${phase}`}
      aria-label="GLOW Bus Management System"
      role="status"
      onClick={onFinish}
      style={{ cursor: "pointer" }}
    >
      <div className="splash-logo-wrap">
        {!hasVideoError ? (
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <video
              className="splash-logo-video"
              src={glowVideo}
              autoPlay
              muted
              playsInline
              loop
              draggable={false}
              onError={() => setHasVideoError(true)}
            />
            {/* Instant Vector Logo Fallback / Overlay so it's NEVER a blank white screen */}
            <div className="splash-fallback-logo">
              <GlowLogo width={220} />
            </div>
          </div>
        ) : (
          <div className="splash-fallback-logo" style={{ display: "block", opacity: 1 }}>
            <GlowLogo width={240} />
          </div>
        )}

        <div className="splash-tagline">
          BUS MANAGEMENT SYSTEM
        </div>

        <div className="splash-bar-track">
          <div className="splash-bar-fill" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
