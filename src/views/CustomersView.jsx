import React, { useState, useMemo } from 'react';
import { customers, deals } from '../data/mockData';
import { Search } from 'lucide-react';

const CustomersView = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const customersWithStats = useMemo(() => {
    return customers.map(customer => {
      const customerDeals = deals.filter(d => d.customer_id === customer.id);
      return {
        ...customer,
        totalDeals: customerDeals.length
      };
    });
  }, []);

  const filteredCustomers = useMemo(() => {
    if (!searchTerm.trim()) return customersWithStats;
    const lowerTerm = searchTerm.toLowerCase();
    return customersWithStats.filter(c => 
      c.company_name.toLowerCase().includes(lowerTerm)
    );
  }, [customersWithStats, searchTerm]);

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
        <p className="text-gray-500 mt-2">View and manage your client portfolio</p>
      </header>

      {/* Buscador */}
      <div className="bg-white rounded-[1.25rem] p-4 soft-shadow flex items-center gap-3 mb-8 border border-gray-100 max-w-md">
        <Search size={20} className="text-gray-400" />
        <input 
          type="text" 
          placeholder="Search by company name..." 
          className="bg-transparent border-none focus:ring-0 outline-none w-full text-gray-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-[1.25rem] p-6 soft-shadow border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-4 text-sm font-semibold text-gray-500">Company</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Industry</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Contact Person</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Email</th>
                <th className="pb-4 text-sm font-semibold text-gray-500">Phone</th>
                <th className="pb-4 text-sm font-semibold text-gray-500 text-center">Total Deals</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer, index) => (
                <tr key={customer.id} className={`hover:bg-gray-50 transition-colors ${index !== filteredCustomers.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <td className="py-4 font-bold text-gray-800">{customer.company_name}</td>
                  <td className="py-4 text-gray-600">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                      {customer.industry}
                    </span>
                  </td>
                  <td className="py-4 text-gray-700">{customer.contact_person}</td>
                  <td className="py-4 text-[#3B82F6]">{customer.email}</td>
                  <td className="py-4 text-gray-600">{customer.phone}</td>
                  <td className="py-4 text-center">
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-[#3B82F6] font-bold text-sm">
                      {customer.totalDeals}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-gray-500">
                    No customers found matching "{searchTerm}".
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

export default CustomersView;
