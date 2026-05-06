import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SalesLineChart = ({ deals }) => {
  const data = useMemo(() => {
    const monthlyData = {};

    deals.forEach(deal => {
      // Usamos expected_close_date para agrupar por mes
      const date = new Date(deal.expected_close_date);
      const month = date.toLocaleString('default', { month: 'short' });
      const year = date.getFullYear();
      const key = `${month} ${year}`;
      
      // Ordenamos para el eje X
      const sortKey = `${year}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      if (!monthlyData[key]) {
        monthlyData[key] = { name: key, sales: 0, sortKey };
      }
      
      // Solo sumamos los deals ganados ('won') para ventas reales, o se podría sumar todos para projected.
      // Sumaremos 'won' deals.
      if (deal.status === 'won') {
        monthlyData[key].sales += deal.amount;
      }
    });

    return Object.values(monthlyData).sort((a, b) => a.sortKey.localeCompare(b.sortKey));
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
      <h3 className="text-lg font-bold text-gray-800 mb-6">Sales Evolution</h3>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="sales" 
              stroke="#FF6B47" 
              strokeWidth={3}
              dot={{ fill: '#FF6B47', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesLineChart;
