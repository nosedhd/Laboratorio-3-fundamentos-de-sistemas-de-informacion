import React, { useState, useMemo } from 'react';
import FilterBar from './FilterBar';
import KpiCards from './KpiCards';
import RevenueChart from './RevenueChart';
import SalesLineChart from './SalesLineChart';
import RecentDealsTable from './RecentDealsTable';
import { getDealsWithDetails } from '../data/mockData';

const Dashboard = () => {
  const allDeals = useMemo(() => getDealsWithDetails(), []);
  
  const [selectedUser, setSelectedUser] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('all');

  const filteredDeals = useMemo(() => {
    return allDeals.filter(deal => {
      // Filter by User
      if (selectedUser !== 'all' && deal.owner_id !== selectedUser) {
        return false;
      }
      
      // Filter by Month (using expected_close_date)
      if (selectedMonth !== 'all') {
        const dealMonth = new Date(deal.expected_close_date).getMonth() + 1;
        const targetMonth = parseInt(selectedMonth, 10);
        if (dealMonth !== targetMonth) {
          return false;
        }
      }
      
      return true;
    });
  }, [allDeals, selectedUser, selectedMonth]);

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">CRM Dashboard</h1>
        <p className="text-gray-500 mt-2">Overview of your sales team's performance</p>
      </header>

      <FilterBar 
        selectedUser={selectedUser} 
        setSelectedUser={setSelectedUser}
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
      />

      <KpiCards deals={filteredDeals} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <RevenueChart deals={filteredDeals} />
        <SalesLineChart deals={filteredDeals} />
      </div>

      <RecentDealsTable deals={filteredDeals} />
    </div>
  );
};

export default Dashboard;
