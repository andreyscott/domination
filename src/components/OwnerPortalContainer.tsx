'use client';

import React from 'react';
import { useApp } from '../context/AppContext';
import OwnerPortal from './OwnerPortal';

export default function OwnerPortalContainer() {
  const { showOwnerPortal, setShowOwnerPortal, accounts, saveAccounts, discordHandle, saveDiscord } = useApp();

  if (!showOwnerPortal) return null;

  return (
    <OwnerPortal
      accounts={accounts}
      onSaveAccounts={saveAccounts}
      discordHandle={discordHandle}
      onSaveDiscord={saveDiscord}
      onClose={() => setShowOwnerPortal(false)}
    />
  );
}
