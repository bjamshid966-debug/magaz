import React from 'react';
import { FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';

export default function OrdersTab({ orders, stats }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-black bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
        Buyurtmalar
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatSummary title="Jami" value={stats.totalOrders} bg="from-purple-600 to-pink-600" />
        <StatSummary title="Kutilmoqda" value={stats.pendingOrders} bg="from-yellow-500 to-orange-500" textColor="text-yellow-600" />
        <StatSummary title="Bajarilgan" value={stats.completedOrders} bg="from-green-500 to-emerald-500" textColor="text-green-600" />
        <StatSummary title="Daromad" value={`$${stats.totalRevenue.toFixed(2)}`} bg="from-purple-600 to-pink-600" textColor="text-purple-600" />
      </div>

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-linear-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-linear-to-r from-purple-600 to-pink-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Xaridor</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Mahsulotlar</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Jami</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Sana</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">#{order.id}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-slate-800 dark:text-white">{order.userName}</p>
                        <p className="text-xs text-slate-500">{order.userEmail}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {order.items?.length || 0} ta mahsulot
                    </td>
                    <td className="px-6 py-4 font-bold text-purple-600">${order.total?.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 w-fit ${
                        order.status === 'completed' 
                          ? 'bg-green-100 text-green-700'
                          : order.status === 'pending' 
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {order.status === 'completed' ? <FiCheckCircle /> :
                         order.status === 'pending' ? <FiClock /> :
                         <FiXCircle />}
                        {order.status === 'completed' ? 'Bajarildi' :
                         order.status === 'pending' ? 'Kutilmoqda' : 'Bekor qilingan'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(order.date).toLocaleDateString('uz-UZ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatSummary({ title, value, textColor = "text-slate-800 dark:text-white" }) {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-0 group-hover:opacity-30 transition"></div>
      <div className="relative bg-white dark:bg-slate-800 rounded-xl p-5 shadow-lg border border-slate-200 dark:border-slate-700">
        <p className="text-sm text-slate-500">{title}</p>
        <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
      </div>
    </div>
  );
}