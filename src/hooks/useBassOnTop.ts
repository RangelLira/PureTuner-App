import { usePersistedFlag } from './usePersistedFlag';

// Orientação das cordas no braço (D-022): padrão = Mi grave embaixo (como
// sempre foi no app); ligado = Mi grave em cima. Cada pessoa aprendeu com
// uma notação, então ela escolhe. Salva no aparelho, como o canhoto.
export function useBassOnTop() {
  const [bassOnTop, toggleBassOnTop] = usePersistedFlag('@puretuner/bassOnTop');
  return { bassOnTop, toggleBassOnTop };
}
