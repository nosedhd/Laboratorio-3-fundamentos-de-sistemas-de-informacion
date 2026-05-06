import React from 'react';

const RecentDealsTable = ({ deals }) => {
  // Sort by expected_close_date descending to get the most recent, and take top 5
  const recentDeals = [...deals]
    .sort((a, b) => new Date(b.expected_close_date) - new Date(a.expected_close_date))
    .slice(0, 5);

  const getStatusColor = (status) => {
    switch (status) {
      case 'won': return 'bg-green-100 text-green-700';
      case 'lost': return 'bg-red-100 text-red-700';
      case 'open': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="bg-white rounded-[1.25rem] p-6 soft-shadow border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Top 5 Recent Deals</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="pb-3 text-sm font-medium text-gray-500">Deal Name</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Sales Rep</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Amount</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentDeals.map((deal, index) => (
              <tr key={deal.id} className={index !== recentDeals.length - 1 ? 'border-b border-gray-50' : ''}>
                <td className="py-4">
                  <div className="font-medium text-gray-800">{deal.title}</div>
                  <div className="text-xs text-gray-500">{deal.customer_name}</div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <img src={deal.owner?.avatar_url} alt={deal.owner?.full_name} className="w-6 h-6 rounded-full" />
                    <span className="text-sm text-gray-600">{deal.owner?.full_name}</span>
                  </div>
                </td>
                <td className="py-4 font-semibold text-gray-700">
                  {formatCurrency(deal.amount)}
                </td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(deal.status)}`}>
                    {deal.status}
                  </span>
                </td>
              </tr>
            ))}
            {recentDeals.length === 0 && (
              <tr>
                <td colSpan="4" className="py-8 text-center text-gray-500">
                  No deals found matching the criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentDealsTable;
