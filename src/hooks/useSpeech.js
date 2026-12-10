import { useCallback, useEffect, useState } from "react";

const synth = window.speechSynthesis;

// Warm up the voice list (Chrome loads voices asynchronously)
synth.getVoices();
synth.onvoiceschanged = () => synth.getVoices();

function pickArabicVoice() {
  const norm = (v) => v.lang.replace("_", "-").toLowerCase();
  const voices = synth.getVoices();
  return (
    voices.find((v) => norm(v) === "ar-ma") ||
    voices.find((v) => norm(v).startsWith("ar")) ||
    null
  );
}

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);

  const stop = useCallback(() => {
    synth.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback((text) => {
    if (!text) return;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickArabicVoice();
    if (voice) utter.voice = voice;
    utter.lang = voice?.lang || "ar-SA";
    utter.rate = 0.9;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    synth.speak(utter);
    setSpeaking(true);
  }, []);

  const toggle = useCallback(
    (text) => (speaking ? stop() : speak(text)),
    [speaking, speak, stop]
  );

  useEffect(() => () => synth.cancel(), []);

  return { speaking, toggle, stop };
}