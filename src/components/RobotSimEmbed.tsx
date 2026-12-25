"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/robot-sim/index.html";

/** The simulator replay, built by scripts/sync-robot-sim.mjs. The frame grows to fit it. */
export function RobotSimEmbed() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(940);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      const h = (e.data as { type?: string; height?: number })?.height;
      if ((e.data as { type?: string })?.type === "robot-sim:height" && typeof h === "number" && h > 200) {
        setHeight(Math.ceil(h));
      }
    }
    window.addEventListener("message", onMessage);
    measure(); // the frame may have reported its height before this listener existed
    return () => window.removeEventListener("message", onMessage);
  }, []);

  function measure() {
    frame.current?.contentWindow?.postMessage({ type: "robot-sim:measure" }, window.location.origin);
  }

  return (
    <div>
      <iframe
        ref={frame}
        src={SRC}
        title="Animated replay of the robot code running in the simulator"
        loading="lazy"
        onLoad={measure}
        style={{ height }}
        className="block w-full border-0"
      />
      <a href={SRC} target="_blank" rel="noopener" className="mt-3 inline-block text-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
        Open the replay full screen <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
