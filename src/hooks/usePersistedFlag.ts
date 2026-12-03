import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

// Preferência liga/desliga salva no aparelho (AsyncStorage, '1'/'0').
// Usada pelas preferências do braço (canhoto, orientação das cordas):
// o usuário não precisa reconfigurar a cada abertura do app.
export function usePersistedFlag(storageKey: string, initial = false) {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    AsyncStorage.getItem(storageKey).then(stored => {
      if (stored != null) setValue(stored === '1');
    });
  }, [storageKey]);

  const toggle = () => {
    setValue(prev => {
      const next = !prev;
      AsyncStorage.setItem(storageKey, next ? '1' : '0');
      return next;
    });
  };

  return [value, toggle] as const;
}
