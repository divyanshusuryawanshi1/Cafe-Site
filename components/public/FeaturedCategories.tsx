'use client';

import { useEffect, useState } from 'react';
import { supabase, Category } from '@/lib/supabase';

export default function FeaturedCategories() {
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        async function fetchCategories() {
            const { data } = await supabase
                .from('categories')
                .select('*')
                .order('display_order')
                .limit(4);
            setCategories(data || []);
        }
        fetchCategories();
    }, []);

    return (
        <section className="section">
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    Featured Categories
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="glass-card"
                            style={{ textAlign: 'center', padding: '2rem' }}
                        >
                            <h3>{category.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
