import React from 'react';
import { motion } from 'framer-motion';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TimeSeriesData } from '../../data/securityData';
import Card from '../ui/Card';

interface BarChartProps {
  title: string;
  subtitle?: string;
  data: TimeSeriesData[];
  colors?: string[];
  delay?: number;
}

const BarChart: React.FC<BarChartProps> = ({ 
  title, 
  subtitle, 
  data, 
  colors = ['#3b82f6', '#8b5cf6'],
  delay = 0
}) => {
  // Transform data for the chart
  const chartData = data[0].data.map((item, index) => {
    const result: any = {
      name: item.time
    };
    
    data.forEach((series, seriesIndex) => {
      const seriesData = series.data[index];
      if (seriesData) {
        result[series.name] = seriesData.value;
      }
    });
    
    return result;
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-navy-800 p-3 border border-navy-700 shadow-xl rounded-lg">
          <p className="text-gray-300 text-xs font-medium mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={`tooltip-${index}`} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };
  
  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex flex-wrap justify-center mt-2 gap-x-4 gap-y-2">
        {payload.map((entry: any, index: number) => (
          <div key={`legend-${index}`} className="flex items-center">
            <div 
              className="w-3 h-3 mr-2 rounded-sm" 
              style={{ backgroundColor: entry.color }}
            ></div>
            <span className="text-xs text-gray-300">{entry.value}</span>
          </div>
        ))}
      </div>
    );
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
            <RechartsBarChart
              data={chartData}
              margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
            >
              <defs>
                {colors.map((color, index) => (
                  <linearGradient key={`gradient-${index}`} id={`barGradient${index}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.8} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.3} />
                  </linearGradient>
                ))}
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
              <Legend content={<CustomLegend />} />
              {data.map((series, index) => (
                <Bar 
                  key={`bar-${index}`}
                  dataKey={series.name}
                  fill={`url(#barGradient${index})`}
                  radius={[4, 4, 0, 0]}
                  animationBegin={delay * 1000 + index * 200}
                  animationDuration={1500}
                />
              ))}
            </RechartsBarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </Card>
  );
};

export default BarChart;
