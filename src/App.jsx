import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Appointments from './components/Appointments';
import Patients from './components/Patients';
import WaitingList from './components/WaitingList';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'appointments':
        return <Appointments />;
      case 'patients':
        return <Patients />;
      case 'doctors':
        return <div className="p-6"><h1 className="text-2xl font-bold">إدارة الأطباء</h1><p>قريباً...</p></div>;
      case 'waiting':
        return <WaitingList />;
      case 'reports':
        return <div className="p-6"><h1 className="text-2xl font-bold">التقارير</h1><p>قريباً...</p></div>;
      case 'settings':
        return <div className="p-6"><h1 className="text-2xl font-bold">الإعدادات</h1><p>قريباً...</p></div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50" dir="rtl">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
