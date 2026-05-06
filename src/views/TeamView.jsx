import React, { useMemo } from 'react';
import { users, deals } from '../data/mockData';
import { Target, Trophy, DollarSign } from 'lucide-react';

const TeamView = () => {
  const teamStats = useMemo(() => {
    return users.map(user => {
      const userDeals = deals.filter(d => d.owner_id === user.id && d.status === 'won');
      const generatedRevenue = userDeals.reduce((sum, deal) => sum + deal.amount, 0);
      const wonDealsCount = userDeals.length;
      
      const quotaCompliance = user.quota_amount > 0 
        ? Math.min((generatedRevenue / user.quota_amount) * 100, 100) 
        : 0;

      return {
        ...user,
        generatedRevenue,
        wonDealsCount,
        quotaCompliance
      };
    });
  }, []);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Sales Team</h1>
        <p className="text-gray-500 mt-2">Monitor individual performance and quota achievements</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamStats.map(member => (
          <div key={member.id} className="bg-white rounded-[1.25rem] p-6 soft-shadow border border-gray-100 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              {member.avatar_url ? (
                <img src={member.avatar_url} alt={member.full_name} className="w-16 h-16 rounded-full object-cover border-2 border-gray-100" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-orange-100 text-[#FF6B47] flex items-center justify-center text-xl font-bold border-2 border-orange-200">
                  {member.full_name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
              )}
              <div>
                <h3 className="text-lg font-bold text-gray-800">{member.full_name}</h3>
                <p className="text-sm font-medium text-[#3B82F6]">{member.role || 'Sales Representative'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Trophy size={16} />
                  <span className="text-xs font-medium uppercase tracking-wider">Won Deals</span>
                </div>
                <p className="text-xl font-bold text-gray-800">{member.wonDealsCount}</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-[#FF6B47] mb-1">
                  <DollarSign size={16} />
                  <span className="text-xs font-medium uppercase tracking-wider">Revenue</span>
                </div>
                <p className="text-xl font-bold text-[#FF6B47]">{formatCurrency(member.generatedRevenue)}</p>
              </div>
            </div>

            <div className="mt-auto">
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Target size={18} />
                  <span className="text-sm font-semibold">Quota Progress</span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-800">{member.quotaCompliance.toFixed(1)}%</span>
                  <p className="text-xs text-gray-500">of {formatCurrency(member.quota_amount)}</p>
                </div>
              </div>
              <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${
                    member.quotaCompliance >= 100 ? 'bg-[#22C55E]' : 
                    member.quotaCompliance >= 75 ? 'bg-[#3B82F6]' : 'bg-[#FF6B47]'
                  }`}
                  style={{ width: `${member.quotaCompliance}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamView;
