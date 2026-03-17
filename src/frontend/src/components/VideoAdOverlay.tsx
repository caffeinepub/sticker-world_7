import { Volume2, VolumeX, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const AD_SESSION_KEY = "sticker_world_ad_shown";
const SKIP_DELAY = 5;

export function VideoAdOverlay() {
  const [visible, setVisible] = useState(false);
  const [countdown, setCountdown] = useState(SKIP_DELAY);
  const [canSkip, setCanSkip] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const shown = sessionStorage.getItem(AD_SESSION_KEY);
    if (!shown) {
      setVisible(true);
      sessionStorage.setItem(AD_SESSION_KEY, "1");
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setCanSkip(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [visible]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  const handleSkip = () => {
    if (!canSkip) return;
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-ocid="video_ad.dialog"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.88)" }}
        >
          {/* Ad container */}
          <motion.div
            initial={{ scale: 0.92, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 24 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="relative w-full max-w-2xl mx-4 rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: "oklch(0.08 0.01 260)" }}
          >
            {/* AD label badge */}
            <div
              className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded text-xs font-bold tracking-widest"
              style={{
                background: "oklch(0.62 0.22 15)",
                color: "white",
                fontFamily: "inherit",
              }}
            >
              AD
            </div>

            {/* Mute toggle */}
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="absolute top-3 right-14 z-10 w-8 h-8 flex items-center justify-center rounded-full transition-colors"
              style={{
                background: "rgba(255,255,255,0.15)",
                color: "white",
              }}
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            {/* Skip / countdown */}
            <button
              type="button"
              data-ocid="video_ad.close_button"
              onClick={handleSkip}
              disabled={!canSkip}
              className="absolute top-3 right-3 z-10 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all"
              style={{
                background: canSkip
                  ? "oklch(0.62 0.22 15)"
                  : "rgba(255,255,255,0.12)",
                color: "white",
                cursor: canSkip ? "pointer" : "default",
                border: canSkip ? "none" : "1.5px solid rgba(255,255,255,0.2)",
              }}
            >
              {canSkip ? (
                <>
                  <X className="w-3 h-3" />
                  Skip Ad
                </>
              ) : (
                `Skip in ${countdown}…`
              )}
            </button>

            {/* Video */}
            <video
              ref={videoRef}
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full block"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />

            {/* Advertiser bar */}
            <div
              className="flex items-center justify-between gap-3 px-4 py-3"
              style={{ background: "oklch(0.12 0.01 260)" }}
            >
              <p
                className="text-sm font-medium"
                style={{ color: "oklch(0.75 0.03 260)" }}
              >
                📢 Advertisement — Your ad could be here!{" "}
                <span
                  className="font-bold"
                  style={{ color: "oklch(0.62 0.22 15)" }}
                >
                  Contact us to advertise.
                </span>
              </p>
              <a
                href="mailto:mmuteeb260@gmail.com"
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-colors"
                style={{
                  background: "oklch(0.62 0.22 15)",
                  color: "white",
                }}
              >
                Advertise
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
