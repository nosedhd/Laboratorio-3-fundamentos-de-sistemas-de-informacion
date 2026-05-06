import React, { useMemo } from 'react';
import { getDealsWithDetails, stages } from '../data/mockData';

const KanbanView = () => {
  const allDeals = useMemo(() => getDealsWithDetails(), []);

  const kanbanColumns = useMemo(() => {
    // Definimos las columnas base usando las etapas, más Won y Lost
    const columns = stages.map(stage => ({
      id: stage.id,
      title: stage.name,
      type: 'stage',
      deals: [],
      totalAmount: 0
    }));

    columns.push(
      { id: 'won', title: 'Won', type: 'status', deals: [], totalAmount: 0 },
      { id: 'lost', title: 'Lost', type: 'status', deals: [], totalAmount: 0 }
    );

    // Distribuir los deals
    allDeals.forEach(deal => {
      let colId;
      if (deal.status === 'won') {
        colId = 'won';
      } else if (deal.status === 'lost') {
        colId = 'lost';
      } else {
        colId = deal.stage_id; // open deals go to their stage
      }

      const column = columns.find(c => c.id === colId);
      if (column) {
        column.deals.push(deal);
        column.totalAmount += deal.amount;
      }
    });

    return columns;
  }, [allDeals]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  const getColumnColor = (id) => {
    if (id === 'won') return 'border-t-[#22C55E] bg-green-50/30';
    if (id === 'lost') return 'border-t-red-500 bg-red-50/30';
    return 'border-t-[#3B82F6] bg-blue-50/30';
  };

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col">
      <header className="mb-6 flex-shrink-0">
        <h1 className="text-3xl font-bold text-gray-900">Pipeline Kanban</h1>
        <p className="text-gray-500 mt-2">Visualize your deals across all stages</p>
      </header>

      <div className="flex gap-6 overflow-x-auto pb-4 flex-1 items-start min-h-0">
        {kanbanColumns.map(column => (
          <div 
            key={column.id} 
            className={`w-80 flex-shrink-0 flex flex-col bg-gray-50/50 rounded-2xl border border-gray-200 border-t-4 ${getColumnColor(column.id)} h-full max-h-full`}
          >
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white/50 rounded-t-xl">
              <div>
                <h3 className="font-bold text-gray-800">{column.title}</h3>
                <p className="text-xs font-semibold text-gray-500 mt-1">{column.deals.length} deals</p>
              </div>
              <div className="text-right">
                <p className={`font-bold ${column.id === 'won' ? 'text-[#22C55E]' : column.id === 'lost' ? 'text-red-500' : 'text-[#3B82F6]'}`}>
                  {formatCurrency(column.totalAmount)}
                </p>
              </div>
            </div>

            <div className="p-3 flex-1 overflow-y-auto space-y-3">
              {column.deals.map(deal => (
                <div key={deal.id} className="bg-white p-4 rounded-xl soft-shadow border border-gray-100 cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all">
                  <h4 className="font-bold text-gray-800 mb-1 leading-tight">{deal.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{deal.customer?.company_name}</p>
                  
                  <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                    <span className="font-semibold text-gray-700">{formatCurrency(deal.amount)}</span>
                    <img 
                      src={deal.owner?.avatar_url} 
                      alt={deal.owner?.full_name} 
                      title={deal.owner?.full_name}
                      className="w-6 h-6 rounded-full object-cover border border-gray-200"
                    />
                  </div>
                </div>
              ))}
              {column.deals.length === 0 && (
                <div className="p-4 text-center border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm">
                  No deals
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanView;
