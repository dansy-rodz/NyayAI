import { useEffect, useRef, useState } from "react";

export function useTTS() {
  const speak = (text, lang="en-IN") => {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };
  const stop = () => window.speechSynthesis?.cancel();
  return { speak, stop };
}

export function useSTT({ lang="en-IN" } = {}) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recRef = useRef(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const r = new SR();
    r.lang = lang; r.continuous = false; r.interimResults = false;
    r.onresult = (e) => setTranscript(e.results[0][0].transcript);
    r.onend = () => setListening(false);
    recRef.current = r;
  }, [lang]);

  const start = () => { recRef.current?.start(); setListening(true); };
  const stop  = () => { recRef.current?.stop();  setListening(false); };

  return { listening, transcript, start, stop, setTranscript };
}
