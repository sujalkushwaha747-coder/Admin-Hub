import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import { Card } from '@/components/dashboard/Cards';
import { DataTable, Column, StatusBadge } from '@/components/dashboard/DataTable';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { orders, Order, formatIndianCurrency, formatIndianNumber } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

export default function OrdersPage() {
  const [orderList, setOrderList] = useState(orders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const { toast } = useToast();

  const columns: Column<Order>[] = [
    {
      key: 'id',
      header: 'Order ID',
      sortable: true,
      render: (value) => <span className="font-mono text-sm">{value}</span>,
    },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (_, order) => (
        <div>
          <p className="font-medium">{order.customer}</p>
          <p className="text-xs text-muted-foreground">{order.email}</p>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      render: (value) => (
        <span className="font-semibold">{formatIndianCurrency(value)}</span>
      ),
    },
    {
      key: 'items',
      header: 'Items',
      render: (value) => <span>{value} item{value > 1 ? 's' : ''}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => <StatusBadge status={value} />,
    },
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString('en-IN'),
    },
  ];

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrderList((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    toast({
      title: 'Order updated',
      description: `Order ${orderId} status changed to ${newStatus}.`,
    });
    setIsDetailOpen(false);
  };

  // Stats
  const totalRevenue = orderList.reduce((sum, o) => sum + o.amount, 0);
  const pendingOrders = orderList.filter((o) => o.status === 'pending').length;
  const completedOrders = orderList.filter((o) => o.status === 'completed').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
          <p className="text-muted-foreground">
            Track and manage customer orders
          </p>
        </div>
        <Button className="gap-2">
          <Package className="w-4 h-4" />
          Export Orders
        </Button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 rounded-xl bg-card border border-border"
        >
          <p className="text-sm text-muted-foreground">Total Orders</p>
          <p className="text-2xl font-bold">{formatIndianNumber(orderList.length)}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-4 rounded-xl bg-card border border-border"
        >
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-2xl font-bold text-success">
            {formatIndianCurrency(totalRevenue)}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl bg-card border border-border"
        >
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-warning">{pendingOrders}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="p-4 rounded-xl bg-card border border-border"
        >
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold text-primary">{completedOrders}</p>
        </motion.div>
      </div>

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <DataTable
            data={orderList}
            columns={columns}
            searchPlaceholder="Search orders..."
            pageSize={5}
            actions={(order) => [
              { label: 'View Details', onClick: () => handleViewOrder(order) },
              ...(order.status === 'pending'
                ? [
                    {
                      label: 'Mark Completed',
                      onClick: () => handleUpdateStatus(order.id, 'completed'),
                    },
                    {
                      label: 'Cancel Order',
                      onClick: () => handleUpdateStatus(order.id, 'cancelled'),
                      variant: 'destructive' as const,
                    },
                  ]
                : []),
            ]}
          />
        </Card>
      </motion.div>

      {/* Order Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Order Details
            </DialogTitle>
            <DialogDescription>
              {selectedOrder?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 py-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Status</span>
                <StatusBadge status={selectedOrder.status} />
              </div>
              <Separator />
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer</span>
                  <span className="font-medium">{selectedOrder.customer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span className="text-sm">{selectedOrder.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items</span>
                  <span>{selectedOrder.items} item{selectedOrder.items > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span>{new Date(selectedOrder.date).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary">
                  {formatIndianCurrency(selectedOrder.amount)}
                </span>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            {selectedOrder?.status === 'pending' && (
              <>
                <Button
                  variant="outline"
                  onClick={() => handleUpdateStatus(selectedOrder.id, 'cancelled')}
                  className="text-destructive hover:text-destructive"
                >
                  Cancel Order
                </Button>
                <Button
                  onClick={() => handleUpdateStatus(selectedOrder.id, 'completed')}
                >
                  Mark Completed
                </Button>
              </>
            )}
            {selectedOrder?.status !== 'pending' && (
              <Button onClick={() => setIsDetailOpen(false)}>Close</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
