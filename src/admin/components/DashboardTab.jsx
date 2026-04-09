import React from 'react';
import { 
  FiTrendingUp, FiTag, FiActivity, FiChevronDown, 
  FiStar, FiDollarSign, FiShoppingBag, FiPackage, FiUsers,
  FiCalendar, FiTrendingDown, FiCheckCircle, FiClock, FiGift
} from 'react-icons/fi';

export default function DashboardTab({ stats, products, dateRange, setDateRange }) {
  const USD_TO_UZS = 12700;
  const getProgressWidth = (count, total) => {
    if (!total || total === 0) return '0%';
    return `${(count / total) * 100}%`;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent">
            Dashboard
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Platforma statistikasi</p>
        </div>
        <div className="flex items-center gap-2 bg-white dark:bg-[#1E293B] p-2 rounded-xl border border-gray-200 dark:border-gray-700">
          <FiCalendar className="text-gray-400" />
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent text-sm focus:outline-none dark:text-white"
          >
            <option value="week" className="text-black">Oxirgi 7 kun</option>
            <option value="month" className="text-black">Oxirgi 30 kun</option>
            <option value="year" className="text-black">Oxirgi yil</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GoldStatCard
          title="Jami daromad"
          value={`$${stats.totalRevenue?.toFixed(2) || '0.00'}`}
          subValue={`${((stats.totalRevenue || 0) * USD_TO_UZS).toLocaleString()} so'm`}
          change={`+${stats.monthlyGrowth || 0}%`}
          icon={<FiDollarSign className="text-2xl text-white" />}
        />
        
        <EmeraldStatCard
          title="Buyurtmalar"
          value={stats.totalOrders || 0}
          change={`${stats.completedOrders || 0} ta bajarilgan`}
          icon={<FiShoppingBag className="text-2xl text-white" />}
          extra={
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div><p className="text-xs text-gray-500">Kutilmoqda</p><p className="font-bold text-yellow-600">{stats.pendingOrders || 0}</p></div>
              <div><p className="text-xs text-gray-500">Bajarilgan</p><p className="font-bold text-emerald-600">{stats.completedOrders || 0}</p></div>
              <div><p className="text-xs text-gray-500">Bekor</p><p className="font-bold text-red-600">{stats.cancelledOrders || 0}</p></div>
            </div>
          }
        />
        
        <GoldStatCard
          title="Mahsulotlar"
          value={stats.totalProducts || 0}
          change={`${products?.filter(p => p.status === 'ongoing').length || 0} ta davom etmoqda`}
          icon={<FiPackage className="text-2xl text-white" />}
          progress={{ value: stats.totalProducts || 0, total: 100, label: "Jami mahsulotlar" }}
        />
        
        <EmeraldStatCard
          title="Foydalanuvchilar"
          value={stats.totalUsers || 0}
          change={`+${stats.userStats?.new || 0} yangi`}
          icon={<FiUsers className="text-2xl text-white" />}
          extra={
            <div className="mt-4 flex justify-between text-sm">
              <div><p className="text-xs text-gray-500">Faol</p><p className="font-bold text-emerald-600">{stats.userStats?.active || 0}</p></div>
              <div><p className="text-xs text-gray-500">Bloklangan</p><p className="font-bold text-red-600">{stats.userStats?.banned || 0}</p></div>
            </div>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="relative group lg:col-span-1">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
          <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiTag className="text-[#FFD700]" />
              Mashhur kategoriyalar
            </h3>
            <div className="space-y-4">
              {stats.popularCategories?.length > 0 ? (
                stats.popularCategories.map((cat, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">{cat.name}</span>
                      <span className="font-medium text-gray-800 dark:text-white">{cat.count} ta</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-[#FFD700] to-emerald-500 h-2 rounded-full" 
                        style={{ width: getProgressWidth(cat.count, stats.totalProducts) }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">Ma'lumot yo'q</p>
              )}
            </div>
          </div>
        </div>
        <div className="relative group lg:col-span-2">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
          <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiActivity className="text-emerald-500" />
              So'nggi faoliyat
            </h3>
            <div className="space-y-4">
              {stats.recentActivities?.length > 0 ? (
                stats.recentActivities.map((activity, i) => (
                  <div key={i} className="flex items-start gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gradient-to-r hover:from-[#FFD700]/10 hover:to-emerald-500/10 transition">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${activity.color || 'from-[#FFD700] to-emerald-500'} flex items-center justify-center text-white shadow-lg`}>
                      <activity.icon />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 dark:text-white">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                    <FiChevronDown className="text-gray-400 rotate-270" />
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">Hech qanday faoliyat yo'q</p>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
        <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <FiStar className="text-[#FFD700]" />
            Top mahsulotlar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {stats.topProducts?.length > 0 ? (
              stats.topProducts.map((product, i) => (
                <div key={product.id} className="relative group/card">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl blur opacity-0 group-hover/card:opacity-50 transition"></div>
                  <div className="relative bg-white dark:bg-[#1E293B] rounded-xl p-3 border border-gray-200 dark:border-gray-700">
                    <div className="relative">
                      <img 
                        src={product.thumbnail || product.images?.[0]} 
                        className="w-full h-32 object-cover rounded-lg mb-3" 
                        alt={product.title}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/300x128?text=No+Image'; }}
                      />
                      <div className={`absolute -top-2 -left-2 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                        i === 0 ? 'bg-gradient-to-r from-[#FFD700] to-[#FDB931]' :
                        i === 1 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                        i === 2 ? 'bg-gradient-to-r from-[#FFD700] to-[#FDB931]' :
                        'bg-gradient-to-r from-gray-500 to-gray-600'
                      }`}>
                        #{i + 1}
                      </div>
                    </div>
                    <h4 className="font-medium text-sm line-clamp-1 text-gray-800 dark:text-white">{product.title}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">${product.price?.toFixed(2)}</span>
                      <span className="text-xs flex items-center gap-1 text-[#FFD700]">
                        <FiStar className="fill-current" /> {product.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-5 text-center py-8 text-gray-500">
                Hech qanday mahsulot topilmadi
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function GoldStatCard({ title, value, subValue, change, icon, extra, progress }) {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-[#FDB931] rounded-2xl blur opacity-0 group-hover:opacity-40 transition"></div>
      <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg hover:shadow-xl transition border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
            <h3 className="text-3xl font-bold mt-2 bg-gradient-to-r from-[#FFD700] to-[#FDB931] bg-clip-text text-transparent">{value}</h3>
            {subValue && <p className="text-xs text-gray-500 mt-1">{subValue}</p>}
            <div className="flex items-center gap-1 mt-2 text-emerald-500">
              <FiTrendingUp />
              <span className="text-sm">{change}</span>
            </div>
          </div>
          <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#FDB931] flex items-center justify-center shadow-lg">
            {icon}
          </div>
        </div>
        {progress && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-500">{progress.label}</span>
              <span className="font-medium">{progress.value}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-gradient-to-r from-[#FFD700] to-[#FDB931] h-1.5 rounded-full" style={{ width: `${(progress.value / progress.total) * 100}%` }} />
            </div>
          </div>
        )}
        {extra}
      </div>
    </div>
  );
}

function EmeraldStatCard({ title, value, change, icon, extra, progress }) {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl blur opacity-0 group-hover:opacity-40 transition"></div>
      <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg hover:shadow-xl transition border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
            <h3 className="text-3xl font-bold mt-2 bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">{value}</h3>
            <div className="flex items-center gap-1 mt-2 text-emerald-500">
              <FiTrendingUp />
              <span className="text-sm">{change}</span>
            </div>
          </div>
          <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg">
            {icon}
          </div>
        </div>
        {progress && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-500">{progress.label}</span>
              <span className="font-medium">{progress.value}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-1.5 rounded-full" style={{ width: `${(progress.value / progress.total) * 100}%` }} />
            </div>
          </div>
        )}
        {extra}
      </div>
    </div>
  );
}