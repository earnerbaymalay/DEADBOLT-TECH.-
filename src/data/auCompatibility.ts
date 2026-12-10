export type AuAppCategory = 'banking' | 'gov-id' | 'transit' | 'comms';

export interface AuCompatibilityEntry {
  id: string;
  name: string;
  category: AuAppCategory;
  profileMode: 'Sandboxed Play Profile' | 'Zero Play Required';
  exploitCompat: 'Standard MTE' | 'Exploit Compat Mode';
  verifiedDate: string;
  status: 'PASS';
  notes: string;
}

export const AU_APP_COMPATIBILITY: readonly AuCompatibilityEntry[] = [
  {
    id: 'commbank',
    name: 'CommBank (CBA)',
    category: 'banking',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-08',
    status: 'PASS',
    notes: 'Full login, PayID transfers, NetCode notifications, and biometrics verified in isolated AU Banking profile.',
  },
  {
    id: 'nab',
    name: 'NAB Mobile Banking',
    category: 'banking',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-08',
    status: 'PASS',
    notes: 'PIN login, PayID, and card controls verified with Play Services scoped strictly to secondary user.',
  },
  {
    id: 'anz-plus',
    name: 'ANZ Plus & ANZ App',
    category: 'banking',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-07',
    status: 'PASS',
    notes: 'Identity verification and daily transfers pass; Google Wallet tap-to-pay unavailable by design (use physical card).',
  },
  {
    id: 'westpac',
    name: 'Westpac Banking',
    category: 'banking',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Exploit Compat Mode',
    verifiedDate: '2026-12-06',
    status: 'PASS',
    notes: 'Runs reliably with per-app Exploit Protection Compatibility Mode enabled inside Banking profile.',
  },
  {
    id: 'up-bank',
    name: 'Up Bank & Macquarie',
    category: 'banking',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-09',
    status: 'PASS',
    notes: 'Instant push notifications and Osko/PayID settlement verified with zero root permissions.',
  },
  {
    id: 'mygov-myid',
    name: 'myGov & myID (ATO / Centrelink)',
    category: 'gov-id',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-09',
    status: 'PASS',
    notes: 'myID Strong identity strength + myGov code generator verified on relocked Titan M2 GrapheneOS.',
  },
  {
    id: 'medicare',
    name: 'Express Plus Medicare',
    category: 'gov-id',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-05',
    status: 'PASS',
    notes: 'Digital Medicare card and claims submission verified; freeze profile when not required.',
  },
  {
    id: 'service-nsw-vic',
    name: 'Service NSW & Service Victoria',
    category: 'gov-id',
    profileMode: 'Sandboxed Play Profile',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-07',
    status: 'PASS',
    notes: 'Digital driver licence display and QR check-in verified inside isolated Australian ID profile.',
  },
  {
    id: 'opal-myki',
    name: 'Opal Travel / PTV Myki / Translink',
    category: 'transit',
    profileMode: 'Zero Play Required',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-04',
    status: 'PASS',
    notes: 'Balance top-ups and live routing work cleanly without Google Play Services (tap via physical card).',
  },
  {
    id: 'signal-molly',
    name: 'Signal / Molly-FOSS + Proton Suite',
    category: 'comms',
    profileMode: 'Zero Play Required',
    exploitCompat: 'Standard MTE',
    verifiedDate: '2026-12-10',
    status: 'PASS',
    notes: 'Direct UnifiedPush / WebSocket notifications in primary owner profile with zero Google dependencies.',
  },
] as const;

export function filterAuCompatibility(
  query: string,
  category: 'all' | AuAppCategory = 'all',
): readonly AuCompatibilityEntry[] {
  const q = query.trim().toLowerCase();
  return AU_APP_COMPATIBILITY.filter((entry) => {
    if (category !== 'all' && entry.category !== category) return false;
    if (!q) return true;
    return `${entry.name} ${entry.notes} ${entry.profileMode}`.toLowerCase().includes(q);
  });
}
