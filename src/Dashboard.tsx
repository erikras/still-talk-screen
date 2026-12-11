import { Column, Row, Screen, Text } from "@still-react/react";
import { formatTime } from "./time.js";

export interface DashboardProps {
  now: Date;
}

/**
 * The talk's title slide, so the device in my hand matches the projector
 * behind me, plus the time this frame was rendered.
 */
export default function Dashboard({ now }: DashboardProps) {
  return (
    <Screen background="white" padding={40} gap={12}>
      <Column flex={1} minHeight={0} gap={24} justify="center" align="stretch">
        <Column gap={0} align="start">
          <Text size="xxxlarge" weight={700}>
            Rendering React at
          </Text>
          <Text size="giga" weight={700}>
            0.0011 FPS
          </Text>
        </Column>
        <Text size="xlarge" color="dark">
          One frame every 15 minutes
        </Text>
        <Row align="center" justify="space-between">
          <Row gap={16} align="center">
            <Text size="large" weight={700}>
              Erik Rasmussen
            </Text>
            <Text size="large" color="dark">
              @erikras.com
            </Text>
          </Row>
          <Text size="large" weight={700}>
            Rendered {formatTime(now)}
          </Text>
        </Row>
      </Column>
    </Screen>
  );
}
