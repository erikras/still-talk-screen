import { Column, Screen, Text } from "@still-react/react";
import { formatTime } from "./time.js";

export interface HalfHorizontalProps {
  now: Date;
}

export default function HalfHorizontal({ now }: HalfHorizontalProps) {
  return (
    <Screen background="white" padding={24} gap={8}>
      <Column flex={1} minHeight={0} gap={8} justify="center" align="start">
        <Text size="xlarge" weight={700}>
          Rendering React at
        </Text>
        <Text size="mega" weight={700}>
          0.0011 FPS
        </Text>
        <Text size="large" color="dark">
          Rendered {formatTime(now)}
        </Text>
      </Column>
    </Screen>
  );
}
