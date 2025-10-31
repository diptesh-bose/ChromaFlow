'use client';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const chartData = [
    { time: 0, intensity: 100 },
    { time: 5.4, intensity: 8500 },
    { time: 6.1, intensity: 6200 },
    { time: 7.8, intensity: 1200 },
    { time: 8.5, intensity: 7100 },
    { time: 9.2, intensity: 1800 },
    { time: 15, intensity: 150 },
];


export function ChromatogramChart() {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" label={{ value: 'Retention Time (min)', position: 'insideBottom', offset: -5 }} />
                <YAxis label={{ value: 'Intensity', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Line type="monotone" dataKey="intensity" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    )
}
