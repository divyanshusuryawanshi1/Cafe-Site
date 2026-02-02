'use client';

import { useEffect, useState } from 'react';
import { supabase, MenuItem } from '@/lib/supabase';
import Navbar from '@/components/public/Navbar';
import Link from 'next/link';
import styles from './page.module.css';

type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
};

export default function OrderPage() {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [customerName, setCustomerName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [tableNumber, setTableNumber] = useState('');
    const [email, setEmail] = useState('');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderId, setOrderId] = useState('');

    useEffect(() => {
        async function fetchMenuItems() {
            const { data } = await supabase
                .from('menu_items')
                .select('*')
                .eq('available', true);
            setMenuItems(data || []);
        }
        fetchMenuItems();
    }, []);

    const addToCart = (item: MenuItem) => {
        const existing = cart.find((i) => i.id === item.id);
        if (existing) {
            setCart(
                cart.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                )
            );
        } else {
            setCart([...cart, { id: item.id, name: item.name, price: item.price, quantity: 1 }]);
        }
    };

    const removeFromCart = (id: string) => {
        setCart(cart.filter((i) => i.id !== id));
    };

    const updateQuantity = (id: string, quantity: number) => {
        if (quantity === 0) {
            removeFromCart(id);
        } else {
            setCart(cart.map((i) => (i.id === id ? { ...i, quantity } : i)));
        }
    };

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data, error } = await supabase
                .from('orders')
                .insert([
                    {
                        customer_name: customerName,
                        phone_number: phoneNumber,
                        table_number: tableNumber,
                        email: email || null,
                        notes: notes || null,
                        items: cart,
                        total_amount: totalAmount,
                        status: 'pending',
                    },
                ])
                .select();

            if (error) throw error;

            setOrderId(data[0].id);
            setOrderPlaced(true);
            setCart([]);
            setCustomerName('');
            setPhoneNumber('');
            setTableNumber('');
            setEmail('');
            setNotes('');
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (orderPlaced) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <div className="container">
                        <div className={styles.success}>
                            <h1>✅ Order Placed!</h1>
                            <p>Your order has been received.</p>
                            <p className={styles.orderId}>Order ID: {orderId.substring(0, 8)}</p>
                            <Link href="/menu" className="btn btn-primary">
                                Back to Menu
                            </Link>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className="container">
                    <h1 className={styles.title}>Place Your Order</h1>

                    <div className={styles.content}>
                        {/* Cart */}
                        <div className={styles.cart}>
                            <h2>Your Order</h2>
                            {cart.length === 0 ? (
                                <p className={styles.emptyCart}>Your cart is empty</p>
                            ) : (
                                <>
                                    {cart.map((item) => (
                                        <div key={item.id} className={styles.cartItem}>
                                            <div>
                                                <strong>{item.name}</strong>
                                                <p>₹{item.price} each</p>
                                            </div>
                                            <div className={styles.quantityControls}>
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                                    -
                                                </button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                    +
                                                </button>
                                            </div>
                                            <div>
                                                <strong>₹{item.price * item.quantity}</strong>
                                            </div>
                                        </div>
                                    ))}
                                    <div className={styles.total}>
                                        <strong>Total:</strong>
                                        <strong>₹{totalAmount}</strong>
                                    </div>
                                </>
                            )}

                            <h3>Add Items</h3>
                            <div className={styles.menuList}>
                                {menuItems.map((item) => (
                                    <div key={item.id} className={styles.menuItem}>
                                        <div>
                                            <strong>{item.name}</strong>
                                            <p>₹{item.price}</p>
                                        </div>
                                        <button onClick={() => addToCart(item)} className="btn btn-secondary">
                                            Add
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Customer Form */}
                        <div className={styles.form}>
                            <h2>Your Details</h2>
                            <form onSubmit={handleSubmit}>
                                <div className={styles.formGroup}>
                                    <label className="label">Name *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        value={customerName}
                                        onChange={(e) => setCustomerName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className="label">Phone Number *</label>
                                    <input
                                        type="tel"
                                        className="input"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className="label">Table Number *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        value={tableNumber}
                                        onChange={(e) => setTableNumber(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className="label">Email (optional)</label>
                                    <input
                                        type="email"
                                        className="input"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className="label">Special Notes</label>
                                    <textarea
                                        className="input"
                                        rows={3}
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary" disabled={loading || cart.length === 0}>
                                    {loading ? 'Placing Order...' : 'Place Order'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
