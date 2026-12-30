import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  DEMO_UPI_HANDLE,
  DemoCardPreset,
  PaymentMethodType,
  SERVER_PLANS,
  ServerPlan,
  calculateDemoPricing,
  formatInr,
} from '../data/plans';

interface TestingGuideViewProps {
  orderCount: number;
  serverRowCount: number;
  onBackToStorefront: () => void;
  onOpenDashboard: () => void;
  onLaunchScenario: (
    planId: ServerPlan['id'],
    paymentMethod: PaymentMethodType,
    cardId: DemoCardPreset['id'],
  ) => void;
}

interface TestCaseItem {
  id: string;
  title: string;
  expected: string;
  actionLabel: string;
  action: 'scenario' | 'dashboard' | 'plans';
  planId?: ServerPlan['id'];
  paymentMethod?: PaymentMethodType;
  cardId?: DemoCardPreset['id'];
}

const TEST_CHECKLIST_STORAGE_KEY = 'koracloud_demo_test_checklist_v1';

const TEST_CASES: TestCaseItem[] = [
  {
    id: 'starter-plan',
    title: 'Starter plan standard checkout',
    expected: 'Shows ₹149/mo, 12 GB storage, 1 Server, and ₹0 discount.',
    actionLabel: 'Test Starter',
    action: 'scenario',
    planId: 'starter',
    paymentMethod: 'demo-card',
    cardId: 'standard-4242',
  },
  {
    id: 'standard-plan',
    title: 'Standard plan checkout',
    expected: 'Shows ₹349/mo, 45 GB storage, and 2 Servers provisioned.',
    actionLabel: 'Test Standard',
    action: 'scenario',
    planId: 'standard',
    paymentMethod: 'demo-card',
    cardId: 'standard-4242',
  },
  {
    id: 'growth-promo-2699',
    title: 'Growth plan with Demo Card •••• 2699',
    expected: 'Applies ₹300 discount on Growth (₹999 → ₹699) and lets you pick 3 or 4 Servers.',
    actionLabel: 'Test ₹699 Offer',
    action: 'scenario',
    planId: 'growth',
    paymentMethod: 'demo-card',
    cardId: 'promo-2699',
  },
  {
    id: 'growth-standard-4242',
    title: 'Growth plan with Demo Card •••• 4242',
    expected: 'Keeps Growth at standard price ₹999 with ₹0 discount.',
    actionLabel: 'Test ₹999 Card',
    action: 'scenario',
    planId: 'growth',
    paymentMethod: 'demo-card',
    cardId: 'standard-4242',
  },
  {
    id: 'non-growth-2699-check',
    title: 'Verify card 2699 does not discount other plans',
    expected: 'Enterprise Scale stays ₹21,999 even when Demo Card •••• 2699 is selected.',
    actionLabel: 'Check Rule',
    action: 'scenario',
    planId: 'enterprise',
    paymentMethod: 'demo-card',
    cardId: 'promo-2699',
  },
  {
    id: 'upi-placeholder-check',
    title: 'Demo UPI QR placeholder layout',
    expected: `Displays a non-scannable DEMO ONLY graphic and ${DEMO_UPI_HANDLE} with Copy button and standard price.`,
    actionLabel: 'Test UPI Layout',
    action: 'scenario',
    planId: 'growth',
    paymentMethod: 'demo-upi',
    cardId: 'standard-4242',
  },
  {
    id: 'enterprise-bulk-check',
    title: 'Enterprise Scale bulk order & confirmation',
    expected: 'Tracks 1,000 servers / 500 GB allocation on confirmation, generates DEMO-TXN ID, and downloads .txt receipt.',
    actionLabel: 'Test Enterprise',
    action: 'scenario',
    planId: 'enterprise',
    paymentMethod: 'demo-card',
    cardId: 'standard-4242',
  },
  {
    id: 'dashboard-controls',
    title: 'Dashboard filters, power controls, and reset',
    expected: 'Search hostnames, filter Running/Stopped, toggle Start/Stop/Restart, inspect order history, and test Reset Demo.',
    actionLabel: 'Open Dashboard',
    action: 'dashboard',
  },
];

function loadCheckedTests(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(TEST_CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function TestingGuideView({
  orderCount,
  serverRowCount,
  onBackToStorefront,
  onOpenDashboard,
  onLaunchScenario,
}: TestingGuideViewProps) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => loadCheckedTests());

  useEffect(() => {
    try {
      window.localStorage.setItem(TEST_CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage errors
    }
  }, [checkedMap]);

  const completedCount = TEST_CASES.filter((item) => checkedMap[item.id]).length;

  const toggleChecked = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedMap({});
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <button
        type="button"
        onClick={onBackToStorefront}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer whitespace-nowrap"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to storefront</span>
      </button>

      <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-slate-200">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Personal trial documentation · Saved locally in your browser
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Demo overview &amp; testing guide
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Use this page to review every plan, check the exact discount matrix calculated live from the app logic, and launch each test scenario directly.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div>
            <p className="text-xs text-slate-500">Checklist progress</p>
            <p className="font-mono font-semibold text-slate-900 tabular-nums">
              {completedCount} / {TEST_CASES.length} checked
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-500">Local demo data</p>
            <p className="font-mono font-semibold text-slate-900 tabular-nums">
              {orderCount} {orderCount === 1 ? 'order' : 'orders'} · {serverRowCount} rows
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-10">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Interactive testing checklist</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click any button on the right to jump straight to that scenario, then check it off here.
                </p>
              </div>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-md cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear checks</span>
                </button>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
              {TEST_CASES.map((item) => {
                const isDone = Boolean(checkedMap[item.id]);
                return (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleChecked(item.id)}
                      className="flex items-start gap-3 text-left cursor-pointer flex-1"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isDone ? 'text-slate-500 line-through' : 'text-slate-900'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{item.expected}</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (item.action === 'dashboard') {
                          onOpenDashboard();
                        } else if (item.action === 'scenario' && item.planId) {
                          onLaunchScenario(
                            item.planId,
                            item.paymentMethod ?? 'demo-card',
                            item.cardId ?? 'standard-4242',
                          );
                        } else {
                          onBackToStorefront();
                        }
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{item.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-1">Live pricing &amp; discount matrix</h2>
            <p className="text-xs text-slate-500 mb-4">
              Computed directly using the app&apos;s real checkout pricing function so you can verify every combination at a glance.
            </p>

            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Plan</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Allocation</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Card •••• 2699</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Card •••• 4242</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Demo UPI QR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SERVER_PLANS.map((plan) => {
                    const promo = calculateDemoPricing(plan, 'demo-card', 'promo-2699');
                    const standard = calculateDemoPricing(plan, 'demo-card', 'standard-4242');
                    const upi = calculateDemoPricing(plan, 'demo-upi', 'standard-4242');

                    return (
                      <tr key={plan.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-medium text-slate-900 whitespace-nowrap">{plan.name}</td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
                          {plan.storageGb} GB · {plan.serverCountLabel}
                        </td>
                        <td
                          className={`py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap ${
                            promo.promoApplied ? 'font-semibold text-emerald-700' : 'text-slate-900'
                          }`}
                        >
                          {formatInr(promo.totalInr)}
                          {promo.promoApplied && (
                            <span className="ml-1.5 text-xs font-normal">(−{formatInr(promo.discountInr)})</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {formatInr(standard.totalInr)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {formatInr(upi.totalInr)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
              <h2 className="text-base font-semibold text-slate-900">How this demo stays safe</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">
                  No real card number, expiry date, or CVV inputs exist anywhere in the app.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">
                  The UPI graphic is intentionally non-scannable and uses the placeholder handle{' '}
                  <code className="font-mono text-xs text-slate-800">{DEMO_UPI_HANDLE}</code>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">
                  Verification runs locally and opens the internal Demo Dashboard instead of redirecting to any external website.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">
                  All orders, server states, and test checklist marks are saved strictly in your browser&apos;s local storage.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-semibold text-slate-900">Included app pages</h2>
            <dl className="mt-4 space-y-3 text-sm divide-y divide-slate-100">
              <div className="pb-3">
                <dt className="font-medium text-slate-900">Plans &amp; Compare</dt>
                <dd className="text-xs text-slate-600 mt-0.5">
                  Hero banner, four sample hosting tiers, and side-by-side specification table.
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-medium text-slate-900">Simulated Checkout</dt>
                <dd className="text-xs text-slate-600 mt-0.5">
                  Region selector, 3/4 node picker on Growth, preset demo card switcher, placeholder UPI QR, and live order summary.
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-medium text-slate-900">Order Confirmation</dt>
                <dd className="text-xs text-slate-600 mt-0.5">
                  Generated <code className="font-mono">DEMO-TXN</code> ID, copy action, full order breakdown, and downloadable `.txt` receipt.
                </dd>
              </div>
              <div className="pt-3">
                <dt className="font-medium text-slate-900">Demo Dashboard</dt>
                <dd className="text-xs text-slate-600 mt-0.5">
                  Allocation totals, searchable node table, Running/Stopped filters, Start/Stop/Restart controls, order history, and Reset Demo.
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
