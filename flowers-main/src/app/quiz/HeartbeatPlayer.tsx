"use client";

import React, { useEffect, useRef } from "react";
import { API_URL } from "../../config/config";

const HeartbeatPlayer = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const playingRef = useRef(true);

  const loadAudio = async () => {
    const response = await fetch("/audio/heartbeat.mp3");
    const arrayBuffer = await response.arrayBuffer();
    const audioCtx = audioCtxRef.current!;
    bufferRef.current = await audioCtx.decodeAudioData(arrayBuffer);
  };

  const playBeat = (bpm: number) => {
    const source = audioCtxRef.current!.createBufferSource();
    source.buffer = bufferRef.current!;
    source.connect(audioCtxRef.current!.destination);
    source.playbackRate.value = 1; // 維持原音高

    // 根據 BPM 調整播放速度（相對於 60 為原速）
    bpm = bpm > 0 ? bpm : 60; // 確保 BPM 不為零
    source.playbackRate.value = bpm / 60;

    source.start();
  };

  const getBPM = async () => {
    const res = await fetch(`${API_URL}/pulseData`);
    const data = await res.json();
    let n = data.length;
    const bpm = data[n - 1]?.bpm || 60;
    console.log("Fetched BPM:", bpm);
    return bpm;
  };

  const startLoop = async () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.AudioContext)();
    }

    await loadAudio();
    playingRef.current = true;

    let currentBPM = 60; // 初始預設 BPM

    while (playingRef.current) {
      // 開始播放
      playBeat(currentBPM);

      // 非同步抓取新的 BPM，但不阻塞播放節奏
      getBPM().then((newBPM) => {
        if (newBPM !== currentBPM) {
          console.log("Updated BPM:", newBPM);
          currentBPM = newBPM;
        }
      });

      // 依據當前 BPM 計算間隔時間（播放 10 次心跳的時間）
      const interval = (60000 / currentBPM) * 11.3;

      await new Promise((res) => setTimeout(res, interval));
    }
  };

  useEffect(() => {
    const resumeAudio = async () => {
      if (audioCtxRef.current?.state === "suspended") {
        await audioCtxRef.current.resume();
      }
    };

    const handleInteraction = () => {
      window.removeEventListener("click", handleInteraction);
      resumeAudio();
      startLoop();
    };

    // 根據瀏覽器規定，必須使用者互動後才能播放音訊
    window.addEventListener("click", handleInteraction);

    return () => {
      playingRef.current = false;
      window.removeEventListener("click", handleInteraction);
    };
  }, []);

  return <div>{/* <h2>🎧 點擊頁面以開始心跳聲</h2> */}</div>;
};

export default HeartbeatPlayer;
