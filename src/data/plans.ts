export type PlanId = 'starter' | 'standard' | 'growth' | 'enterprise';

export interface ServerPlan {
  id: PlanId;
  name: string;
  tagline: string;
  priceInr: number;
  storageGb: number;
  serverCountLabel: string;
  minServers: number;
  maxServers: number;
  defaultServers: number;
  vcpu: string;
  ram: string;
  bandwidth: string;
  regionLabel: string;
  supportLabel: string;
  backupLabel: string;
  slaLabel: string;
  promoCardOffer?: {
    last4: string;
    discountedPriceInr: number;
    discountInr: number;
    label: string;
  };
  features: string[];
  highlighted?: boolean;
}

export interface DemoCardPreset {
  id: 'promo-2699' | 'standard-4242';
  label: string;
  network: string;
  last4: string;
  holderLabel: string;
  description: string;
}

export type PaymentMethodType = 'demo-card' | 'demo-upi';

export interface DemoOrder {
  transactionId: string;
  createdAt: string;
  planId: PlanId;
  planName: string;
  serverCount: number;
  storageGb: number;
  paymentMethod: PaymentMethodType;
  paymentLabel: string;
  subtotalInr: number;
  discountInr: number;
  totalInr: number;
  promoApplied: boolean;
  region: string;
  customerLabel: string;
  isDemo: true;
}

export type ServerStatus = 'running' | 'stopped';

export interface DemoServer {
  id: string;
  hostname: string;
  planId: PlanId;
  planName: string;
  orderTransactionId: string;
  storageGb: number;
  ram: string;
  vcpu: string;
  region: string;
  privateIp: string;
  status: ServerStatus;
  createdAt: string;
}

export const DEMO_UPI_HANDLE = 'demo-sandbox@example.upi';

export const DEMO_REGIONS = [
  { id: 'ap-south-1', label: 'Mumbai (ap-south-1)' },
  { id: 'ap-south-2', label: 'Hyderabad (ap-south-2)' },
  { id: 'ap-southeast-1', label: 'Singapore (ap-southeast-1)' },
  { id: 'eu-central-1', label: 'Frankfurt (eu-central-1)' },
] as const;

export const SERVER_PLANS: ServerPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For personal sandboxes and small apps',
    priceInr: 149,
    storageGb: 12,
    serverCountLabel: '1 Server',
    minServers: 1,
    maxServers: 1,
    defaultServers: 1,
    vcpu: '1 vCPU',
    ram: '1 GB RAM',
    bandwidth: '500 GB / mo',
    regionLabel: '1 selectable region',
    supportLabel: 'Community docs',
    backupLabel: 'Weekly snapshot',
    slaLabel: '99.5% target',
    features: [
      '12 GB NVMe storage allocation',
      '1 cloud server instance',
      'Private VPC demo IP address',
      'Basic restart and console controls',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    tagline: 'For staging environments and small teams',
    priceInr: 349,
    storageGb: 45,
    serverCountLabel: '2 Servers',
    minServers: 2,
    maxServers: 2,
    defaultServers: 2,
    vcpu: '2 vCPU',
    ram: '4 GB RAM',
    bandwidth: '2 TB / mo',
    regionLabel: 'Multi-region choice',
    supportLabel: 'Email ticket (demo)',
    backupLabel: 'Daily snapshots',
    slaLabel: '99.9% target',
    features: [
      '45 GB NVMe storage allocation',
      '2 cloud server instances',
      'Automated daily snapshot schedule',
      'Private networking between nodes',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For production workloads and API clusters',
    priceInr: 999,
    storageGb: 100,
    serverCountLabel: '3–4 Servers',
    minServers: 3,
    maxServers: 4,
    defaultServers: 4,
    vcpu: '4 vCPU',
    ram: '8 GB RAM',
    bandwidth: '5 TB / mo',
    regionLabel: 'All 4 demo regions',
    supportLabel: 'Priority queue (demo)',
    backupLabel: 'Hourly snapshots',
    slaLabel: '99.95% target',
    highlighted: true,
    promoCardOffer: {
      last4: '2699',
      discountedPriceInr: 699,
      discountInr: 300,
      label: 'Demo card ending in 2699 lowers Growth from ₹999 to ₹699',
    },
    features: [
      '100 GB NVMe storage allocation',
      'Choose 3 or 4 server instances',
      'Eligible for the ₹300 demo card 2699 offer',
      'Load-balanced cluster layout preview',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Scale',
    tagline: 'Sample bulk cluster allocation for testing',
    priceInr: 21999,
    storageGb: 500,
    serverCountLabel: '1,000 Servers',
    minServers: 1000,
    maxServers: 1000,
    defaultServers: 1000,
    vcpu: '16 vCPU / node',
    ram: '64 GB RAM / node',
    bandwidth: 'Unmetered (sample)',
    regionLabel: 'Global fleet layout',
    supportLabel: 'Dedicated architect (demo)',
    backupLabel: 'Continuous replication',
    slaLabel: '99.99% target',
    features: [
      '500 GB NVMe storage per allocation',
      '1,000 simulated cluster server slots',
      'Dedicated control-plane summary view',
      'Sample bulk invoice and order tracking',
    ],
  },
];

export const DEMO_CARD_PRESETS: DemoCardPreset[] = [
  {
    id: 'promo-2699',
    label: 'Demo Promo Card',
    network: 'Test Card',
    last4: '2699',
    holderLabel: 'Sandbox Tester',
    description: 'Applies the sample ₹300 discount exclusively on the ₹999 Growth plan.',
  },
  {
    id: 'standard-4242',
    label: 'Demo Standard Card',
    network: 'Test Card',
    last4: '4242',
    holderLabel: 'Sandbox Tester',
    description: 'Simulates a regular card checkout with standard catalog pricing.',
  },
];

export interface PricingBreakdown {
  subtotalInr: number;
  discountInr: number;
  totalInr: number;
  promoApplied: boolean;
  promoNote: string;
}

export function calculateDemoPricing(
  plan: ServerPlan,
  paymentMethod: PaymentMethodType,
  selectedCardId: DemoCardPreset['id'],
): PricingBreakdown {
  const subtotalInr = plan.priceInr;
  const isPromoCard = paymentMethod === 'demo-card' && selectedCardId === 'promo-2699';

  if (isPromoCard && plan.promoCardOffer) {
    return {
      subtotalInr,
      discountInr: plan.promoCardOffer.discountInr,
      totalInr: plan.promoCardOffer.discountedPriceInr,
      promoApplied: true,
      promoNote: `Demo card ending in ${plan.promoCardOffer.last4} applied (−₹${plan.promoCardOffer.discountInr.toLocaleString('en-IN')}).`,
    };
  }

  if (isPromoCard && !plan.promoCardOffer) {
    return {
      subtotalInr,
      discountInr: 0,
      totalInr: subtotalInr,
      promoApplied: false,
      promoNote: 'The sample card ending in 2699 discount applies only to the ₹999 Growth plan.',
    };
  }

  if (paymentMethod === 'demo-card' && plan.promoCardOffer) {
    return {
      subtotalInr,
      discountInr: 0,
      totalInr: subtotalInr,
      promoApplied: false,
      promoNote: 'Switch to Demo Card •••• 2699 above to preview the ₹699 Growth price.',
    };
  }

  if (paymentMethod === 'demo-upi' && plan.promoCardOffer) {
    return {
      subtotalInr,
      discountInr: 0,
      totalInr: subtotalInr,
      promoApplied: false,
      promoNote: 'Standard price shown for Demo UPI QR. Card •••• 2699 offer applies in the Demo Card tab.',
    };
  }

  return {
    subtotalInr,
    discountInr: 0,
    totalInr: subtotalInr,
    promoApplied: false,
    promoNote: 'Standard demo pricing applied. No real charge occurs.',
  };
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function generateDemoTransactionId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 8; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `DEMO-TXN-${suffix}`;
}

export function buildDemoServersForOrder(order: DemoOrder): DemoServer[] {
  const plan = SERVER_PLANS.find((item) => item.id === order.planId);
  const vcpu = plan?.vcpu ?? '2 vCPU';
  const ram = plan?.ram ?? '4 GB RAM';
  const shortId = order.transactionId.slice(-4).toLowerCase();

  // For the 1,000-server Enterprise Scale demo plan, create a representative sample of 6 rows
  // in the dashboard table while tracking the full 1,000-server allocation on the order.
  const visibleRows = Math.min(order.serverCount, 6);
  const servers: DemoServer[] = [];

  for (let index = 1; index <= visibleRows; index += 1) {
    const num = String(index).padStart(2, '0');
    const octetC = ((index * 17 + shortId.charCodeAt(0)) % 200) + 10;
    const octetD = ((index * 29 + shortId.charCodeAt(1)) % 220) + 12;
    servers.push({
      id: `${order.transactionId}-srv-${num}`,
      hostname: `${order.planId}-${shortId}-node-${num}`,
      planId: order.planId,
      planName: order.planName,
      orderTransactionId: order.transactionId,
      storageGb: order.storageGb,
      ram,
      vcpu,
      region: order.region,
      privateIp: `10.0.${octetC}.${octetD}`,
      status: 'running',
      createdAt: order.createdAt,
    });
  }

  return servers;
}

const ORDERS_STORAGE_KEY = 'koracloud_demo_orders_v1';
const SERVERS_STORAGE_KEY = 'koracloud_demo_servers_v1';

export function loadDemoOrders(): DemoOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDemoOrders(orders: DemoOrder[]): void {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota issues in demo mode
  }
}

export function loadDemoServers(): DemoServer[] {
  try {
    const raw = window.localStorage.getItem(SERVERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDemoServers(servers: DemoServer[]): void {
  try {
    window.localStorage.setItem(SERVERS_STORAGE_KEY, JSON.stringify(servers));
  } catch {
    // Ignore storage quota issues in demo mode
  }
}

export function clearDemoStorage(): void {
  try {
    window.localStorage.removeItem(ORDERS_STORAGE_KEY);
    window.localStorage.removeItem(SERVERS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
