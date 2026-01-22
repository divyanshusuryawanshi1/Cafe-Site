'use client';

interface OrdersLineChartProps {
    orders: any[];
}

export default function OrdersLineChart({ orders }: OrdersLineChartProps) {
    // Get last 7 days data
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        return date;
    });

    const data = last7Days.map(date => {
        const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);

        const dayOrders = orders.filter(order => {
            const orderDate = new Date(order.created_at);
            return orderDate >= dayStart && orderDate < dayEnd;
        });

        return {
            date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            count: dayOrders.length
        };
    });

    const maxCount = Math.max(...data.map(d => d.count), 1);
    const padding = { top: 40, right: 40, bottom: 50, left: 40 };
    const chartWidth = 600 - padding.left - padding.right;
    const chartHeight = 300 - padding.top - padding.bottom;

    // Generate points for line
    const points = data.map((item, index) => {
        const x = padding.left + (index / (data.length - 1)) * chartWidth;
        const y = padding.top + chartHeight - (item.count / maxCount) * chartHeight;
        return { x, y, ...item };
    });

    // Create path for line
    const linePath = points.map((point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ');

    // Create path for area fill
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${padding.top + chartHeight} L ${points[0].x} ${padding.top + chartHeight} Z`;

    return (
        <div style={{ width: '100%', height: '300px', position: 'relative' }}>
            <svg width="100%" height="100%" viewBox="0 0 600 300">
                {/* Grid lines */}
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#667eea" />
                        <stop offset="100%" stopColor="#764ba2" />
                    </linearGradient>
                    <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#667eea" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#764ba2" stopOpacity="0.05" />
                    </linearGradient>
                </defs>

                {/* Horizontal grid lines */}
                {[0, 25, 50, 75, 100].map((percent, i) => {
                    const y = padding.top + (chartHeight * percent) / 100;
                    return (
                        <g key={i}>
                            <line
                                x1={padding.left}
                                y1={y}
                                x2={600 - padding.right}
                                y2={y}
                                stroke="rgba(255,255,255,0.05)"
                                strokeWidth="1"
                            />
                            <text
                                x={padding.left - 10}
                                y={y + 4}
                                textAnchor="end"
                                fill="#8b92a7"
                                fontSize="10"
                            >
                                {Math.round(maxCount * (1 - percent / 100))}
                            </text>
                        </g>
                    );
                })}

                {/* Area fill */}
                <path
                    d={areaPath}
                    fill="url(#areaGradient)"
                />

                {/* Line */}
                <path
                    d={linePath}
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Data points and labels */}
                {points.map((point, index) => (
                    <g key={index}>
                        {/* Point circle */}
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r="5"
                            fill="#667eea"
                            stroke="#ffffff"
                            strokeWidth="2"
                        />

                        {/* X-axis label (date) */}
                        <text
                            x={point.x}
                            y={padding.top + chartHeight + 20}
                            textAnchor="middle"
                            fill="#8b92a7"
                            fontSize="12"
                        >
                            {point.date}
                        </text>

                        {/* Value label */}
                        <text
                            x={point.x}
                            y={point.y - 12}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="12"
                            fontWeight="600"
                        >
                            {point.count}
                        </text>
                    </g>
                ))}

                {/* Y-axis label */}
                <text
                    x={padding.left}
                    y={padding.top - 20}
                    fill="#8b92a7"
                    fontSize="12"
                    fontWeight="500"
                >
                    Orders
                </text>
            </svg>
        </div>
    );
}
