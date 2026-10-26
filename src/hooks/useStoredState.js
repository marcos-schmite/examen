import { useEffect, useState } from 'react';
import { loadJSON, saveJSON } from '../utils/storage';

// useState persistido en localStorage. La clave debe ser estable durante la
// vida del componente (si cambia, remontar el componente con `key`).
export function useStoredState(key, initial) {
  const [value, setValue] = useState(() => loadJSON(key, initial));

  useEffect(() => {
    saveJSON(key, value);
  }, [key, value]);

  return [value, setValue];
}
