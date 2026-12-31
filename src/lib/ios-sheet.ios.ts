import {
  ignoreSafeArea,
  interactiveDismissDisabled,
  presentationDetents,
} from '@expo/ui/swift-ui/modifiers';

export function passageModifiers(loading: boolean, keyboardOpen: boolean) {
  return [
    ignoreSafeArea({ edges: 'bottom' }),
    interactiveDismissDisabled(loading),
    presentationDetents(
      keyboardOpen ? ['large'] : [{ fraction: 0.6 }, { fraction: 0.8 }],
      { selection: keyboardOpen ? 'large' : { fraction: 0.6 } },
    ),
  ];
}

export function settingsModifiers() {
  return [ignoreSafeArea({ edges: 'bottom' })];
}
