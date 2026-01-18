"use client";

import { useEffect, useState, useCallback } from "react";
import { Item } from "../types/item";

type UseTeleprompterReturn = {
  playing: boolean;
  setPlaying: (playing: boolean) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  font: number;
  setFont: (font: number) => void;
  lineHeight: number;
  setLineHeight: (lineHeight: number) => void;
  mirror: boolean;
  setMirror: (mirror: boolean) => void;
  marginX: number;
  setMarginX: (marginX: number) => void;
  fullscreen: boolean;
  toggleFullscreen: () => void;
  controlsVisible: boolean;
  toggleControls: () => void;
  handleReset: () => void;
  handleSelect: (item: Item) => void;
};

export function useTeleprompter(): UseTeleprompterReturn {
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(70);
  const [font, setFont] = useState(42);
  const [lineHeight, setLineHeight] = useState(1.55);
  const [mirror, setMirror] = useState(false);
  const [marginX, setMarginX] = useState(22);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      try {
        await document.documentElement.requestFullscreen();
        setFullscreen(true);
      } catch (err) {
        console.error("Failed to enter fullscreen", err);
      }
    } else {
      try {
        await document.exitFullscreen();
        setFullscreen(false);
      } catch (err) {
        console.error("Failed to exit fullscreen", err);
      }
    }
  }, []);

  const toggleControls = useCallback(() => {
    setControlsVisible(prev => !prev);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    let raf: number | null = null;
    let last = 0;

    const stage = document.getElementById("stage");
    if (!stage) return;

    const tick = (t: number) => {
      if (!playing) return;
      if (!last) last = t;
      const dt = (t - last) / 1000;
      last = t;

      stage.scrollTop += speed * dt;

      const reachedBottom = stage.scrollTop + stage.clientHeight >= stage.scrollHeight - 2;
      if (reachedBottom) setPlaying(false);

      raf = requestAnimationFrame(tick);
    };

    if (playing) raf = requestAnimationFrame(tick);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      last = 0;
    };
  }, [playing, speed]);

  const handleReset = useCallback(() => {
    const stage = document.getElementById("stage");
    if (stage) stage.scrollTop = 0;
    setPlaying(false);
  }, []);

  const handleSelect = useCallback(() => {
    const stage = document.getElementById("stage");
    if (stage) stage.scrollTop = 0;
    setPlaying(false);
  }, []);

  return {
    playing,
    setPlaying,
    speed,
    setSpeed,
    font,
    setFont,
    lineHeight,
    setLineHeight,
    mirror,
    setMirror,
    marginX,
    setMarginX,
    fullscreen,
    toggleFullscreen,
    controlsVisible,
    toggleControls,
    handleReset,
    handleSelect,
  };
}
