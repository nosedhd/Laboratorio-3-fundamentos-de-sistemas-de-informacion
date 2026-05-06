import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import FloatingChat from './components/FloatingChat';
import Layout from './components/Layout';

// Nuevas vistas
import DealsView from './views/DealsView';
import CustomersView from './views/CustomersView';
import TeamView from './views/TeamView';
import KanbanView from './views/KanbanView';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'deals':
        return <DealsView />;
      case 'customers':
        return <CustomersView />;
      case 'team':
        return <TeamView />;
      case 'kanban':
        return <KanbanView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <Layout activeView={activeView} setActiveView={setActiveView}>
        {renderView()}
      </Layout>
      <FloatingChat />
    </>
  );
}

export default App;
