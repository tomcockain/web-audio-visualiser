import { useEffect, useState } from "react";
import { Progress } from "@mantine/core";

interface VolumeMeterProps {
  analyserRef: React.RefObject<AnalyserNode | null>;
  isActive: boolean;
}

export const VolumeMeter = ({ analyserRef, isActive }: VolumeMeterProps) => {
  const [volume, setVolume] = useState(0);

  useEffect(() => {
    if (!isActive || !analyserRef.current) {
      setVolume(0);
      return;
    }
    const analyser = analyserRef.current;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    let rafId = 0;
    const updateVolume = () => {
      rafId = requestAnimationFrame(updateVolume);
      analyser.getByteFrequencyData(dataArray);
      const sum = dataArray.reduce((acc, val) => acc + val, 0);
      const average = sum / dataArray.length;
      // mutliply by 150 instead of 100 as average volume will be around 50%
      setVolume(Math.min(100, Math.round((average / 255) * 150)));
    };
    updateVolume();

    return () => cancelAnimationFrame(rafId);
  }, [isActive, analyserRef]);

  return (
    <Progress
      value={volume}
      color="teal"
      size="xl"
      radius="md"
      transitionDuration={50}
    />
  );
};
