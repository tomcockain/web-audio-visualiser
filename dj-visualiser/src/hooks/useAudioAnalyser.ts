import { useEffect, useRef, useState, useCallback } from "react";

export const useAudioAnalyser = ({ fftSize = 256 }: { fftSize: number }) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stopAudio = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    audioCtxRef.current?.close();
    audioCtxRef.current = null;
    analyserRef.current = null;

    setIsActive(false);
  }, []);

  console.log(analyserRef);

  const attachStreamToAnalyser = useCallback(
    (stream: MediaStream) => {
      stopAudio();
      streamRef.current = stream;
      const ctx = new AudioContext({ latencyHint: "interactive" });
      console.log(ctx);

      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = fftSize;
      analyserRef.current = analyser;
      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);
      setError(null);
      setIsActive(true);
    },
    [fftSize, stopAudio],
  );

  // takes audio coming into your device (e.g. dj hardware from usb)
  const startInputAudio = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      attachStreamToAnalyser(stream);
    } catch {
      setError("Could not access audio input");
    }
  }, [attachStreamToAnalyser]);

  // takes audio outputing from your device
  const startSystemAudio = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      console.log("stream", stream);
      stream.getVideoTracks().forEach((track) => track.stop());

      if (stream.getAudioTracks().length === 0) {
        setError("No audio shared");
        return;
      }
      attachStreamToAnalyser(stream);
    } catch (error) {
      console.log(error);

      setError("System audio capture was cancelled");
    }
  }, [attachStreamToAnalyser]);

  useEffect(() => {
    return () => stopAudio();
  }, [stopAudio]);

  return {
    analyserRef,
    isActive,
    error,
    startInputAudio,
    startSystemAudio,
    stopAudio,
  };
};
