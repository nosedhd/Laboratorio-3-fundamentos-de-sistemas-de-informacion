import React from 'react';
import { users } from '../data/mockData';
import { Calendar, User } from 'lucide-react';

const FilterBar = ({ selectedUser, setSelectedUser, selectedMonth, setSelectedMonth }) => {
  return (
    <div className="bg-white rounded-[1.25rem] p-4 soft-shadow flex flex-col sm:flex-row items-center gap-4 mb-8 border border-gray-100">
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="p-2 bg-gray-50 rounded-xl">
          <User size={20} className="text-gray-500" />
        </div>
        <select 
          className="bg-transparent border-none text-gray-700 font-medium focus:ring-0 cursor-pointer outline-none w-full sm:w-48"
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="all">All Sales Reps</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>{user.full_name}</option>
          ))}
        </select>
      </div>

      <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="p-2 bg-gray-50 rounded-xl">
          <Calendar size={20} className="text-gray-500" />
        </div>
        <select 
          className="bg-transparent border-none text-gray-700 font-medium focus:ring-0 cursor-pointer outline-none w-full sm:w-48"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="all">All Time</option>
          <option value="01">January 2026</option>
          <option value="02">February 2026</option>
          <option value="03">March 2026</option>
          <option value="04">April 2026</option>
          <option value="05">May 2026</option>
          <option value="06">June 2026</option>
          <option value="07">July 2026</option>
          <option value="08">August 2026</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
