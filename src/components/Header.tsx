export type AppView = 'storefront' | 'checkout' | 'confirmation' | 'dashboard' | 'guide';

interface HeaderProps {
  activeView: AppView;
  serverTotalCount: number;
  onNavigate: (view: AppView, anchorId?: string) => void;
}

export function Header({ activeView, serverTotalCount, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('storefront')}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          KoraCloud Demo
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'plans')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-slate-900 underline-offset-4 ${
              activeView === 'storefront' ? 'text-slate-900 hover:underline' : 'hover:underline'
            }`}
          >
            Plans
          </button>
          <button
            type="button"
            onClick={() => onNavigate('storefront', 'compare')}
            className="whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-slate-900 hover:underline underline-offset-4"
          >
            Compare
          </button>
          <button
            type="button"
            onClick={() => onNavigate('checkout')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-slate-900 underline-offset-4 ${
              activeView === 'checkout' ? 'text-blue-700 underline' : 'hover:underline'
            }`}
          >
            Checkout
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-slate-900 underline-offset-4 ${
              activeView === 'dashboard' ? 'text-blue-700 underline' : 'hover:underline'
            }`}
          >
            {serverTotalCount > 0 ? `Dashboard (${serverTotalCount.toLocaleString('en-IN')})` : 'Dashboard'}
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(activeView === 'dashboard' ? 'storefront' : 'dashboard')}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {activeView === 'dashboard' ? 'Browse Plans' : 'Open Dashboard'}
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-5 overflow-x-auto text-sm font-medium text-slate-600"
      >
        <button
          type="button"
          onClick={() => onNavigate('storefront', 'plans')}
          className="whitespace-nowrap shrink-0 hover:text-slate-900"
        >
          Plans
        </button>
        <button
          type="button"
          onClick={() => onNavigate('storefront', 'compare')}
          className="whitespace-nowrap shrink-0 hover:text-slate-900"
        >
          Compare
        </button>
        <button
          type="button"
          onClick={() => onNavigate('checkout')}
          className={`whitespace-nowrap shrink-0 ${activeView === 'checkout' ? 'text-blue-700 font-semibold' : 'hover:text-slate-900'}`}
        >
          Checkout
        </button>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className={`whitespace-nowrap shrink-0 ${activeView === 'dashboard' ? 'text-blue-700 font-semibold' : 'hover:text-slate-900'}`}
        >
          Dashboard
        </button>
      </nav>
    </header>
  );
}
