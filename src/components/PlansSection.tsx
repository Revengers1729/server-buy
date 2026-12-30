import { ArrowRight, Check } from 'lucide-react';
import { SERVER_PLANS, ServerPlan, formatInr } from '../data/plans';

interface PlansSectionProps {
  selectedPlanId: ServerPlan['id'];
  onSelectPlan: (planId: ServerPlan['id'], usePromoCard?: boolean) => void;
}

export function PlansSection({ selectedPlanId, onSelectPlan }: PlansSectionProps) {
  return (
    <>
      <section id="plans" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Sample server plans
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            All prices and capacities below are fictional sandbox configurations built to demonstrate plan selection, discount rules, and provisioning flows.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {SERVER_PLANS.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <article
                key={plan.id}
                className={`flex flex-col h-full rounded-xl p-6 bg-white border transition-colors ${
                  plan.highlighted
                    ? 'border-blue-700'
                    : isSelected
                      ? 'border-slate-900'
                      : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="text-xs font-medium text-blue-700 whitespace-nowrap shrink-0">
                      Promo eligible
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">{plan.tagline}</p>

                <div className="mt-5 pb-5 border-b border-slate-100">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
                      {formatInr(plan.priceInr)}
                    </span>
                    <span className="text-xs text-slate-500">/ month (demo)</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                    {plan.storageGb} GB storage · {plan.serverCountLabel}
                  </p>
                  {plan.promoCardOffer && (
                    <p className="mt-2 text-xs font-medium text-blue-700 leading-snug">
                      {formatInr(plan.promoCardOffer.discountedPriceInr)}/mo with demo card ending in{' '}
                      <span className="font-mono tabular-nums">{plan.promoCardOffer.last4}</span>
                    </p>
                  )}
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id, Boolean(plan.promoCardOffer))}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                      plan.highlighted
                        ? 'bg-blue-700 text-white hover:bg-blue-800'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="compare" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="border-t border-slate-200 pt-12">
          <div className="max-w-2xl mb-6">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Specification comparison
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Concrete sample limits and pricing rules across all four sandbox tiers.
            </p>
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">Specification</th>
                  {SERVER_PLANS.map((plan) => (
                    <th key={plan.id} className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Standard Demo Price</td>
                  {SERVER_PLANS.map((plan) => (
                    <td key={plan.id} className="py-3 px-4 font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                      {formatInr(plan.priceInr)} / mo
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Demo Card •••• 2699 Price</td>
                  {SERVER_PLANS.map((plan) => (
                    <td
                      key={plan.id}
                      className={`py-3 px-4 font-mono tabular-nums whitespace-nowrap ${
                        plan.promoCardOffer ? 'font-semibold text-blue-700' : 'text-slate-500'
                      }`}
                    >
                      {plan.promoCardOffer
                        ? `${formatInr(plan.promoCardOffer.discountedPriceInr)} / mo (−₹${plan.promoCardOffer.discountInr})`
                        : formatInr(plan.priceInr)}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Storage Allocation</td>
                  {SERVER_PLANS.map((plan) => (
                    <td key={plan.id} className="py-3 px-4 font-mono tabular-nums text-slate-900 whitespace-nowrap">
                      {plan.storageGb} GB NVMe
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Server Count</td>
                  {SERVER_PLANS.map((plan) => (
                    <td key={plan.id} className="py-3 px-4 font-mono tabular-nums text-slate-900 whitespace-nowrap">
                      {plan.serverCountLabel}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Compute Profile</td>
                  {SERVER_PLANS.map((plan) => (
                    <td key={plan.id} className="py-3 px-4 text-slate-900 whitespace-nowrap">
                      {plan.vcpu} · {plan.ram}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Monthly Bandwidth</td>
                  {SERVER_PLANS.map((plan) => (
                    <td key={plan.id} className="py-3 px-4 font-mono tabular-nums text-slate-900 whitespace-nowrap">
                      {plan.bandwidth}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Snapshots</td>
                  {SERVER_PLANS.map((plan) => (
                    <td key={plan.id} className="py-3 px-4 text-slate-700 whitespace-nowrap">
                      {plan.backupLabel}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">Target SLA (sample)</td>
                  {SERVER_PLANS.map((plan) => (
                    <td key={plan.id} className="py-3 px-4 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                      {plan.slaLabel}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
