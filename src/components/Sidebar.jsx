import React from 'react';
import { LayoutDashboard, Briefcase, Users, UserSquare2, Columns } from 'lucide-react';

const Sidebar = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'deals', label: 'Deals', icon: <Briefcase size={20} /> },
    { id: 'customers', label: 'Customers', icon: <Users size={20} /> },
    { id: 'team', label: 'Team', icon: <UserSquare2 size={20} /> },
    { id: 'kanban', label: 'Kanban', icon: <Columns size={20} /> },
  ];

  return (
    <div className="w-64 bg-white min-h-screen border-r border-gray-100 flex flex-col soft-shadow z-10">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#FF6B47] flex items-center justify-center text-white font-bold">C</div>
          CRM UI
        </h2>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map(item => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-sm
                ${isActive 
                  ? 'bg-orange-50 text-[#FF6B47]' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
            >
              <div className={`${isActive ? 'text-[#FF6B47]' : 'text-gray-400'}`}>
                {item.icon}
              </div>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-[#3B82F6] flex items-center justify-center font-bold">
            JD
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-gray-800">John Doe</p>
            <p className="text-xs text-gray-500">Sales Exec</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
