import { usePersistedFlag } from './usePersistedFlag';

// Preferência de canhoto — compartilhada pelas telas Acordes e Escalas via
// App.tsx (ambas usam ShapeFretboard). Ao contrário do estado de
// tom/qualidade/escala, essa é persistida: não faz sentido o usuário ter que
// reconfigurar a cada abertura do app.
export function useLeftHanded() {
  const [leftHanded, toggleLeftHanded] = usePersistedFlag('@puretuner/leftHanded');
  return { leftHanded, toggleLeftHanded };
}
