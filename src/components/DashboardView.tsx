import { useMemo, useState } from 'react';
import {
  Download,
  Play,
  Plus,
  RotateCcw,
  Search,
  Server,
  Square,
  Trash2,
} from 'lucide-react';
import { DemoOrder, DemoServer, ServerStatus, formatInr } from '../data/plans';
import { downloadDemoReceipt } from './OrderConfirmation';

interface DashboardViewProps {
  orders: DemoOrder[];
  servers: DemoServer[];
  onToggleServerStatus: (serverId: string, nextStatus: ServerStatus) => void;
  onRestartServer: (serverId: string) => void;
  onResetDemoData: () => void;
  onGoToPlans: () => void;
  onViewOrder: (order: DemoOrder) => void;
}

export function DashboardView({
  orders,
  servers,
  onToggleServerStatus,
  onRestartServer,
  onResetDemoData,
  onGoToPlans,
  onViewOrder,
}: DashboardViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ServerStatus>('all');
  const [restartingId, setRestartingId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalAllocatedServers = useMemo(
    () => orders.reduce((acc, order) => acc + order.serverCount, 0),
    [orders],
  );
  const totalStorageGb = useMemo(
    () => orders.reduce((acc, order) => acc + order.storageGb, 0),
    [orders],
  );
  const totalSimulatedSpend = useMemo(
    () => orders.reduce((acc, order) => acc + order.totalInr, 0),
    [orders],
  );
  const runningVisibleCount = useMemo(
    () => servers.filter((srv) => srv.status === 'running').length,
    [servers],
  );

  const filteredServers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return servers.filter((srv) => {
      if (statusFilter !== 'all' && srv.status !== statusFilter) return false;
      if (!query) return true;
      return (
        srv.hostname.toLowerCase().includes(query) ||
        srv.planName.toLowerCase().includes(query) ||
        srv.region.toLowerCase().includes(query) ||
        srv.privateIp.toLowerCase().includes(query)
      );
    });
  }, [servers, searchQuery, statusFilter]);

  const handleRestart = (serverId: string) => {
    setRestartingId(serverId);
    onRestartServer(serverId);
    window.setTimeout(() => setRestartingId(null), 700);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-slate-500">Internal demo console · Saved locally in your browser</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Demo server dashboard
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {orders.length > 0 && !confirmReset && (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Reset Demo</span>
            </button>
          )}
          {confirmReset && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetDemoData();
                }}
                className="px-3.5 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer whitespace-nowrap"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={onGoToPlans}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Demo Server</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Allocated Demo Nodes</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {totalAllocatedServers.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Running Sample Rows</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-emerald-700">
            {runningVisibleCount} / {servers.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Storage Allocated</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {totalStorageGb.toLocaleString('en-IN')} GB
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Simulated Total</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {formatInr(totalSimulatedSpend)}
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="mt-8 bg-white border border-slate-200 rounded-xl p-10 text-center">
          <Server className="w-10 h-10 text-slate-400 mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-slate-900">No demo servers provisioned yet</h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Select any sample plan and run the simulated checkout to inspect how nodes and receipts appear in this dashboard.
          </p>
          <button
            type="button"
            onClick={onGoToPlans}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer whitespace-nowrap"
          >
            <span>Browse Plans</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Provisioned sample nodes</h2>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter hostname or region"
                    aria-label="Filter demo servers"
                    className="pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['all', 'running', 'stopped'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`px-3 py-1 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer whitespace-nowrap ${
                        statusFilter === status
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Hostname</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Plan</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Region</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Private IP</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">State</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredServers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 px-4 text-center text-sm text-slate-500">
                        No sample servers match your current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredServers.map((srv) => {
                      const isRestarting = restartingId === srv.id;
                      const isRunning = srv.status === 'running';
                      return (
                        <tr key={srv.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 font-mono text-xs sm:text-sm font-medium text-slate-900 whitespace-nowrap">
                            {srv.hostname}
                          </td>
                          <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                            {srv.planName} · <span className="font-mono text-xs tabular-nums">{srv.storageGb} GB</span>
                          </td>
                          <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{srv.region}</td>
                          <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap">
                            {srv.privateIp}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span
                              className={`text-xs font-medium ${
                                isRestarting
                                  ? 'text-amber-700'
                                  : isRunning
                                    ? 'text-emerald-700'
                                    : 'text-slate-500'
                              }`}
                            >
                              {isRestarting ? 'Restarting' : isRunning ? 'Running' : 'Stopped'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onToggleServerStatus(srv.id, isRunning ? 'stopped' : 'running')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md cursor-pointer"
                              >
                                {isRunning ? (
                                  <>
                                    <Square className="w-3 h-3" aria-hidden="true" />
                                    <span>Stop</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3 h-3" aria-hidden="true" />
                                    <span>Start</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRestart(srv.id)}
                                disabled={isRestarting}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 rounded-md cursor-pointer"
                              >
                                <RotateCcw
                                  className={`w-3 h-3 ${isRestarting ? 'animate-spin' : ''}`}
                                  aria-hidden="true"
                                />
                                <span>Restart</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Demo order history</h2>
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Transaction ID</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Plan</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Payment method</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Simulated total</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order.transactionId} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onViewOrder(order)}
                          className="text-blue-700 hover:underline cursor-pointer"
                        >
                          {order.transactionId}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                        {order.planName} · {order.serverCount.toLocaleString('en-IN')}{' '}
                        {order.serverCount === 1 ? 'node' : 'nodes'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{order.paymentLabel}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-slate-900 whitespace-nowrap">
                        {formatInr(order.totalInr)}
                        {order.promoApplied && (
                          <span className="ml-2 text-xs text-emerald-700">−₹{order.discountInr}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => downloadDemoReceipt(order)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md cursor-pointer"
                        >
                          <Download className="w-3 h-3" aria-hidden="true" />
                          <span>TXT</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
