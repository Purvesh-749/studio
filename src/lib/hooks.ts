"use client";

import { useState, useEffect, useCallback } from 'react';
import type { UserProfile } from './types';

// A generic hook to manage a value in localStorage
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key) {
        try {
          if (e.newValue) {
            setStoredValue(JSON.parse(e.newValue));
          } else {
             setStoredValue(initialValue);
          }
        } catch (error) {
          console.error(error);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key, initialValue]);


  return [storedValue, setValue];
}


// A specific hook for managing the user profile
export function useUserProfile() {
  const [profile, setProfile] = useLocalStorage<UserProfile | null>('wf_userProfile', null);
  
  const saveProfile = useCallback((newProfile: UserProfile) => {
    setProfile(newProfile);
  }, [setProfile]);

  const clearProfile = useCallback(() => {
    setProfile(null);
  }, [setProfile]);

  return { profile, saveProfile, clearProfile, isLoading: profile === undefined };
}
