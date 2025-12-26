 import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Filter } from 'lucide-react';
import { Card } from '@/components/dashboard/Cards';
import { ChartCard } from '@/components/dashboard/Charts';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  monthlyPerformance,
  formatIndianCurrency,
  formatIndianNumber,
  formatIndianCompact,
} from '@/data/mockData';

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('12months');

  // Calculate totals
  const totals = monthlyPerformance.reduce(
    (acc, curr) => ({
      revenue: acc.revenue + curr.revenue,
      orders: acc.orders + curr.orders,
      users: curr.users, // Latest users count
    }),
    { revenue: 0, orders: 0, users: 0 }
  );

  const avgOrderValue = totals.revenue / totals.orders;

  // User growth data
  const userGrowthData = monthlyPerformance.map((item, index) => ({
    month: item.month,
    users: item.users,
    growth: index > 0 ? item.users - monthlyPerformance[index - 1].users : 0,
  }));

  // Revenue breakdown data (in Lakhs for chart)
  const revenueBreakdown = monthlyPerformance.map((item) => ({
    month: item.month,
    revenue: item.revenue / 100000,
    avgOrder: Math.round(item.revenue / item.orders),
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Deep dive into your business performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[160px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="12months">Last 12 months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="text-center py-8">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Total Revenue
            </p>
            {/* FIXED: Removed gradient-text */}
            <p className="text-4xl font-bold text-white">
              {formatIndianCompact(totals.revenue)}
            </p>
            <p className="text-sm text-success mt-2">+24.5% vs last year</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="text-center py-8">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Total Orders
            </p>
            <p className="text-4xl font-bold">
              {formatIndianNumber(totals.orders)}
            </p>
            <p className="text-sm text-success mt-2">+18.2% vs last year</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="text-center py-8">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Avg. Order Value
            </p>
            <p className="text-4xl font-bold">
              {formatIndianCurrency(Math.round(avgOrderValue))}
            </p>
            <p className="text-sm text-success mt-2">+5.3% vs last year</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="text-center py-8">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Active Users
            </p>
            <p className="text-4xl font-bold">
              {formatIndianNumber(totals.users)}
            </p>
            <p className="text-sm text-success mt-2">+130% vs last year</p>
          </Card>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Revenue Trend"
          description="Monthly revenue (₹ Lakhs)"
          data={revenueBreakdown}
          type="area"
          xAxisKey="month"
          height={350}
          dataKeys={[
            { key: 'revenue', color: 'hsl(var(--primary))', name: 'Revenue (₹ L)' },
          ]}
        />

        <ChartCard
          title="User Growth"
          description="Monthly active users and new signups"
          data={userGrowthData}
          type="line"
          xAxisKey="month"
          height={350}
          dataKeys={[
            { key: 'users', color: 'hsl(var(--info))', name: 'Total Users' },
            { key: 'growth', color: 'hsl(var(--success))', name: 'New Users' },
          ]}
        />
      </div>

      {/* Sales Performance */}
      <ChartCard
        title="Sales Performance"
        description="Comprehensive view of orders and revenue"
        data={monthlyPerformance}
        type="bar"
        xAxisKey="month"
        height={350}
        dataKeys={[
          { key: 'orders', color: 'hsl(var(--primary))', name: 'Orders' },
          { key: 'users', color: 'hsl(var(--chart-5))', name: 'Users' },
        ]}
      />
    </div>
  );
}
