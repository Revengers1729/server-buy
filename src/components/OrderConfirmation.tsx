import { CheckCircle2, Copy, Download, LayoutDashboard, Check } from 'lucide-react';
import { useState } from 'react';
import { DemoOrder, formatInr } from '../data/plans';

interface OrderConfirmationProps {
  order: DemoOrder;
  onOpenDashboard: () => void;
  onBrowsePlans: () => void;
}

export function downloadDemoReceipt(order: DemoOrder): void {
  const lines = [
    'KoraCloud Demo — Simulated Order Receipt',
    'NOTICE: Personal UI trial only. No real payment occurred.',
    '------------------------------------------------------------',
    `Transaction ID : ${order.transactionId}`,
    `Timestamp      : ${new Date(order.createdAt).toLocaleString()}`,
    `Workspace      : ${order.customerLabel}`,
    `Plan           : ${order.planName}`,
    `Storage        : ${order.storageGb} GB NVMe`,
    `Server Count   : ${order.serverCount.toLocaleString('en-IN')}`,
    `Region         : ${order.region}`,
    `Payment Method : ${order.paymentLabel}`,
    `Subtotal       : ${formatInr(order.subtotalInr)}`,
    `Promo Discount : ${order.discountInr > 0 ? `-${formatInr(order.discountInr)}` : '₹0'}`,
    `Simulated Total: ${formatInr(order.totalInr)}`,
    '------------------------------------------------------------',
    'This receipt is a locally generated sandbox artifact.',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${order.transactionId}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function OrderConfirmation({ order, onOpenDashboard, onBrowsePlans }: OrderConfirmationProps) {
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyTxn = () => {
    navigator.clipboard?.writeText(order.transactionId).catch(() => {});
    setCopiedId(true);
    window.setTimeout(() => setCopiedId(false), 1800);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex items-start gap-3 pb-6 border-b border-slate-100">
          <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-medium text-emerald-700">Simulated verification complete · Demo</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Sample order confirmed
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Your local demo nodes have been added to the internal dashboard. No real money was charged.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg">
          <div>
            <p className="text-xs text-slate-500">Transaction ID (demo)</p>
            <p className="font-mono text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
              {order.transactionId}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyTxn}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {copiedId ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy ID</span>
              </>
            )}
          </button>
        </div>

        <dl className="mt-6 divide-y divide-slate-100 text-sm">
          <div className="py-3 flex items-center justify-between gap-4">
            <dt className="text-slate-600">Plan</dt>
            <dd className="font-medium text-slate-900">{order.planName}</dd>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <dt className="text-slate-600">Provisioned servers</dt>
            <dd className="font-mono tabular-nums text-slate-900">
              {order.serverCount.toLocaleString('en-IN')} {order.serverCount === 1 ? 'Server' : 'Servers'}
            </dd>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <dt className="text-slate-600">Storage allocation</dt>
            <dd className="font-mono tabular-nums text-slate-900">{order.storageGb} GB NVMe</dd>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <dt className="text-slate-600">Region</dt>
            <dd className="text-slate-900">{order.region}</dd>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <dt className="text-slate-600">Workspace label</dt>
            <dd className="text-slate-900">{order.customerLabel}</dd>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <dt className="text-slate-600">Payment method</dt>
            <dd className="text-slate-900 text-right">{order.paymentLabel}</dd>
          </div>
          <div className="py-3 flex items-center justify-between gap-4">
            <dt className="text-slate-600">Promo discount</dt>
            <dd className={`font-mono tabular-nums ${order.discountInr > 0 ? 'text-emerald-700 font-medium' : 'text-slate-500'}`}>
              {order.discountInr > 0 ? `−${formatInr(order.discountInr)}` : '₹0'}
            </dd>
          </div>
          <div className="py-4 flex items-baseline justify-between gap-4">
            <dt className="font-semibold text-slate-900">Simulated total</dt>
            <dd className="text-2xl font-bold font-mono tabular-nums text-slate-900">{formatInr(order.totalInr)}</dd>
          </div>
        </dl>

        {order.serverCount > 6 && (
          <p className="mt-2 text-xs text-slate-500">
            Note: To keep your browser fast, the dashboard displays 6 representative sample rows while tracking the full {order.serverCount.toLocaleString('en-IN')}-server allocation on this order.
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenDashboard}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
            <span>Open Demo Dashboard</span>
          </button>
          <button
            type="button"
            onClick={() => downloadDemoReceipt(order)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Receipt</span>
          </button>
          <button
            type="button"
            onClick={onBrowsePlans}
            className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
          >
            Browse Plans
          </button>
        </div>
      </div>
    </section>
  );
}
