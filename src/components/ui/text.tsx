import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Platform, Text as RNText, type Role } from 'react-native';

import { cn } from '@/lib/utils';

const textVariants = cva(cn('text-foreground', Platform.select({ web: 'select-text' })), {
  variants: {
    variant: {
      default: 'font-sans text-base',
      h1: cn('text-center font-sans-bold text-4xl tracking-tight', Platform.select({ web: 'scroll-m-20 text-balance' })),
      h2: cn(
        'border-b border-border pb-2 font-sans-semibold text-3xl tracking-tight',
        Platform.select({ web: 'scroll-m-20 first:mt-0' }),
      ),
      h3: cn('font-sans-semibold text-2xl tracking-tight', Platform.select({ web: 'scroll-m-20' })),
      h4: cn('font-sans-semibold text-xl tracking-tight', Platform.select({ web: 'scroll-m-20' })),
      p: 'mt-3 font-sans text-base leading-7 sm:mt-6',
      muted: 'font-sans text-sm text-muted-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type TextVariantProps = VariantProps<typeof textVariants>;
type TextVariant = NonNullable<TextVariantProps['variant']>;

const ROLE: Partial<Record<TextVariant, Role>> = {
  h1: 'heading',
  h2: 'heading',
  h3: 'heading',
  h4: 'heading',
};

const ARIA_LEVEL: Partial<Record<TextVariant, string>> = {
  h1: '1',
  h2: '2',
  h3: '3',
  h4: '4',
};

const TextClassContext = React.createContext<string | undefined>(undefined);

const Text = React.forwardRef<
  React.ComponentRef<typeof RNText>,
  React.ComponentProps<typeof RNText> & TextVariantProps
>(function Text({ className, variant = 'default', ...props }, ref) {
  const textClass = React.useContext(TextClassContext);

  return (
    <RNText
      ref={ref}
      className={cn(textVariants({ variant }), textClass, className)}
      role={variant ? ROLE[variant] : undefined}
      aria-level={variant ? ARIA_LEVEL[variant] : undefined}
      {...props}
    />
  );
});

export { Text, TextClassContext };
