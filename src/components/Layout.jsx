import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children, activeView, setActiveView }) => {
  return (
    <div className="flex bg-[#FAF9F6] min-h-screen font-sans text-slate-800">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="flex-1 max-h-screen overflow-y-auto">
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
