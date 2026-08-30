import { useEffect, useState } from "react";
import GlowLogo from "../assets/GlowLogo";
import "./SplashScreen.css";

const SplashScreen = ({ onFinish }) => {
  const [phase, setPhase] = useState("enter");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 300);
    const t2 = setTimeout(() => setPhase("exit"), 900);
    const t3 = setTimeout(() => {
      if (onFinish) onFinish();
    }, 1200);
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
      onClick={() => onFinish && onFinish()}
      style={{ cursor: "pointer" }}
    >
      <div className="splash-logo-wrap">
        <div className="splash-fallback-logo">
          <GlowLogo width={220} />
        </div>

        <div className="splash-tagline">
          BUS MANAGEMENT SYSTEM
        </div>

        <div className="splash-bar-track">
          <div className="splash-bar-fill" />
        </div>

        <span style={{ fontSize: 11, color: "#94a3b8", marginTop: 8, fontWeight: 600 }}>
          Click anywhere to enter
        </span>
      </div>
    </div>
  );
};

export default SplashScreen;
