import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { View } from 'react-native';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Text } from '@/components/ui/text';
import type { ReadingToken, TextDirection } from '@/lib/gemini';
import { spacing } from '@/lib/theme';
import { useStrings } from '@/localization';

type TokenTrigger = ComponentRef<typeof Text> & { close: () => void };

const popoverGap = spacing.rem / 2;

export function PassageToken({
  token,
  index,
  active,
  direction,
  topInset,
  closers,
  onOpen,
  onClose,
}: {
  token: ReadingToken;
  index: number;
  active: boolean;
  direction: TextDirection;
  topInset: number;
  closers: Map<number, () => void>;
  onOpen: (index: number) => void;
  onClose: (index: number) => void;
}) {
  const strings = useStrings();
  const ref = useRef<TokenTrigger>(null);
  const anchorY = useRef<number | null>(null);
  const contentHeight = useRef(0);
  const [below, setBelow] = useState(false);

  function placePopover() {
    const y = anchorY.current;
    const height = contentHeight.current;
    if (y === null || height === 0) return;
    const next = y - topInset < height + popoverGap;
    setBelow((current) => (current === next ? current : next));
  }

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    closers.set(index, () => node.close());
    return () => {
      closers.delete(index);
    };
  }, [closers, index]);

  if (token.token.includes('\n')) {
    return <View style={{ width: '100%' }} />;
  }

  return (
    <Popover
      style={{ alignSelf: 'flex-start' }}
      onOpenChange={(open) => {
        if (!open) {
          anchorY.current = null;
          setBelow(false);
          onClose(index);
          return;
        }
        ref.current?.measure((_x, _y, _width, _height, _pageX, pageY) => {
          anchorY.current = pageY;
          placePopover();
        });
        onOpen(index);
      }}
    >
      <PopoverTrigger asChild>
        <Text
          ref={ref}
          className={
            active
              ? `bg-highlight text-2xl leading-loose tracking-wide`
              : `text-2xl leading-loose tracking-wide`
          }
          style={{ writingDirection: direction }}
        >
          {token.token}
        </Text>
      </PopoverTrigger>
      <PopoverContent
        overlay={false}
        side={below ? 'bottom' : 'top'}
        sideOffset={popoverGap}
        align="center"
        className="w-64 gap-2"
        onLayout={(event) => {
          contentHeight.current = event.nativeEvent.layout.height;
          placePopover();
        }}
      >
        <Text className="font-sans-medium">{token.token}</Text>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.literalMeaning}
          </Text>
          <Text>{token.literalMeaning}</Text>
        </View>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.contextualMeaning}
          </Text>
          <Text>{token.contextualMeaning}</Text>
        </View>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.example}
          </Text>
          <Text>{token.example}</Text>
        </View>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.targetExample}
          </Text>
          <Text style={{ writingDirection: direction }}>
            {token.targetExample}
          </Text>
        </View>
      </PopoverContent>
    </Popover>
  );
}
