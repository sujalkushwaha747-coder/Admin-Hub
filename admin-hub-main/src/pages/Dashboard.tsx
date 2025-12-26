import { motion } from 'framer-motion';
import { Users, IndianRupee, ShoppingCart, TrendingUp, Activity, Target } from 'lucide-react';
import { KPICard } from '@/components/dashboard/Cards';
import { ChartCard } from '@/components/dashboard/Charts';
import { ActivityTable } from '@/components/dashboard/ActivityTable';
import { kpiData, monthlyPerformance, weeklyData, formatIndianCurrency, formatIndianNumber, formatIndianCompact } from '@/data/mockData';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your business.
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard
          title="Total Users"
          value={formatIndianNumber(kpiData.totalUsers)}
          change={12.5}
          icon={Users}
          delay={0}
        />
        <KPICard
          title="Revenue"
          value={formatIndianCompact(kpiData.totalRevenue)}
          change={24.5}
          icon={IndianRupee}
          delay={0.1}
        />
        <KPICard
          title="Total Orders"
          value={formatIndianNumber(kpiData.totalOrders)}
          change={8.2}
          icon={ShoppingCart}
          delay={0.2}
        />
        <KPICard
          title="Growth Rate"
          value={`${kpiData.growthRate}%`}
          change={4.1}
          icon={TrendingUp}
          delay={0.3}
        />
        <KPICard
          title="Active Users"
          value={formatIndianNumber(kpiData.activeUsers)}
          change={15.3}
          icon={Activity}
          delay={0.4}
        />
        <KPICard
          title="Conversion"
          value={`${kpiData.conversionRate}%`}
          change={-2.1}
          icon={Target}
          delay={0.5}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ChartCard
            title="Monthly Performance"
            description="Revenue and orders over the past year"
            data={monthlyPerformance.map(item => ({
              ...item,
              revenue: item.revenue / 100000, // Convert to Lakhs for chart
            }))}
            type="area"
            xAxisKey="month"
            dataKeys={[
              { key: 'revenue', color: 'hsl(var(--primary))', name: 'Revenue (₹ Lakhs)' },
              { key: 'orders', color: 'hsl(var(--info))', name: 'Orders' },
            ]}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ChartCard
            title="Weekly Overview"
            description="Sales and visitor data this week"
            data={weeklyData.map(item => ({
              ...item,
              sales: item.sales / 1000, // Convert to thousands for chart
            }))}
            type="bar"
            xAxisKey="day"
            dataKeys={[
              { key: 'sales', color: 'hsl(var(--primary))', name: 'Sales (₹ K)' },
              { key: 'visitors', color: 'hsl(var(--chart-5))', name: 'Visitors' },
            ]}
          />
        </motion.div>
      </div>

      {/* Activity Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <ActivityTable />
      </motion.div>
    </div>
  );
}
