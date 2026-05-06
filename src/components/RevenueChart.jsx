import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { stages } from '../data/mockData';

const RevenueChart = ({ deals }) => {
  const data = useMemo(() => {
    // Initialize stage revenue map
    const stageRevenue = stages.reduce((acc, stage) => {
      acc[stage.id] = { name: stage.name, value: 0, order: stage.display_order };
      return acc;
    }, {});

    // Sum amount per stage for all deals (or maybe just open/won? The prompt says "Ingresos por Etapa del Pipeline". Let's sum all amounts to show potential revenue)
    deals.forEach(deal => {
      if (stageRevenue[deal.stage_id]) {
        stageRevenue[deal.stage_id].value += deal.amount;
      }
    });

    return Object.values(stageRevenue).sort((a, b) => a.order - b.order);
  }, [deals]);

  const formatCurrency = (value) => {
    if (value === 0) return '$0';
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
    return `$${value}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-xl soft-shadow border border-gray-100">
          <p className="font-semibold text-[#1F2937] mb-1">{label}</p>
          <p className="text-[#FF6B47] font-bold">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-[1.25rem] p-6 soft-shadow border border-gray-100 flex flex-col h-[400px]">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Revenue by Stage</h3>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 12, fontWeight: 500 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 12, fontWeight: 500 }}
              tickFormatter={formatCurrency}
            />
            <Tooltip cursor={{ fill: '#F8FAFC' }} content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={60}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#22C55E' : '#3B82F6'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
