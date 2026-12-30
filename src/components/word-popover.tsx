import { useState } from 'react';
import { useColorScheme, useWindowDimensions, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { type ReadingToken } from '@/lib/gemini';
import { colorsFor, spacing } from '@/lib/theme';
import { strings } from '@/localization';

export type WordAnchor = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type WordPopoverProps = {
  token: ReadingToken;
  anchor: WordAnchor;
  onHold: () => void;
};

const arrowSize = spacing.rem / 2;
const borderWidth = 1;

function PopoverArrow({
  left,
  pointsDown,
  color,
  borderColor,
}: {
  left: number;
  pointsDown: boolean;
  color: string;
  borderColor: string;
}) {
  const edge = pointsDown
    ? {
        bottom: -arrowSize,
        borderTopWidth: arrowSize,
        borderTopColor: borderColor,
      }
    : {
        top: -arrowSize,
        borderBottomWidth: arrowSize,
        borderBottomColor: borderColor,
      };
  const fill = pointsDown
    ? {
        bottom: -arrowSize + borderWidth,
        borderTopWidth: arrowSize - borderWidth,
        borderTopColor: color,
      }
    : {
        top: -arrowSize + borderWidth,
        borderBottomWidth: arrowSize - borderWidth,
        borderBottomColor: color,
      };

  return (
    <>
      <View
        className="absolute"
        style={{
          left,
          width: 0,
          height: 0,
          borderLeftWidth: arrowSize,
          borderRightWidth: arrowSize,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          ...edge,
        }}
      />
      <View
        className="absolute"
        style={{
          left: left + borderWidth,
          width: 0,
          height: 0,
          borderLeftWidth: arrowSize - borderWidth,
          borderRightWidth: arrowSize - borderWidth,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          ...fill,
        }}
      />
    </>
  );
}

export function WordPopover({ token, anchor, onHold }: WordPopoverProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const colors = colorsFor(scheme);
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const width = Math.min(screenWidth - spacing.rem * 2, spacing.rem * 16);
  const left = Math.min(
    Math.max(spacing.rem, anchor.x + anchor.width / 2 - width / 2),
    screenWidth - width - spacing.rem,
  );
  const above = anchor.y - size.height - spacing.rem;
  const pointsDown = above >= spacing.rem;
  const top = pointsDown
    ? above
    : Math.min(
        anchor.y + anchor.height + spacing.rem,
        screenHeight - size.height - spacing.rem,
      );
  const arrowLeft = Math.min(
    Math.max(spacing.rem, anchor.x + anchor.width / 2 - left - arrowSize),
    width - spacing.rem - arrowSize * 2,
  );

  return (
    <View className="absolute inset-0 z-10" pointerEvents="box-none">
      <View
        className="absolute gap-2 rounded-lg border border-border bg-popover p-3 shadow-md"
        onStartShouldSetResponder={() => true}
        onTouchStartCapture={onHold}
        onLayout={(event) => {
          const { width: nextWidth, height: nextHeight } =
            event.nativeEvent.layout;
          if (nextWidth !== size.width || nextHeight !== size.height) {
            setSize({ width: nextWidth, height: nextHeight });
          }
        }}
        style={{ left, top, width, opacity: size.height === 0 ? 0 : 1 }}
      >
        <Text className="font-sans-medium">{token.token}</Text>
        <View className="">
          <Text variant="muted">{strings.literalMeaning}</Text>
          <Text>{token.literalMeaning}</Text>
        </View>
        <View className="">
          <Text variant="muted">{strings.contextualMeaning}</Text>
          <Text>{token.contextualMeaning}</Text>
        </View>
        <View className="">
          <Text variant="muted">{strings.example}</Text>
          <Text>{token.example}</Text>
        </View>
        <View className="">
          <Text variant="muted">{strings.targetExample}</Text>
          <Text>{token.targetExample}</Text>
        </View>
        <PopoverArrow
          left={arrowLeft}
          pointsDown={pointsDown}
          color={colors.popover}
          borderColor={colors.border}
        />
      </View>
    </View>
  );
}
