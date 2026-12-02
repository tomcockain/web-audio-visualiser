import { Alert, Badge, Container, Group, Stack, Title } from "@mantine/core";
import { useAudioAnalyser } from "./hooks/useAudioAnalyser";
import { AudioControl } from "./AnalyserNode/AudioControls";
import { VolumeMeter } from "./AnalyserNode/VolumeMeter";

export default function App() {
  const {
    analyserRef,
    isActive,
    error,
    startInputAudio,
    startSystemAudio,
    stopAudio,
  } = useAudioAnalyser({ fftSize: 256 });

  return (
    <Container size="sm" py="xl">
      <Stack gap="lg">
        <Group justify="space-between" align="center">
          <Title> Audio Signal Tester</Title>
          <Badge color={isActive ? "teal" : "gray"} variant="dot" size="lg">
            {isActive ? "Listening" : "Idle"}
          </Badge>
        </Group>
        <AudioControl
          isActive={isActive}
          onStartInput={startInputAudio}
          onStartSystem={startSystemAudio}
          onStop={stopAudio}
        />

        {error && (
          <Alert color="red" title="Audio Error">
            {error}
          </Alert>
        )}
        <VolumeMeter analyserRef={analyserRef} isActive={isActive} />
      </Stack>
    </Container>
  );
}
