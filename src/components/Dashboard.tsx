import React, { useState } from 'react';
import Inventory from './Inventory';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState('inventory');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        isOpen={sidebarOpen}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={onLogout}
      />
      
      <div className="flex-1">
        <DashboardHeader
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          onLogout={onLogout}
        />
        
        <main className="p-6">
          {activeSection === 'inventory' && <Inventory />}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;