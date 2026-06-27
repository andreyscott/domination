import { DomiNationsAccount, SafeTradeStep } from './types';

export const INITIAL_ACCOUNTS: DomiNationsAccount[] = [
  {
    id: 'dom-01',
    title: 'Automation Age Offensive Greek Build',
    age: 'Automation Age',
    level: 392,
    price: 220,
    crowns: 20500,
    nation: 'Greeks',
    activeWonders: ['Acropolis', 'Forbidden City', 'Angkor Wat', 'Brandenburg Gate', 'Space Needle', 'Space Shuttle', 'Burj Khalifa'],
    generals: ['Hannibal (Lvl 53)', 'Zhukov (Lvl 60)', 'Sun Tzu (Lvl 51)'],
    offensiveBoost: 245,
    defensiveBoost: 185,
    imageUrl: '/assets/dom.jpg',
    imageUrls: [
      '/assets/dom.jpg',
      '/assets/domia.jpg'
    ],
    discordUsername: 'andrey.dev',
    status: 'Available',
    sellingPoints: [
      'Maxed out offensive Mortars and Artillery and Captains Transport ParaTroopers',
      'All University leaders fully researched (including Tubman & Leonardo)',
      'Coalition levels: Average level 9 (Active alliances ready)',
      '10 Legendary Museum items with powerful offensive boosts',
      'Includes 20,500+ extra Crowns for immediate upgrades and boosts'
    ],
    museumArtifacts: [
      'Arm Reliquary of Charlemagne',
      'British Kettle Drum ',
      'Berlichingen Iron Prosthetic Hand',
      'Julius Caesar’s Statue',
      'Great Imperial Crown',
      'Vz-9 Avrocar',
      'The White Death War kit',
      'Creighton Abrams Tank Commander Kit',
      'ZG 1229 Vampir',
      'Domination Army Helmet'

    ],
    notes: 'Primary Gmail bind account is empty and fully dedicated. Perfect for high-tier alliance wars.'
  },
  {
    id: 'dom-02',
    title: 'Robotic Age account',
    age: 'Robotic Age',
    level: 317,
    price: 220,
    crowns: 14200,
    nation: 'French',
    activeWonders: ['Colosseum', 'Versailles', 'Kremlin', 'Sydney Opera House'],
    generals: ['Joan of Arc (Lvl 75)', 'Alexander (Lvl 80)', 'Cleopatra (Lvl 70)'],
    offensiveBoost: 165,
    defensiveBoost: 230,
    imageUrl: '/assets/430.jpg',
    imageUrls: [
      '/assets/430.jpg'
    ],
    discordUsername: 'andrey.dev',
    status: 'Available',
    sellingPoints: [
      'Top-tier tank spawn rate and French training speed advantage (-20%)',
      'Maxed out Tower/Mortar levels for Information Age defense bracket',
      'Library is 92% complete up to Information tier chapters',
      'High defense museum layout boasting +230% Tower & Bastion health'
    ],
    museumArtifacts: [
      'Sacred Relic Cup (+25% Tower HP)',
      'Saber of Napoleon (+15% Guard Spawn Speed)',
      'War-torn Shield (+18% Heavy Cavalry Defense)'
    ],
    notes: 'Linked to a secure disposable Facebook dummy account. Ready for full credential hand-over.'
  },
  {
    id: 'dom-03',
    title: 'Global Age account',
    age: 'Global Age',
    level: 63,
    price: 99,
    crowns: 2900,
    nation: 'Germans',
    activeWonders: ['Acropolis', 'Versailles', 'Taj Mahal', 'Sydney Opera House'],
    generals: ['Zhukov (Lvl 30)', 'Hannibal (Lvl 30)', 'Cleopatra (Lvl 30)'],
    offensiveBoost: 320,
    defensiveBoost: 295,
    imageUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800',
    imageUrls: [
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1491079079888-6e73c5f89bbf?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1508898578281-774ac4893f10?auto=format&fit=crop&q=80&w=800'
    ],
    discordUsername: 'andrey.dev',
    status: 'Pending',
    sellingPoints: [
      'Endgame Automation Age account with raw legendary attributes',
      'All generals maxed or near-max state with premium warfare skins',
      'Huge stockpile of tactical speedups (over 450 days total)',
      'Ready for immediate transfer at next Alliance Campaign'
    ],
    museumArtifacts: [
      'Gatling Gun Blueprint (+35% Range Attack Speed)',
      'Alexander Great Sword (+30% General DPS)',
      'Phaistos Disc (+28% All Resource Loot Refund)'
    ],
    notes: 'Safe checkout. Single owner account since 2017. Will coordinate link removal live on Discord stream.'
  }
];

export const SAFE_TRADE_STEPS: SafeTradeStep[] = [
  {
    stepNumber: 1,
    title: 'Browse & Choose Account',
    description: 'Select from our verified listings. Review detailed level, museum, troop, and wonder attributes. Pick the account that matches your combat strategy.',
    badge: 'SOCIALLY_SAFE'
  },
  {
    stepNumber: 2,
    title: 'Initiate Contact via Discord',
    description: 'Click "Contact on Discord" on the listing page. It generates a copy-paste message template. Reach out directly to discuss questions, request proof, or negotiate credentials.',
    badge: 'TECHNICAL_SAFE'
  },
  {
    stepNumber: 3,
    title: 'Live Verification Screenshare',
    description: 'Before making any payments, you can request a live Discord screenshare showing the actual game interface, museum stats, and account linking settings to prove absolute authenticity.',
    badge: 'AUTHENTICATION'
  },
  {
    stepNumber: 4,
    title: 'Secure Escrow Link Transfer',
    description: 'To protect both buyer and seller, we recommend safe, neutral middlemen or escrow services. The account binding is carefully decoupled from the old system and modern-bound to your private email live.',
    badge: 'TECHNICAL_SAFE'
  },
  {
    stepNumber: 5,
    title: 'Password & Security Handover',
    description: 'Once credentials are changed, the direct recovery codes, phone verification bypass keys, and the linked profile email are fully handed over, concluding a 100% risk-free transaction.',
    badge: 'SOCIALLY_SAFE'
  }
];

// Rich SEO Article elements to boost crawl page relevance
export const SEO_ARTICLES = [
  {
    title: 'How DomiNations Account Value is Determined',
    intro: 'Wondering what makes a DomiNations account premium? From levels to museum slots, here is the official breakdown of valuation criteria.',
    sections: [
      {
        header: '1. Strategy Age & Level Tiering',
        content: 'Higher Ages like Space Age, Information Age, and Automation Age require multiple years of continuous base building, wood/food production, and refinery upgrades. Accounts at these levels are highly valued because they bypass thousands of hours of initial build timers.'
      },
      {
        header: '2. The Museum Meta & Legendary Crafting',
        content: 'Experienced alliance war competitors know that the Museum determines victory. High percentage offensive damages (+200% Heavy Fighter DPS) and defensive multipliers are extremely hard to craft and require years of artifact polishing.'
      },
      {
        header: '3. Crowns Balance Reserve',
        content: 'Crowns are the premium in-game currency. A large stockpile of Crowns (e.g., 20,000 to 50,050 Crowns) provides substantial immediate upgrade potential and adds direct real-world currency value to the listing.'
      }
    ]
  },
  {
    title: 'Ensuring 100% Secure Transaction Over Discord',
    intro: 'Direct trading can feel risky. We use a transparent, 5-step transaction flow over Discord to ensure complete confidence.',
    sections: [
      {
        header: 'Direct live streams of the game status',
        content: 'We offer full screenshare stream checks on Discord. Buyers can request to view current troop levels, active research inside the Library, and the Museum artifact inventory before sending any payment.'
      },
      {
        header: 'Complete email unlinks and direct handover',
        content: 'Account transfers are done by transitioning the Supercell/Apple/Google linkages. We strip the existing phone numbers, update recovery addresses, and assign ownership exclusively to the buyer.'
      }
    ]
  }
];
