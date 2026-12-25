import { createContext } from 'react';

export interface Identity {
  displayName: string;
  username: string;
  fields: Record<string, string>;
}

interface IdentityContextValue {
  identity: Identity;
  updateIdentity: (changes: Partial<Identity>) => void;
}

export const IdentityContext = createContext<IdentityContextValue | null>(null);

// homepage mockups sit inside links, so only platform pages turn editing on
export const EditingContext = createContext({ platform: '', editable: false });
