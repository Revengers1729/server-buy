import { useEffect, useMemo, useState } from 'react';
import { DemoNoticeBanner } from './components/DemoNoticeBanner';
import { AppView, Header } from './components/Header';
import { Hero } from './components/Hero';
import { PlansSection } from './components/PlansSection';
import { CheckoutSimulator } from './components/CheckoutSimulator';
import { OrderConfirmation } from './components/OrderConfirmation';
import { DashboardView } from './components/DashboardView';
import { TestingGuideView } from './components/TestingGuideView';
import {
  DemoCardPreset,
  DemoOrder,
  DemoServer,
  PaymentMethodType,
  SERVER_PLANS,
  ServerPlan,
  ServerStatus,
  buildDemoServersForOrder,
  clearDemoStorage,
  loadDemoOrders,
  loadDemoServers,
  saveDemoOrders,
  saveDemoServers,
} from './data/plans';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('storefront');
  const [selectedPlanId, setSelectedPlanId] = useState<ServerPlan['id']>('growth');
  const [initialPaymentMethod, setInitialPaymentMethod] = useState<PaymentMethodType>('demo-card');
  const [initialCardId, setInitialCardId] = useState<DemoCardPreset['id']>('promo-2699');
  const [checkoutSessionKey, setCheckoutSessionKey] = useState<number>(0);
  const [orders, setOrders] = useState<DemoOrder[]>(() => loadDemoOrders());
  const [servers, setServers] = useState<DemoServer[]>(() => loadDemoServers());
  const [activeOrder, setActiveOrder] = useState<DemoOrder | null>(null);

  useEffect(() => {
    saveDemoOrders(orders);
  }, [orders]);

  useEffect(() => {
    saveDemoServers(servers);
  }, [servers]);

  const selectedPlan = useMemo(
    () => SERVER_PLANS.find((plan) => plan.id === selectedPlanId) ?? SERVER_PLANS[2],
    [selectedPlanId],
  );

  const serverTotalCount = useMemo(
    () => orders.reduce((sum, order) => sum + order.serverCount, 0),
    [orders],
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: AppView, anchorId?: string) => {
    setActiveView(view);
    if (view === 'storefront' && anchorId) {
      window.setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      scrollToTop();
    }
  };

  const handleLaunchScenario = (
    planId: ServerPlan['id'],
    paymentMethod: PaymentMethodType,
    cardId: DemoCardPreset['id'],
  ) => {
    setSelectedPlanId(planId);
    setInitialPaymentMethod(paymentMethod);
    setInitialCardId(cardId);
    setCheckoutSessionKey((prev) => prev + 1);
    setActiveView('checkout');
    scrollToTop();
  };

  const handleSelectPlan = (planId: ServerPlan['id'], usePromoCard = false) => {
    handleLaunchScenario(planId, 'demo-card', usePromoCard ? 'promo-2699' : 'standard-4242');
  };

  const handleOrderComplete = (order: DemoOrder) => {
    const provisioned = buildDemoServersForOrder(order);
    setOrders((prev) => [order, ...prev]);
    setServers((prev) => [...provisioned, ...prev]);
    setActiveOrder(order);
    setActiveView('confirmation');
    scrollToTop();
  };

  const handleToggleServerStatus = (serverId: string, nextStatus: ServerStatus) => {
    setServers((prev) =>
      prev.map((srv) => (srv.id === serverId ? { ...srv, status: nextStatus } : srv)),
    );
  };

  const handleRestartServer = (serverId: string) => {
    setServers((prev) =>
      prev.map((srv) => (srv.id === serverId ? { ...srv, status: 'running' } : srv)),
    );
  };

  const handleResetDemoData = () => {
    clearDemoStorage();
    setOrders([]);
    setServers([]);
    setActiveOrder(null);
  };

  const handleViewOrder = (order: DemoOrder) => {
    setActiveOrder(order);
    setActiveView('confirmation');
    scrollToTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <DemoNoticeBanner />
      <Header
        activeView={activeView}
        serverTotalCount={serverTotalCount}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activeView === 'storefront' && (
          <>
            <Hero
              onExplorePlans={() => handleNavigate('storefront', 'plans')}
              onTryGrowthPromo={() => handleSelectPlan('growth', true)}
            />
            <PlansSection
              selectedPlanId={selectedPlanId}
              onSelectPlan={handleSelectPlan}
            />
          </>
        )}

        {activeView === 'checkout' && (
          <CheckoutSimulator
            key={checkoutSessionKey}
            selectedPlan={selectedPlan}
            initialPaymentMethod={initialPaymentMethod}
            initialCardId={initialCardId}
            onChangePlan={setSelectedPlanId}
            onBackToPlans={() => handleNavigate('storefront', 'plans')}
            onOrderComplete={handleOrderComplete}
          />
        )}

        {activeView === 'confirmation' && activeOrder && (
          <OrderConfirmation
            order={activeOrder}
            onOpenDashboard={() => handleNavigate('dashboard')}
            onBrowsePlans={() => handleNavigate('storefront', 'plans')}
          />
        )}

        {activeView === 'confirmation' && !activeOrder && (
          <DashboardView
            orders={orders}
            servers={servers}
            onToggleServerStatus={handleToggleServerStatus}
            onRestartServer={handleRestartServer}
            onResetDemoData={handleResetDemoData}
            onGoToPlans={() => handleNavigate('storefront', 'plans')}
            onViewOrder={handleViewOrder}
          />
        )}

        {activeView === 'dashboard' && (
          <DashboardView
            orders={orders}
            servers={servers}
            onToggleServerStatus={handleToggleServerStatus}
            onRestartServer={handleRestartServer}
            onResetDemoData={handleResetDemoData}
            onGoToPlans={() => handleNavigate('storefront', 'plans')}
            onViewOrder={handleViewOrder}
          />
        )}

        {activeView === 'guide' && (
          <TestingGuideView
            orderCount={orders.length}
            serverRowCount={servers.length}
            onBackToStorefront={() => handleNavigate('storefront', 'plans')}
            onOpenDashboard={() => handleNavigate('dashboard')}
            onLaunchScenario={handleLaunchScenario}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            KoraCloud Demo — Personal trial and sandbox interface only. No real payments, card data, or UPI transfers are processed.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('storefront', 'plans')}
              className="hover:text-slate-900 cursor-pointer whitespace-nowrap"
            >
              Plans
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('checkout')}
              className="hover:text-slate-900 cursor-pointer whitespace-nowrap"
            >
              Checkout
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="hover:text-slate-900 cursor-pointer whitespace-nowrap"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('guide')}
              className="px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Testing Guide &amp; Details
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
