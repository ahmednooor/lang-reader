import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

export function readStored(name: string): string | null {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(name);
  }
  const file = new File(Paths.document, name);
  return file.exists ? file.textSync() : null;
}

export function writeStored(name: string, value: string) {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(name, value);
    return;
  }
  const file = new File(Paths.document, name);
  if (!file.exists) file.create();
  file.writeSync(value);
}

export function removeStored(name: string) {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(name);
    return;
  }
  const file = new File(Paths.document, name);
  if (file.exists) file.delete();
}
