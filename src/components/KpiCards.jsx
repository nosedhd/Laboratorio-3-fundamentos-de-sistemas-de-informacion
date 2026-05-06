import React, { useMemo } from 'react';
import { DollarSign, Briefcase, TrendingUp, Activity } from 'lucide-react';

const KpiCards = ({ deals }) => {
  const kpis = useMemo(() => {
    let totalRevenue = 0;
    let activeDeals = 0;
    let wonDealsCount = 0;
    let closedDealsCount = 0;

    deals.forEach(deal => {
      if (deal.status === 'won') {
        totalRevenue += deal.amount;
        wonDealsCount++;
        closedDealsCount++;
      } else if (deal.status === 'open') {
        activeDeals++;
      } else if (deal.status === 'lost') {
        closedDealsCount++;
      }
    });

    const winRate = closedDealsCount > 0 ? (wonDealsCount / closedDealsCount) * 100 : 0;
    const avgDealSize = wonDealsCount > 0 ? totalRevenue / wonDealsCount : 0;

    return {
      totalRevenue,
      activeDeals,
      winRate,
      avgDealSize
    };
  }, [deals]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  const cards = [
    {
      title: 'Total Revenue',
      value: formatCurrency(kpis.totalRevenue),
      icon: <DollarSign size={24} className="text-[#FF6B47]" />,
      bgColor: 'bg-orange-50',
      textColor: 'text-[#FF6B47]'
    },
    {
      title: 'Active Deals',
      value: kpis.activeDeals.toString(),
      icon: <Activity size={24} className="text-[#3B82F6]" />,
      bgColor: 'bg-blue-50',
      textColor: 'text-[#3B82F6]'
    },
    {
      title: 'Win Rate',
      value: `${kpis.winRate.toFixed(1)}%`,
      icon: <TrendingUp size={24} className="text-[#22C55E]" />,
      bgColor: 'bg-green-50',
      textColor: 'text-[#22C55E]'
    },
    {
      title: 'Avg Deal Size',
      value: formatCurrency(kpis.avgDealSize),
      icon: <Briefcase size={24} className="text-gray-500" />,
      bgColor: 'bg-gray-50',
      textColor: 'text-gray-800'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <div key={index} className="bg-white rounded-[1.25rem] p-6 soft-shadow flex items-center justify-between border border-gray-100">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
            <h3 className={`text-2xl font-bold ${card.textColor ? card.textColor : 'text-gray-800'}`}>{card.value}</h3>
          </div>
          <div className={`p-4 rounded-2xl ${card.bgColor}`}>
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KpiCards;
