'use client';

// We will create these dashboard components in the next step
import AdminDashboard from './AdminDashboard';
import ChefDashboard from './ChefDashboard';
import WaiterDashboard from './WaiterDashboard';
import CashierDashboard from './CashierDashboard';
import ManagerDashboard from './ManagerDashboard';
import DefaultDashboard from './DefaultDashboard';

const DashboardSwitcher = ({ userRole, initialOrders }) => {
  switch (userRole) {
    case 'admin':
      return <AdminDashboard initialOrders={initialOrders} />;
    case 'manager':
      return <ManagerDashboard initialOrders={initialOrders} />;
    case 'chef':
      return <ChefDashboard initialOrders={initialOrders} />;
    case 'waiter':
      return <WaiterDashboard initialOrders={initialOrders} />;
    case 'cashier':
      return <CashierDashboard initialOrders={initialOrders} />;
    default:
      return <DefaultDashboard />;
  }
};

export default DashboardSwitcher;