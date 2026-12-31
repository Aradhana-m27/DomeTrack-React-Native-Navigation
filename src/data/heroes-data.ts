export type HeroDossier = {
  id: string;
  codename: string;
  name: string;
  universe: string;
  accent: string;
  role: string;
  bio: string;
  signatureMove: string;
  stats: {
    agility: number;
    intellect: number;
    stealth: number;
  };
  fieldNotes: string[];
};

export const HEROES_DATA: HeroDossier[] = [
  {
    id: 'miles',
    codename: 'Spider-Man',
    name: 'Miles Morales',
    universe: 'Earth-1610',
    accent: '#FF7A45',
    role: 'Bio-Electric Striker',
    bio: 'Brooklyn-born anomaly combining classic web-slinging with venom blasts and camouflage.',
    signatureMove: 'Venom Overload Palm',
    stats: { agility: 94, intellect: 84, stealth: 96 },
    fieldNotes: [
      'Camouflage stays active briefly during low-speed wall crawls.',
      'High-output venom arcs can reboot local watch towers.',
      'Prefers improvisational parkour over rigid patrol grids.',
    ],
  },
  {
    id: 'gwen',
    codename: 'Ghost-Spider',
    name: 'Gwen Stacy',
    universe: 'Earth-65',
    accent: '#5CE1E6',
    role: 'Precision Interceptor',
    bio: 'Acrobatic drummer and interdimensional tracker who reads incoming strikes like sheet music.',
    signatureMove: 'Pendulum Web Whip',
    stats: { agility: 98, intellect: 86, stealth: 88 },
    fieldNotes: [
      'Watch calibration tuned for clean cross-dimension hops.',
      ' excels at aerial crowd control and rescue tethers.',
      'Keeps compact backup cartridges inside wrist cuffs.',
    ],
  },
  {
    id: 'miguel',
    codename: 'Spider-Man 2099',
    name: 'Miguel O’Hara',
    universe: 'Earth-928',
    accent: '#C084FC',
    role: 'Anomaly Containment Lead',
    bio: 'Relentless enforcer using kinetic energy talons and holographic containment fields.',
    signatureMove: 'Singularity Lunge',
    stats: { agility: 92, intellect: 95, stealth: 74 },
    fieldNotes: [
      'Tracks rift destabilization before visual tear forms.',
      'High-torque suit locks down runaway dimensional anchors.',
      'Zero tolerance for unscheduled timeline drift.',
    ],
  },
  {
    id: 'peter',
    codename: 'Peter B. Parker',
    name: 'Peter Parker',
    universe: 'Earth-616B',
    accent: '#FFB38A',
    role: 'Veteran Mentor',
    bio: 'Seasoned web-slinger with encyclopedic gadget instincts and calm crisis pacing.',
    signatureMove: 'Anchor Line Feint',
    stats: { agility: 88, intellect: 97, stealth: 82 },
    fieldNotes: [
      'Can jury-rig signal repeaters from spare transit parts.',
      'Best callout voice when rookie timers start slipping.',
      'Always packs snacks for long stakeouts.',
    ],
  },
];