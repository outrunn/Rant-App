import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      
      // Convert audio blobs to base64 for storage
      const storageValue = valueToStore.map ? valueToStore.map(item => {
        if (item.audioBlob) {
          return {
            ...item,
            audioBlob: null, // We'll handle this separately
            audioBlobStored: true
          };
        }
        return item;
      }) : valueToStore;
      
      window.localStorage.setItem(key, JSON.stringify(storageValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

// Custom hook specifically for rants with audio blob handling
export function useRantsStorage() {
  const [rants, setRants] = useLocalStorage('anonymous-rants', []);

  const saveRant = (rant) => {
    // For now, we'll store rants in memory only since audio blobs are complex to persist
    // When connecting to Supabase later, we'll upload the audio files there
    setRants(currentRants => [...currentRants, rant]);
  };

  const deleteRant = (rantId) => {
    setRants(currentRants => currentRants.filter(rant => rant.id !== rantId));
  };

  const clearRants = () => {
    setRants([]);
  };

  return {
    rants,
    saveRant,
    deleteRant,
    clearRants
  };
}
