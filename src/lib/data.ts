export interface DeviceItem {
  id: string;
  name: string;
  owner: string;
  avatar: string;
  model: string;
  battery: number;
  online: boolean;
  screenTimeToday: number; // minutes
  dailyLimit: number; // minutes
  os: string;
  knox: boolean;
}

export interface AppItem {
  id: string;
  name: string;
  category: string;
  status: 'allowed' | 'blocked' | 'pending';
  color: string;
  initials: string;
  usageMin: number;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  relation: string;
}

export interface Schedule {
  id: string;
  label: string;
  start: string;
  end: string;
  days: string[];
  enabled: boolean;
}

export const devices: DeviceItem[] = [
  {
    id: 'd1',
    name: "Maya's Phone",
    owner: 'Maya',
    avatar: 'https://d64gsuwffb70l.cloudfront.net/6a28274dbc8a6ecceab7f712_1781016693798_46e031f4.png',
    model: 'Galaxy A54',
    battery: 78,
    online: true,
    screenTimeToday: 142,
    dailyLimit: 240,
    os: 'Android 14',
    knox: true,
  },
  {
    id: 'd2',
    name: "Leo's Tablet",
    owner: 'Leo',
    avatar: 'https://d64gsuwffb70l.cloudfront.net/6a28274dbc8a6ecceab7f712_1781016676719_b06ca8f6.jpg',
    model: 'Galaxy Tab S9',
    battery: 41,
    online: false,
    screenTimeToday: 96,
    dailyLimit: 180,
    os: 'Android 14',
    knox: true,
  },
];

const palette = ['#4A90E2', '#7FB069', '#E2A04A', '#9B7FE2', '#E27F9B', '#4AC5E2', '#E2C24A', '#7FE2B0'];
const appNames: [string, string][] = [
  ['YouTube', 'Entertainment'],
  ['WhatsApp', 'Social'],
  ['Spotify', 'Music'],
  ['Duolingo', 'Education'],
  ['Khan Academy', 'Education'],
  ['Instagram', 'Social'],
  ['Google Maps', 'Utilities'],
  ['Chrome', 'Utilities'],
  ['Photos', 'Utilities'],
  ['Calculator', 'Utilities'],
  ['Roblox', 'Games'],
  ['Minecraft', 'Games'],
  ['Netflix', 'Entertainment'],
  ['Kindle', 'Education'],
  ['TikTok', 'Social'],
  ['Snapchat', 'Social'],
];

export const apps: AppItem[] = appNames.map(([name, category], i) => {
  const blocked = ['TikTok', 'Snapchat'].includes(name);
  const pending = ['Roblox'].includes(name);
  return {
    id: 'a' + i,
    name,
    category,
    status: blocked ? 'blocked' : pending ? 'pending' : 'allowed',
    color: palette[i % palette.length],
    initials: name.slice(0, 2).toUpperCase(),
    usageMin: Math.round(Math.random() * 90) + (category === 'Education' ? 40 : 5),
  };
});

export const contacts: Contact[] = [
  { id: 'c1', name: 'Mum', phone: '+61 412 555 001', relation: 'Parent' },
  { id: 'c2', name: 'Dad', phone: '+61 412 555 002', relation: 'Parent' },
  { id: 'c3', name: 'Grandma Rose', phone: '+61 412 555 077', relation: 'Family' },
  { id: 'c4', name: 'Aunt Sara', phone: '+61 412 555 113', relation: 'Family' },
  { id: 'c5', name: 'Coach Tim', phone: '+61 412 555 219', relation: 'School' },
];

export const schedules: Schedule[] = [
  { id: 's1', label: 'School Hours', start: '09:00', end: '15:00', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], enabled: true },
  { id: 's2', label: 'Bedtime Downtime', start: '21:00', end: '07:00', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], enabled: true },
  { id: 's3', label: 'Homework Focus', start: '16:00', end: '17:30', days: ['Mon', 'Wed', 'Fri'], enabled: false },
];

export const weeklyUsage = [
  { day: 'Mon', minutes: 165 },
  { day: 'Tue', minutes: 142 },
  { day: 'Wed', minutes: 188 },
  { day: 'Thu', minutes: 120 },
  { day: 'Fri', minutes: 210 },
  { day: 'Sat', minutes: 245 },
  { day: 'Sun', minutes: 142 },
];

export const categoryBreakdown = [
  { name: 'Education', minutes: 320, color: '#7FB069' },
  { name: 'Social', minutes: 210, color: '#4A90E2' },
  { name: 'Games', minutes: 180, color: '#E2A04A' },
  { name: 'Entertainment', minutes: 150, color: '#9B7FE2' },
];

export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 9,
    blurb: 'Essential controls for one device.',
    features: ['1 device', 'App whitelisting', 'Daily screen time', 'Safe contacts', 'Email support'],
    highlight: false,
  },
  {
    id: 'plus',
    name: 'Plus',
    price: 19,
    blurb: 'Smart scheduling for the whole family.',
    features: ['Up to 3 devices', 'Everything in Basic', 'Scheduled downtime', 'Weekly reports', 'OTA updates', 'Priority support'],
    highlight: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 29,
    blurb: 'Maximum protection & insights.',
    features: ['Up to 6 devices', 'Everything in Plus', 'Samsung Knox layer', 'Tamper alerts', 'Live location', '24/7 support'],
    highlight: false,
  },
];
