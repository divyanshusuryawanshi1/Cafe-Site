'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import styles from './page.module.css';

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();

        // Real-time subscription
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

    async function fetchOrders() {
        const { data } = await supabase
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false });
        setOrders(data || []);
        setLoading(false);
    }

    const exportCustomersToCSV = () => {
        // Get unique customers by phone number
        const uniqueCustomers = new Map();
        orders.forEach(order => {
            if (!uniqueCustomers.has(order.phone_number)) {
                uniqueCustomers.set(order.phone_number, {
                    name: order.customer_name,
                    phone: order.phone_number,
                    email: order.email || 'N/A'
                });
            }
        });

        // Create CSV content
        const csvHeaders = ['Name', 'Phone Number', 'Email'];
        const csvRows = Array.from(uniqueCustomers.values()).map(customer =>
            [customer.name, customer.phone, customer.email]
        );

        // Combine headers and rows
        const csvContent = [
            csvHeaders.join(','),
            ...csvRows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `customers_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.phone_number.includes(searchTerm) ||
            order.id.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
    });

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
                    <AdminHeader />

                    <main className={styles.main}>
                        <div className={styles.container}>
                            <h1 className={styles.title}>Orders Management</h1>

                            {/* Search */}
                            <div className={styles.controls}>
                                <input
                                    type="text"
                                    placeholder="Search by customer, phone, or order ID..."
                                    className="input"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ maxWidth: '400px' }}
                                />
                                <button
                                    onClick={exportCustomersToCSV}
                                    className="btn btn-primary"
                                    style={{ marginLeft: '12px' }}
                                >
                                    📥 Export Customers
                                </button>
                            </div>

                            {/* Orders Grid */}
                            <div className={styles.ordersGrid}>
                                {filteredOrders.map((order) => (
                                    <div key={order.id} className={styles.orderCard}>
                                        <div className={styles.orderHeader}>
                                            <span className={styles.orderId}>#{order.id.substring(0, 8)}</span>
                                        </div>

                                        <div className={styles.orderInfo}>
                                            <div>
                                                <strong>{order.customer_name}</strong>
                                                <p>{order.phone_number}</p>
                                            </div>
                                            <div>
                                                <strong>Table {order.table_number}</strong>
                                                <p>{new Date(order.created_at).toLocaleString()}</p>
                                            </div>
                                        </div>

                                        <div className={styles.orderItems}>
                                            <strong>Items:</strong>
                                            {order.items.map((item: any, idx: number) => (
                                                <p key={idx}>{item.quantity}x {item.name} - ₹{item.price}</p>
                                            ))}
                                        </div>

                                        <div className={styles.orderFooter}>
                                            <span className={styles.total}>Total: ₹{order.total_amount}</span>
                                        </div>

                                        {order.notes && (
                                            <div className={styles.notes}>
                                                <strong>Notes:</strong> {order.notes}
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {filteredOrders.length === 0 && (
                                    <div className={styles.empty}>
                                        <p>No orders found.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
