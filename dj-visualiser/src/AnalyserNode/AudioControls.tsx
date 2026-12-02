import { Button, Group } from "@mantine/core";
import { Mic, MonitorSpeaker, Square } from "lucide-react";

interface AudioControlProps {
  isActive: boolean;
  onStartInput: () => void;
  onStartSystem: () => void;
  onStop: () => void;
}

export const AudioControl = ({
  isActive,
  onStartInput,
  onStartSystem,
  onStop,
}: AudioControlProps) => {
  return (
    <Group>
      <Button
        variant="light"
        color="violet"
        leftSection={<Mic size={16} />}
        onClick={onStartInput}
      >
        Audio Input / Mixer
      </Button>
      <Button
        variant="filled"
        color="violet"
        leftSection={<MonitorSpeaker size={16} />}
        onClick={onStartSystem}
      >
        System Audio
      </Button>
      {isActive && (
        <Button
          variant="light"
          color="red"
          leftSection={<Square size={16} />}
          onClick={onStop}
        >
          Stop
        </Button>
      )}
    </Group>
  );
};
