export type DomiNationsAge =
  | 'Industrial Age'
  | 'Global Age'
  | 'Cold War Age'
  | 'Space Age'
  | 'Digital Age'
  | 'Information Age'
  | 'Drone Age'
  | 'Automation Age'
  | 'Robotic Age';

export interface MuseumLegendary {
  name: string;
  slot: 'Weapon' | 'Armor' | 'Jewelry' | 'Artifact' | 'Legendary';
  offensiveBoots: string;
  defensiveBoost: string;
}

export interface DomiNationsAccount {
  id: string;
  title: string;
  age: DomiNationsAge;
  level: number;
  price: number;
  crowns: number;
  nation: 'Germans' | 'French' | 'British' | 'Koreans' | 'Romans' | 'Greeks' | 'Chinese' | 'Japanese';
  activeWonders: string[];
  generals: string[]; // e.g. "Joan of Arc Lvl 80", "Hannibal Lvl 75"
  offensiveBoost: number; // e.g., +180% Troop Damage
  defensiveBoost: number; // e.g., +210% Tower HP
  sellingPoints: string[];
  discordUsername: string;
  status: 'Available' | 'Pending' | 'Sold';
  museumArtifacts?: string[];
  notes?: string;
  imageUrls?: string[];
  imageUrl?: string;
}

export interface SafeTradeStep {
  stepNumber: number;
  title: string;
  description: string;
  badge: 'SOCIALLY_SAFE' | 'TECHNICAL_SAFE' | 'AUTHENTICATION';
}
