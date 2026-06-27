'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DomiNationsAccount } from '../types';
import { INITIAL_ACCOUNTS } from '../data';

interface AppContextType {
  accounts: DomiNationsAccount[];
  discordHandle: string;
  showOwnerPortal: boolean;
  setShowOwnerPortal: (show: boolean) => void;
  saveAccounts: (updated: DomiNationsAccount[]) => void;
  saveDiscord: (updated: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [accounts, setAccounts] = useState<DomiNationsAccount[]>([]);
  const [discordHandle, setDiscordHandle] = useState<string>('andrey.dev');
  const [showOwnerPortal, setShowOwnerPortal] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Always start from the source-of-truth in data.ts, then apply any
    // owner-portal overrides (e.g. status changes) stored per-account id.
    const rawOverrides = localStorage.getItem('dom_account_overrides');
    let overrides: Record<string, Partial<DomiNationsAccount>> = {};
    if (rawOverrides) {
      try {
        overrides = JSON.parse(rawOverrides);
      } catch {
        overrides = {};
      }
    }
    const merged = INITIAL_ACCOUNTS.map(acc => ({ ...acc, ...overrides[acc.id] }));
    setAccounts(merged);
    // Keep the legacy key in sync so saveAccounts still works
    localStorage.setItem('dom_secure_accounts', JSON.stringify(merged));

    const storedDiscord = localStorage.getItem('dom_secure_discord');
    if (storedDiscord) {
      setDiscordHandle(storedDiscord);
    }
    setIsInitialized(true);
  }, []);

  const saveAccounts = (updated: DomiNationsAccount[]) => {
    setAccounts(updated);
    localStorage.setItem('dom_secure_accounts', JSON.stringify(updated));
    // Persist only the per-account overrides so data.ts edits still surface
    const overrides: Record<string, Partial<DomiNationsAccount>> = {};
    updated.forEach(acc => { overrides[acc.id] = acc; });
    localStorage.setItem('dom_account_overrides', JSON.stringify(overrides));
  };

  const saveDiscord = (updatedHandle: string) => {
    setDiscordHandle(updatedHandle);
    localStorage.setItem('dom_secure_discord', updatedHandle);
    
    // Auto-update any accounts owned by default handle to sync them instantly
    const synced = accounts.map(acc => ({
      ...acc,
      discordUsername: updatedHandle
    }));
    saveAccounts(synced);
  };

  return (
    <AppContext.Provider value={{
      accounts: isInitialized ? accounts : INITIAL_ACCOUNTS,
      discordHandle,
      showOwnerPortal,
      setShowOwnerPortal,
      saveAccounts,
      saveDiscord
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
