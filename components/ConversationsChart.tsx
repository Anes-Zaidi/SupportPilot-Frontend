"use client";

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

// Generate empty data for conversations over time
const generateConversationData = () => {
  const data = [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 90); // Last 3 months

  for (let i = 0; i < 90; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    // All values set to 0 - no data currently
    data.push({
      date: date.toISOString().split('T')[0],
      displayDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      mobile: 0,
      desktop: 0,
      total: 0
    });
  }
  
  return data;
};

interface ConversationsChartProps {
  className?: string;
}

export default function ConversationsChart({ className = "" }: ConversationsChartProps) {
  const data = generateConversationData();
  const [selectedPeriod, setSelectedPeriod] = React.useState('3months');

  const periods = [
    { key: '7days', label: 'Last 7 days' },
    { key: '30days', label: 'Last 30 days' },
    { key: '3months', label: 'Last 3 months' }
  ];

  // Filter data based on selected period
  const getFilteredData = () => {
    switch (selectedPeriod) {
      case '7days':
        return data.slice(-7);
      case '30days':
        return data.slice(-30);
      case '3months':
      default:
        return data;
    }
  };

  const filteredData = getFilteredData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-sm" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-300">{entry.name}:</span>
              <span className="text-white font-medium">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`bg-slate-800 border border-slate-700 rounded-2xl p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">Total Conversations</h3>
          <p className="text-slate-400 text-sm">No data currently available</p>
        </div>
        
        {/* Period Selector */}
        <div className="flex gap-1 bg-slate-700 rounded-lg p-1">
          {periods.map((period) => (
            <button
              key={period.key}
              onClick={() => setSelectedPeriod(period.key)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-200 ${
                selectedPeriod === period.key
                  ? 'bg-slate-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-600'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={filteredData}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="mobileGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="desktopGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1E40AF" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#1E40AF" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="displayDate" 
              stroke="#9CA3AF"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ color: '#E5E7EB' }}
              iconType="rect"
            />
            <Area
              type="monotone"
              dataKey="mobile"
              stackId="1"
              stroke="#3B82F6"
              fill="url(#mobileGradient)"
              name="Mobile"
            />
            <Area
              type="monotone"
              dataKey="desktop"
              stackId="1"
              stroke="#1E40AF"
              fill="url(#desktopGradient)"
              name="Desktop"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
