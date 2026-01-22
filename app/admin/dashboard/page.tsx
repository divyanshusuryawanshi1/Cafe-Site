'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import MetricCard from '@/components/admin/MetricCard';
import RevenueChart from '@/components/admin/RevenueChart';
import OrdersLineChart from '@/components/admin/OrdersLineChart';
import styles from './page.module.css';

export default function AdminDashboard() {
    const [allOrders, setAllOrders] = useState<any[]>([]);
    const [filteredOrders, setFilteredOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null; label: string }>({
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        end: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 23, 59, 59, 999),
        label: 'This month'
    });

    useEffect(() => {
        fetchOrders();

        // Subscribe to real-time changes
        const channel = supabase
            .channel('orders_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
                fetchOrders();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    useEffect(() => {
        filterOrdersByDateRange();
    }, [allOrders, dateRange]);

    async function fetchOrders() {
        const { data } = await supabase
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false });
        setAllOrders(data || []);
        setLoading(false);
    }

    function filterOrdersByDateRange() {
        if (!dateRange.start || !dateRange.end) {
            setFilteredOrders(allOrders);
            return;
        }

        const filtered = allOrders.filter(order => {
            const orderDate = new Date(order.created_at);
            return orderDate >= dateRange.start! && orderDate <= dateRange.end!;
        });
        setFilteredOrders(filtered);
    }

    // Calculate metrics
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total_amount, 0);
    const totalOrders = filteredOrders.length;

    const today = new Date().toISOString().split('T')[0];
    const todayOrders = filteredOrders.filter(order => order.created_at.startsWith(today));
    const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total_amount, 0);

    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    const recentOrders = filteredOrders.slice(0, 10);

    if (loading) {
        return (
            <ProtectedRoute>
                <div className={styles.loading}>
                    <div className="spinner"></div>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className={styles.page}>
                <AdminSidebar />

                <div className={styles.content}>
                    <AdminHeader onDateRangeChange={setDateRange} />

                    <main className={styles.main}>
                        <div className={styles.container}>
                            {/* Metrics */}
                            <div className={styles.metricsGrid}>
                                <MetricCard
                                    title="Total Revenue"
                                    value={`₹${totalRevenue.toLocaleString()}`}
                                    trend="+12%"
                                />
                                <MetricCard
                                    title="Total Orders"
                                    value={totalOrders.toString()}
                                    trend="+8%"
                                />
                                <MetricCard
                                    title="Today's Revenue"
                                    value={`₹${todayRevenue.toLocaleString()}`}
                                    trend="+5%"
                                />
                                <MetricCard
                                    title="Avg Order Value"
                                    value={`₹${Math.round(averageOrderValue)}`}
                                    trend="+3%"
                                />
                            </div>

                            {/* Charts */}
                            <div className={styles.chartsGrid}>
                                <div className={styles.chartCard}>
                                    <h3>Revenue Trend</h3>
                                    <RevenueChart orders={filteredOrders} />
                                </div>

                                <div className={styles.chartCard}>
                                    <h3>Orders Trend</h3>
                                    <OrdersLineChart orders={filteredOrders} />
                                </div>
                            </div>

                            {/* Recent Orders */}
                            <div className={styles.recentOrders}>
                                <h3>Recent Orders</h3>
                                <table className={styles.table}>
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Customer</th>
                                            <th>Table</th>
                                            <th>Amount</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentOrders.map((order) => (
                                            <tr key={order.id}>
                                                <td>#{order.id.substring(0, 8)}</td>
                                                <td>{order.customer_name}</td>
                                                <td>{order.table_number}</td>
                                                <td>₹{order.total_amount}</td>
                                                <td>{new Date(order.created_at).toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
