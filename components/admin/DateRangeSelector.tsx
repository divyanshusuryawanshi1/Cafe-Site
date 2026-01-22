'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './DateRangeSelector.module.css';

interface DateRange {
    start: Date | null;
    end: Date | null;
    label: string;
}

interface DateRangeSelectorProps {
    onRangeChange: (range: DateRange) => void;
}

export default function DateRangeSelector({ onRangeChange }: DateRangeSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLabel, setSelectedLabel] = useState('This month');
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const getDateRange = (type: string): DateRange => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

        switch (type) {
            case 'week': {
                const weekAgo = new Date(today);
                weekAgo.setDate(today.getDate() - 7);
                weekAgo.setHours(0, 0, 0, 0);
                return { start: weekAgo, end: today, label: 'Last week' };
            }
            case 'month': {
                const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
                return { start: monthStart, end: today, label: 'This month' };
            }
            case 'year': {
                const yearStart = new Date(now.getFullYear(), 0, 1);
                return { start: yearStart, end: today, label: 'This year' };
            }
            case 'all':
                return { start: null, end: null, label: 'All time' };
            default:
                return { start: null, end: null, label: 'All time' };
        }
    };

    const handleSelect = (type: string) => {
        const range = getDateRange(type);
        setSelectedLabel(range.label);
        onRangeChange(range);
        setIsOpen(false);
    };

    return (
        <div className={styles.wrapper} ref={dropdownRef}>
            <button
                className={styles.trigger}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{selectedLabel}</span>
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className={isOpen ? styles.rotated : ''}
                >
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {isOpen && (
                <div className={styles.dropdown}>
                    <button onClick={() => handleSelect('week')}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M8 2v4M16 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        Last week
                    </button>
                    <button onClick={() => handleSelect('month')}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M8 2v4M16 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        This month
                    </button>
                    <button onClick={() => handleSelect('year')}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M8 2v4M16 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        This year
                    </button>
                    <button onClick={() => handleSelect('all')}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        All time
                    </button>
                </div>
            )}
        </div>
    );
}
