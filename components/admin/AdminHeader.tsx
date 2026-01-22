'use client';

import { useState } from 'react';
import DateRangeSelector from './DateRangeSelector';
import styles from './AdminHeader.module.css';

interface AdminHeaderProps {
    title?: string;
    onDateRangeChange?: (range: { start: Date | null; end: Date | null; label: string }) => void;
}

export default function AdminHeader({ title, onDateRangeChange }: AdminHeaderProps) {

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const formatDate = () => {
        return new Date().toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <header className={styles.header}>
            <div className={styles.left}>
                <div className={styles.greeting}>
                    <h1>{getGreeting()}, Admin! 👋</h1>
                    <p>Here&apos;s what&apos;s happening in your cafe today.</p>
                </div>
            </div>

            <div className={styles.right}>

                {onDateRangeChange && (
                    <DateRangeSelector onRangeChange={onDateRangeChange} />
                )}

                <div className={styles.date}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{formatDate()}</span>
                </div>

                <div className={styles.profile}>
                    <div className={styles.avatar}>A</div>
                </div>
            </div>
        </header>
    );
}
