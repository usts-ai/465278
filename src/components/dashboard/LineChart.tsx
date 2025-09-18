import React from 'react';
import { motion } from 'framer-motion';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TimeSeriesData } from '../../data/securityData';
import Card from '../ui/Card';

interface LineChartProps {
  title: string;
  subtitle?: string;
  data: TimeSeriesData;
  delay?: number;
}

const LineChart: React.FC<LineChartProps> = ({ title, subtitle, data, delay = 0 }) => {
  const chartData = data.data.map(item => ({
    name: item.time,
    value: item.value
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-navy-800 p-3 border border-navy-700 shadow-xl rounded-lg">
          <p className="text-gray-300 text-xs">{label}</p>
          <p className="text-white font-semibold">
            {data.name}: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card delay={delay}>
      <div className="p-5">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          {subtitle && <p className="text-gray-400 text-sm mt-1">{subtitle}</p>}
        </div>
        
        <motion.div 
          className="w-full h-64"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.3, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <RechartsLineChart
              data={chartData}
              margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopColor="#7c3aed" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopColor="#7c3aed" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis 
                dataKey="name"
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#374151', opacity: 0.3 }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#374151', opacity: 0.3 }}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="value" 
                name={data.name}
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ 
                  r: 4, 
                  fill: "#3b82f6", 
                  strokeWidth: 2, 
                  stroke: "#1e293b" 
                }}
                activeDot={{ 
                  r: 6, 
                  fill: "#3b82f6", 
                  stroke: "#fff", 
                  strokeWidth: 2 
                }}
              />
            </RechartsLineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </Card>
  );
};

export default LineChart;
