"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useKitchen } from "@/lib/store";
import { UI } from "@/lib/text";
import { HandWatcher, HEIGHT, WIDTH, type Side } from "@/lib/wave";
import { Icon, Ring } from "./Art";

const EVERY = 40;

interface Props {
  onNext: () => void;
  onBack: () => void;
  /** Missing when this step has no timer to start. */
  onTimer?: () => void;
}

export function WaveControl({ onNext, onBack, onTimer }: Props) {
  const { lang } = useKitchen();
  const ui = UI[lang];
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"starting" | "on" | "blocked" | "none">("starting");
  const [fill, setFill] = useState({ left: 0, right: 0 });
  /** The side that was just used. It stays lit until the hand is down. */
  const [lit, setLit] = useState<Side | null>(null);
  const rtl = ui.dir === "rtl";

  const act = useEffectEvent((side: Side) => {
    if (side === "both") onTimer?.();
    else if ((side === "right") !== rtl) onNext();
    else onBack();
  });

  useEffect(() => {
    let stream: MediaStream | undefined;
    let timer: ReturnType<typeof setInterval> | undefined;
    let closed = false;
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const paint = canvas.getContext("2d", { willReadFrequently: true });
    const watcher = new HandWatcher();

    const look = () => {
      const element = video.current;
      if (!element || !paint || element.readyState < 2 || document.hidden || document.querySelector("dialog[open]")) return;
      // The same part of the picture that is on screen, mirrored, so that the right hand is on the right.
      const wide = Math.min(element.videoWidth, (element.videoHeight * 4) / 3);
      const high = Math.min(element.videoHeight, (element.videoWidth * 3) / 4);
      paint.setTransform(-1, 0, 0, 1, WIDTH, 0);
      paint.drawImage(element, (element.videoWidth - wide) / 2, (element.videoHeight - high) / 2, wide, high, 0, 0, WIDTH, HEIGHT);
      const seen = watcher.see(paint.getImageData(0, 0, WIDTH, HEIGHT).data, performance.now());
      if (seen.act) {
        act(seen.act);
        setLit(seen.act);
      } else if (!seen.held) setLit(null);
      setFill((x) => (x.left === seen.left && x.right === seen.right ? x : { left: seen.left, right: seen.right }));
    };

    const start = async () => {
      if (!navigator.mediaDevices?.getUserMedia) throw new DOMException("", "NotFoundError");
      const found = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 320 }, height: { ideal: 240 }, frameRate: { ideal: 30 } } });
      if (closed) return found.getTracks().forEach((track) => track.stop());
      stream = found;
      if (video.current) {
        video.current.srcObject = found;
        await video.current.play().catch(() => {});
      }
      setState("on");
      timer = setInterval(look, EVERY);
    };
    start().catch((error) => !closed && setState(error?.name === "NotFoundError" ? "none" : "blocked"));
    return () => {
      closed = true;
      clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  if (state === "blocked" || state === "none") return <p className="wave-problem" role="status">{ui.wave[state]}</p>;
  return (
    <figure className="wave">
      <div className="wave-view" role="img" aria-label={ui.wave.camera}>
        <video ref={video} muted playsInline />
        {(["left", "right"] as const).map((side) => {
          const next = (side === "right") !== rtl;
          const used = lit === side || lit === "both";
          return (
            <span key={side} className={`wave-zone ${side}${used ? " used" : fill[side] > 0 ? " seen" : ""}`}>
              <i><Ring value={used ? 1 : fill[side]} width={9} /><Icon name={used ? "check" : "arrow"} flip={!used && !next} /></i>
              <small>{next ? ui.next : ui.previous}</small>
            </span>
          );
        })}
      </div>
      <figcaption>{state === "starting" ? ui.wave.starting : onTimer ? ui.wave.help : ui.wave.helpPlain}<small>{ui.wave.private}</small></figcaption>
    </figure>
  );
}
