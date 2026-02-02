'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './AboutSection.module.css';

export default function AboutSection() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.badge}>Our Story</span>
                    <h2 className={styles.title}>About Café Delight</h2>
                    <p className={styles.subtitle}>
                        Where passion meets perfection in every cup
                    </p>
                </motion.div>

                <div className={styles.content}>
                    <motion.div
                        className={styles.storyCard}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className={styles.imageSection}>
                            <div className={styles.restaurantImage}>
                                <Image
                                    src="/about/restaurant-interior.jpg"
                                    alt="Café Delight Interior"
                                    fill
                                    sizes="500px"
                                    className={styles.image}
                                />
                            </div>
                        </div>
                        <div className={styles.textSection}>
                            <h3>Our Journey</h3>
                            <p>
                                Welcome to Café Delight, where every cup tells a story. Our journey began with a
                                simple passion: to create a space where coffee lovers can indulge in exceptional
                                brews while enjoying a warm, inviting atmosphere.
                            </p>
                            <p>
                                From our carefully selected beans to our expert baristas, every detail is crafted
                                with care. We believe that great coffee is more than just a beverage—it&apos;s an
                                experience that brings people together.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.featuresGrid}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className={styles.featureCard}>
                            <div className={styles.featureImage}>
                                <Image
                                    src="/about/dal-makhani.jpg"
                                    alt="Dal Makhani"
                                    fill
                                    sizes="300px"
                                    className={styles.cardImage}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3>Authentic Indian Cuisine</h3>
                                <p>Rich, flavorful dishes prepared with traditional recipes and premium ingredients</p>
                            </div>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.featureImage}>
                                <Image
                                    src="/about/samosas.jpg"
                                    alt="Fresh Samosas"
                                    fill
                                    sizes="300px"
                                    className={styles.cardImage}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3>Fresh Snacks Daily</h3>
                                <p>Crispy samosas and savory treats made fresh throughout the day</p>
                            </div>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.featureImage}>
                                <Image
                                    src="/about/pav-bhaji.jpg"
                                    alt="Pav Bhaji"
                                    fill
                                    sizes="300px"
                                    className={styles.cardImage}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3>Street Food Favorites</h3>
                                <p>Classic pav bhaji and street food delights that taste like home</p>
                            </div>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.featureImage}>
                                <Image
                                    src="/about/chai.jpg"
                                    alt="Masala Chai"
                                    fill
                                    sizes="300px"
                                    className={styles.cardImage}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3>Perfect Chai</h3>
                                <p>Expertly brewed masala chai with the perfect blend of spices and warmth</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
