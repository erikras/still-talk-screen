import { Column, Screen, Text } from "@still-react/react";
import { formatTime } from "./time.js";

export interface QuadrantProps {
  now: Date;
}

export default function Quadrant({ now }: QuadrantProps) {
  return (
    <Screen background="white" padding={12} gap={8}>
      <Column flex={1} minHeight={0} gap={4} justify="center" align="center">
        <Text size="xxlarge" weight={700}>
          0.0011 FPS
        </Text>
        <Text size="base" color="dark">
          Rendered {formatTime(now)}
        </Text>
      </Column>
    </Screen>
  );
}
