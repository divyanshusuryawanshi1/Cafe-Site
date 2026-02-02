'use client';

import { useEffect, useState } from 'react';
import { supabase, MenuItem } from '@/lib/supabase';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from '@/components/public/Navbar';
import styles from './page.module.css';

export default function MenuPage() {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMenuItems() {
            const { data, error } = await supabase
                .from('menu_items')
                .select('*')
                .eq('available', true)
                .order('category')
                .order('name');

            if (error) {
                console.error('Error fetching menu items:', error);
            } else {
                setMenuItems(data || []);
            }
            setLoading(false);
        }

        async function fetchCategories() {
            const { data, error } = await supabase
                .from('categories')
                .select('name')
                .order('display_order');

            if (error) {
                console.error('Error fetching categories:', error);
            } else {
                const cats = data?.map((c: any) => c.name) || [];
                setCategories(['All', ...cats]);
            }
        }

        fetchMenuItems();
        fetchCategories();
    }, []);

    const filteredItems =
        selectedCategory === 'All'
            ? menuItems
            : menuItems.filter((item) => item.category === selectedCategory);

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className="container">
                    <h1 className={styles.title}>Our Menu</h1>

                    {/* Category Filter */}
                    <div className={styles.categoryFilter}>
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''
                                    }`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Menu Grid */}
                    <div className={styles.menuGrid}>
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                className={styles.menuCard}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                onMouseMove={(e) => {
                                    const card = e.currentTarget;
                                    const rect = card.getBoundingClientRect();
                                    const x = e.clientX - rect.left;
                                    const y = e.clientY - rect.top;
                                    const centerX = rect.width / 2;
                                    const centerY = rect.height / 2;
                                    const rotateX = (y - centerY) / 15;
                                    const rotateY = (centerX - x) / 15;
                                    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
                                }}
                            >
                                <div className={styles.imageWrapper}>
                                    {item.image_url ? (
                                        <Image
                                            src={item.image_url}
                                            alt={item.name}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className={styles.image}
                                        />
                                    ) : (
                                        <div className={styles.placeholder}>
                                            <span>🍽️</span>
                                        </div>
                                    )}
                                </div>

                                <div className={styles.cardContent}>
                                    <h3 className={styles.itemName}>{item.name}</h3>
                                    {item.description && (
                                        <p className={styles.description}>{item.description}</p>
                                    )}
                                    <div className={styles.footer}>
                                        <span className={styles.price}>₹{item.price}</span>
                                        <span className={styles.category}>{item.category}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {filteredItems.length === 0 && (
                        <div className={styles.empty}>
                            <p>No menu items found in this category.</p>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
