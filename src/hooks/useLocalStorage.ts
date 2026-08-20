import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setValue({ ...defaultValue, ...JSON.parse(item) });
      }
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
    } finally {
      setIsLoaded(true);
    }
  }, [key]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, value, isLoaded]);

  const setStoredValue = useCallback((newValue: T | ((prev: T) => T)) => {
    setValue((prevValue) =>
      typeof newValue === "function" ? (newValue as (prev: T) => T)(prevValue) : newValue,
    );
  }, []);

  return [value, setStoredValue, isLoaded] as const;
}
