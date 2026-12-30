import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  CreditCard,
  Loader2,
  QrCode,
  ShieldAlert,
} from 'lucide-react';
import {
  DEMO_CARD_PRESETS,
  DEMO_REGIONS,
  DEMO_UPI_HANDLE,
  DemoCardPreset,
  DemoOrder,
  PaymentMethodType,
  SERVER_PLANS,
  ServerPlan,
  calculateDemoPricing,
  formatInr,
  generateDemoTransactionId,
} from '../data/plans';

interface CheckoutSimulatorProps {
  selectedPlan: ServerPlan;
  initialPaymentMethod: PaymentMethodType;
  initialCardId: DemoCardPreset['id'];
  onChangePlan: (planId: ServerPlan['id']) => void;
  onBackToPlans: () => void;
  onOrderComplete: (order: DemoOrder) => void;
}

/**
 * Intentionally decorative, non-scannable placeholder graphic.
 * Never encodes a real UPI URI or real payment destination.
 */
function PlaceholderQrGraphic() {
  const cells = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    0, 1, 0, 1, 0, 1, 0, 1, 0,
    1, 0, 1, 0, 0, 0, 1, 0, 1,
    0, 1, 0, 1, 0, 1, 0, 1, 0,
    1, 1, 1, 0, 1, 1, 0, 1, 0,
    1, 0, 1, 1, 0, 0, 1, 0, 1,
    1, 1, 1, 0, 1, 0, 1, 1, 0,
  ];

  return (
    <div
      aria-label="Non-scannable demo QR placeholder graphic"
      className="relative w-48 h-48 mx-auto rounded-lg border border-dashed border-slate-300 bg-white p-3 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 90 90"
        className="w-full h-full opacity-25"
        role="img"
        aria-hidden="true"
      >
        {cells.map((filled, idx) => {
          if (!filled) return null;
          const x = (idx % 9) * 10 + 1;
          const y = Math.floor(idx / 9) * 10 + 1;
          return <rect key={idx} x={x} y={y} width="8" height="8" rx="1" fill="#0f172a" />;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
        <QrCode className="w-6 h-6 text-slate-700 mb-1" aria-hidden="true" />
        <span className="text-xs font-bold tracking-wide text-slate-900">
          DEMO ONLY
        </span>
        <span className="text-[11px] text-slate-600 leading-tight mt-0.5">
          Placeholder graphic · Not scannable
        </span>
      </div>
    </div>
  );
}

export function CheckoutSimulator({
  selectedPlan,
  initialPaymentMethod,
  initialCardId,
  onChangePlan,
  onBackToPlans,
  onOrderComplete,
}: CheckoutSimulatorProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>(initialPaymentMethod);
  const [selectedCardId, setSelectedCardId] = useState<DemoCardPreset['id']>(initialCardId);
  const [region, setRegion] = useState<string>(DEMO_REGIONS[0].label);
  const [growthServerCount, setGrowthServerCount] = useState<number>(selectedPlan.defaultServers);
  const [customerLabel, setCustomerLabel] = useState<string>('Sandbox Workspace');
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const activeServerCount =
    selectedPlan.id === 'growth'
      ? Math.min(Math.max(growthServerCount, selectedPlan.minServers), selectedPlan.maxServers)
      : selectedPlan.defaultServers;

  const pricing = calculateDemoPricing(selectedPlan, paymentMethod, selectedCardId);
  const selectedCard = DEMO_CARD_PRESETS.find((card) => card.id === selectedCardId) ?? DEMO_CARD_PRESETS[0];

  const handleCopyDemoHandle = () => {
    navigator.clipboard?.writeText(DEMO_UPI_HANDLE).catch(() => {});
    setCopiedHandle(true);
    window.setTimeout(() => setCopiedHandle(false), 1800);
  };

  const handleSimulateVerification = () => {
    if (isVerifying) return;
    setIsVerifying(true);

    window.setTimeout(() => {
      const order: DemoOrder = {
        transactionId: generateDemoTransactionId(),
        createdAt: new Date().toISOString(),
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        serverCount: activeServerCount,
        storageGb: selectedPlan.storageGb,
        paymentMethod,
        paymentLabel:
          paymentMethod === 'demo-card'
            ? `${selectedCard.label} (•••• ${selectedCard.last4})`
            : `Demo UPI Placeholder (${DEMO_UPI_HANDLE})`,
        subtotalInr: pricing.subtotalInr,
        discountInr: pricing.discountInr,
        totalInr: pricing.totalInr,
        promoApplied: pricing.promoApplied,
        region,
        customerLabel: customerLabel.trim() || 'Sandbox Workspace',
        isDemo: true,
      };
      setIsVerifying(false);
      onOrderComplete(order);
    }, 950);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <button
        type="button"
        onClick={onBackToPlans}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer whitespace-nowrap"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to plans</span>
      </button>

      <div className="max-w-2xl mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Simulated checkout
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">
          Test how the promotional card discount and placeholder UPI checkout behave without entering real financial details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-base font-semibold text-slate-900">1. Configure sample allocation</h2>
            <p className="mt-1 text-xs text-slate-500">Switch plans anytime to compare how the offer rules update live.</p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-plan" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Server plan
                </label>
                <select
                  id="checkout-plan"
                  value={selectedPlan.id}
                  onChange={(e) => {
                    const nextPlanId = e.target.value as ServerPlan['id'];
                    onChangePlan(nextPlanId);
                    const nextPlan = SERVER_PLANS.find((item) => item.id === nextPlanId);
                    if (nextPlan) {
                      setGrowthServerCount(nextPlan.defaultServers);
                    }
                  }}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {SERVER_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} — {formatInr(plan.priceInr)}/mo ({plan.storageGb} GB · {plan.serverCountLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="checkout-region" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Sample region
                </label>
                <select
                  id="checkout-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {DEMO_REGIONS.map((item) => (
                    <option key={item.id} value={item.label}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="checkout-workspace" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Workspace label (demo)
                </label>
                <input
                  id="checkout-workspace"
                  type="text"
                  maxLength={48}
                  value={customerLabel}
                  onChange={(e) => setCustomerLabel(e.target.value)}
                  placeholder="Sandbox Workspace"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {selectedPlan.id === 'growth' && (
                <div>
                  <span className="block text-xs font-medium text-slate-700 mb-1.5">
                    Server instances (Growth tier)
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                    {[3, 4].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGrowthServerCount(count)}
                        className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          activeServerCount === count
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {count} Servers
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900">2. Choose simulated payment method</h2>
              <span className="text-xs text-slate-500">No real inputs collected</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setPaymentMethod('demo-card')}
                className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  paymentMethod === 'demo-card'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Demo Card Offer</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('demo-upi')}
                className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  paymentMethod === 'demo-upi'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <QrCode className="w-4 h-4" aria-hidden="true" />
                <span>Demo UPI QR</span>
              </button>
            </div>

            {paymentMethod === 'demo-card' ? (
              <div className="mt-5 space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Select a preset dummy test card below to test the discount rule. Real card numbers, expiry dates, and CVV codes are intentionally disabled in this sandbox.
                </p>

                <div className="space-y-2.5">
                  {DEMO_CARD_PRESETS.map((card) => {
                    const active = selectedCardId === card.id;
                    const appliesToSelectedPlan = card.id === 'promo-2699' && Boolean(selectedPlan.promoCardOffer);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedCardId(card.id)}
                        className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                          active
                            ? 'border-blue-700 bg-blue-50/40'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900">{card.label}</span>
                            <span className="text-xs font-mono tabular-nums text-slate-600">
                              •••• •••• •••• {card.last4}
                            </span>
                            {appliesToSelectedPlan && (
                              <span className="text-xs font-medium text-blue-700">
                                Saves ₹300
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-slate-600 leading-snug">{card.description}</p>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border shrink-0 mt-0.5 flex items-center justify-center ${
                            active ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-5 text-center">
                <PlaceholderQrGraphic />

                <div className="mt-4 max-w-sm mx-auto">
                  <p className="text-xs text-slate-500">Placeholder Demo UPI Handle</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg">
                    <code className="text-xs sm:text-sm font-mono text-slate-800 truncate">
                      {DEMO_UPI_HANDLE}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyDemoHandle}
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedHandle ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-500 leading-relaxed">
                    This graphic and handle are non-functional placeholders for layout preview only. Do not send money.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-600">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                Clicking verify below simulates a local confirmation, generates a sample transaction ID, and opens your local demo dashboard inside this app.
              </p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900">Order summary (demo)</h2>

          <dl className="mt-5 space-y-3 text-sm border-b border-slate-100 pb-5">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Plan</dt>
              <dd className="font-medium text-slate-900">{selectedPlan.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Storage</dt>
              <dd className="font-mono tabular-nums text-slate-900">{selectedPlan.storageGb} GB NVMe</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Servers</dt>
              <dd className="font-mono tabular-nums text-slate-900">
                {activeServerCount.toLocaleString('en-IN')} {activeServerCount === 1 ? 'Server' : 'Servers'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Region</dt>
              <dd className="text-slate-900 text-right">{region}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Method</dt>
              <dd className="text-slate-900 text-right">
                {paymentMethod === 'demo-card' ? `Demo Card •••• ${selectedCard.last4}` : 'Demo UPI Placeholder'}
              </dd>
            </div>
          </dl>

          <dl className="mt-5 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Subtotal</dt>
              <dd className="font-mono tabular-nums text-slate-900">{formatInr(pricing.subtotalInr)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Card 2699 demo offer</dt>
              <dd
                className={`font-mono tabular-nums font-medium ${
                  pricing.promoApplied ? 'text-emerald-700' : 'text-slate-500'
                }`}
              >
                {pricing.promoApplied ? `−${formatInr(pricing.discountInr)}` : '₹0'}
              </dd>
            </div>
            <div className="pt-3 mt-3 border-t border-slate-200 flex items-baseline justify-between gap-4">
              <dt className="font-semibold text-slate-900">Simulated total</dt>
              <dd className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                {formatInr(pricing.totalInr)}
              </dd>
            </div>
          </dl>

          <p className="mt-3 text-xs leading-relaxed text-slate-600">{pricing.promoNote}</p>

          <button
            type="button"
            onClick={handleSimulateVerification}
            disabled={isVerifying}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Simulating verification…</span>
              </>
            ) : (
              <span>Simulate Verification ({formatInr(pricing.totalInr)})</span>
            )}
          </button>
          <p className="mt-2.5 text-center text-[11px] text-slate-500">
            Demo only · No charge will be made
          </p>
        </aside>
      </div>
    </section>
  );
}
