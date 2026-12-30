import { useState } from 'react';
import { ArrowRight, Server } from 'lucide-react';

interface HeroProps {
  onExplorePlans: () => void;
  onTryGrowthPromo: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_cloud_servers_1798605174304.jpg';

export function Hero({ onExplorePlans, onTryGrowthPromo }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-slate-500 mb-3">
              Interactive trial storefront · Local browser simulation
            </p>
            <h1 className="text-[clamp(2.25rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
              Preview cloud server plans and checkout flows safely
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-xl">
              Compare four sample hosting tiers from 12 GB to 500 GB allocations, test how the demo card ending in{' '}
              <span className="font-mono font-medium text-slate-900 tabular-nums">2699</span> updates the ₹999 plan to{' '}
              <span className="font-mono font-medium text-slate-900 tabular-nums">₹699</span>, inspect a placeholder UPI QR layout, and launch provisioned nodes inside a local dashboard.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExplorePlans}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>View Server Plans</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onTryGrowthPromo}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
              >
                Preview Growth Offer (₹699)
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[260px] lg:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Minimalist modern cloud data center aisle with symmetrical server racks"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 p-8 text-center">
                  <Server className="w-12 h-12 text-blue-700 mb-3" aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-900">KoraCloud Demo Infrastructure</p>
                  <p className="text-xs text-slate-500 mt-1">Simulated server rack preview</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-5 py-4 text-white">
                <p className="text-xs text-slate-200">
                  4 sample regions · Private demo IPs (10.0.x.x) · Zero external billing
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-500">Catalog Range</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 font-mono tabular-nums">₹149 – ₹21,999</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Storage Tiers</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 font-mono tabular-nums">12 GB – 500 GB</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Server Allocations</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 font-mono tabular-nums">1 – 1,000 Nodes</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Growth Demo Card Offer</p>
            <p className="mt-1 text-xl font-semibold text-blue-700 font-mono tabular-nums">₹699 with •••• 2699</p>
          </div>
        </div>
      </div>
    </section>
  );
}
