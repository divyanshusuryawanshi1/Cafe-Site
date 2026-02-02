'use client';

import { motion } from 'framer-motion';
import styles from './MetricCard.module.css';

interface MetricCardProps {
    title: string;
    value: string;
    trend?: string;
    positive?: boolean;
}

export default function MetricCard({ title, value, trend, positive }: MetricCardProps) {
    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h4 className={styles.title}>{title}</h4>
            <p className={styles.value}>{value}</p>
            {trend && (
                <span className={`${styles.trend} ${positive ? styles.positive : styles.negative}`}>
                    {trend}
                </span>
            )}
        </motion.div>
    );
}
