import { ChevronDown } from 'lucide-react-native';
import { ScrollView } from 'react-native';

import { buttonVariants } from '@/components/ui/button';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Text } from '@/components/ui/text';
import { colorsFor, useScheme } from '@/lib/theme';
import { cn } from '@/lib/utils';
import { hostLocales, setHostLocale, useHostLocale } from '@/localization';

export function HostLanguagePicker() {
  const locale = useHostLocale();
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const current =
    hostLocales.find((item) => item.id === locale) ?? hostLocales[0];

  return (
    <Popover style={{ alignSelf: 'flex-start', flexShrink: 0 }}>
      <PopoverTrigger
        className={buttonVariants({ variant: 'secondary' })}
        accessibilityLabel={current.label}
      >
        <Text
          numberOfLines={1}
          style={{ writingDirection: current.rtl ? 'rtl' : 'ltr' }}
        >
          {current.label}
        </Text>
        <ChevronDown color={colors.secondaryForeground} size={16} />
      </PopoverTrigger>
      <PopoverContent side="top" align="start" className="w-auto p-2">
        <ScrollView
          style={{ maxHeight: 320 }}
          contentContainerStyle={{ gap: 4 }}
        >
          {hostLocales.map((item) => (
            <PopoverClose
              key={item.id}
              className={cn(
                buttonVariants({
                  variant: item.id === locale ? 'secondary' : 'ghost',
                }),
                'w-full self-stretch',
              )}
              onPress={() => setHostLocale(item.id)}
            >
              <Text style={{ writingDirection: item.rtl ? 'rtl' : 'ltr' }}>
                {item.label}
              </Text>
            </PopoverClose>
          ))}
        </ScrollView>
      </PopoverContent>
    </Popover>
  );
}
