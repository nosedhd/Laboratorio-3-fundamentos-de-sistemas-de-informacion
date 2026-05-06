import React, { useState, useMemo } from 'react';
import { getDealsWithDetails } from '../data/mockData';
import { Filter } from 'lucide-react';

const DealsView = () => {
  const allDeals = useMemo(() => getDealsWithDetails(), []);
  
  const [statusFilter, setStatusFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');

  // Obtener etapas unicas para el filtro
  const uniqueStages = useMemo(() => {
    const stages = new Map();
    allDeals.forEach(deal => {
      if (deal.stage && !stages.has(deal.stage.id)) {
        stages.set(deal.stage.id, deal.stage.name);
      }
    });
    return Array.from(stages, ([id, name]) => ({ id, name }));
  }, [allDeals]);

  const filteredDeals = useMemo(() => {
    return allDeals.filter(deal => {
      if (statusFilter !== 'all' && deal.status !== statusFilter) return false;
      if (stageFilter !== 'all' && deal.stage_id !== stageFilter) return false;
      return true;
    });
  }, [allDeals, statusFilter, stageFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'won': return 'bg-green-100 text-green-700 border-green-200';
      case 'lost': return 'bg-red-100 text-red-700 border-red-200';
      case 'open': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Deals Management</h1>
        <p className="text-gray-500 mt-2">Manage and track all your sales opportunities</p>
      </header>

      {/* Filtros */}
      <div className="bg-white rounded-[1.25rem] p-4 soft-shadow flex flex-col sm:flex-row gap-4 mb-8 border border-gray-100 items-center">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-400" />
          <span className="text-sm font-medium text-gray-600">Filters:</span>
        </div>
        
        <select 
          className="bg-gray-50 border border-gray-200 text-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3B82F6]"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="won">Won</option>
          <option value="lost">Lost</option>
        </select>

        <select 
          className="bg-gray-50 border border-gray-200 text-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3B82F6]"
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
        >
          <option value="all">All Stages</option>
          {uniqueStages.map(stage => (
            <option key={stage.id} value={stage.id}>{stage.name}</option>
          ))}
        </select>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-[1.25rem] p-6 soft-shadow border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-4 text-sm font-semibold text-gray-500">Deal Title</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Customer</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Sales Rep</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Stage</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Amount</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Status</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Close Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeals.map((deal, index) => (
                <tr key={deal.id} className={`hover:bg-gray-50 transition-colors ${index !== filteredDeals.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <td className="py-4 font-medium text-gray-800">{deal.title}</td>
                  <td className="py-4 text-gray-600">{deal.customer?.company_name}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <img src={deal.owner?.avatar_url} alt="avatar" className="w-6 h-6 rounded-full" />
                      <span className="text-sm text-gray-600">{deal.owner?.full_name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-600">{deal.stage?.name}</td>
                  <td className="py-4 font-semibold text-gray-800">{formatCurrency(deal.amount)}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full border text-xs font-medium capitalize ${getStatusColor(deal.status)}`}>
                      {deal.status}
                    </span>
                  </td>
                  <td className="py-4 text-gray-500 text-sm">{formatDate(deal.expected_close_date)}</td>
                </tr>
              ))}
              {filteredDeals.length === 0 && (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-gray-500">
                    No deals found matching the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DealsView;
