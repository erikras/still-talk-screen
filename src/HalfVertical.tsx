import { Column, Screen, Text } from "@still-react/react";
import { formatTime } from "./time.js";

export interface HalfVerticalProps {
  now: Date;
}

export default function HalfVertical({ now }: HalfVerticalProps) {
  return (
    <Screen background="white" padding={24} gap={8}>
      <Column flex={1} minHeight={0} gap={16} justify="center" align="start">
        <Text size="xlarge" weight={700}>
          Rendering React at
        </Text>
        <Column gap={0} align="start">
          <Text size="mega" weight={700}>
            0.0011
          </Text>
          <Text size="mega" weight={700}>
            FPS
          </Text>
        </Column>
        <Text size="large" color="dark">
          Rendered {formatTime(now)}
        </Text>
      </Column>
    </Screen>
  );
}
