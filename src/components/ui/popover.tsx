import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import * as PopoverPrimitive from '@rn-primitives/popover';
import * as React from 'react';
import { Platform, Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut, ReduceMotion } from 'react-native-reanimated';
import { FullWindowOverlay as RNFullWindowOverlay } from 'react-native-screens';

const Popover = PopoverPrimitive.Root;

const PopoverTrigger = PopoverPrimitive.Trigger;

const PopoverClose = PopoverPrimitive.Close;

const FullWindowOverlay = Platform.OS === 'ios' ? RNFullWindowOverlay : React.Fragment;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function NativeOnlyAnimatedView(props: React.ComponentProps<typeof AnimatedPressable>) {
  if (Platform.OS === 'web') {
    return <>{props.children}</>;
  }
  return <AnimatedPressable {...props} />;
}

function PopoverContent({
  className,
  align = 'center',
  sideOffset = 4,
  portalHost,
  overlay = true,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content> & {
  portalHost?: string;
  overlay?: boolean;
}) {
  const content = (
    <TextClassContext.Provider value="text-popover-foreground">
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-50 w-72 rounded-lg border border-border bg-popover p-4 shadow-md shadow-black/5',
          Platform.select({
            web: cn(
              'origin-[var(--radix-popover-content-transform-origin)] cursor-auto outline-none animate-in fade-in-0 zoom-in-95',
              props.side === 'bottom' && 'slide-in-from-top-2',
              props.side === 'top' && 'slide-in-from-bottom-2',
            ),
          }),
          className,
        )}
        {...props}
      />
    </TextClassContext.Provider>
  );

  return (
    <PopoverPrimitive.Portal hostName={portalHost}>
      <FullWindowOverlay>
        {overlay ? (
          <PopoverPrimitive.Overlay
            style={Platform.select({ native: StyleSheet.absoluteFill })}
            asChild={Platform.OS !== 'web'}
          >
            <NativeOnlyAnimatedView
              entering={FadeIn.duration(200).reduceMotion(ReduceMotion.System)}
              exiting={FadeOut.reduceMotion(ReduceMotion.System)}
            >
              {content}
            </NativeOnlyAnimatedView>
          </PopoverPrimitive.Overlay>
        ) : (
          content
        )}
      </FullWindowOverlay>
    </PopoverPrimitive.Portal>
  );
}

export { Popover, PopoverClose, PopoverContent, PopoverTrigger };
