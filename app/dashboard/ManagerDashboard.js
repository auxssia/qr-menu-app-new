'use client';

import Link from 'next/link';

export default function ManagerDashboard({ initialOrders }) {
  return (
    <div className="dashboard-container">
      <h1>Manager Dashboard</h1>
      <p>This is a placeholder. Real manager tools will be built here.</p>
      <p>Current active orders: {initialOrders.length}</p>
    </div>
  );
};