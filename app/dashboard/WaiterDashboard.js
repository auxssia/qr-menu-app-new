'use client';

import { useEffect, useState } from 'react';
import { createClient } from '../lib/supabase/client';

export default function WaiterDashboard({ initialOrders }) {
  const [orders, setOrders] = useState(initialOrders);
  const supabase = createClient();

  const readyForPickup = orders.filter(order => order.status === 'ready');

  const handleMarkAsServed = async (orderId) => {
    await supabase.from('orders').update({ status: 'served' }).eq('id', orderId);
  };

  useEffect(() => {
    const channel = supabase
      .channel('realtime waiter dashboard')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, 
        () => {
           const refreshOrders = async () => {
             const { data: refreshedOrders } = await supabase
               .from('orders')
               .select(`*, tables(table_number), order_items(quantity, menu_items(name))`)
               .neq('payment_status', 'paid');
             setOrders(refreshedOrders || []);
           };
          refreshOrders();
        }
      )
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, [supabase]);

  return (
    <div>
      <h1 className="dashboard-title">Ready for Pickup</h1>
      <div className="waiter-dashboard">
        {readyForPickup.length === 0 ? (
          <p>No orders are ready for pickup.</p>
        ) : (
          <div className="pickup-list">
            {readyForPickup.map(order => (
              <div key={order.id} className="pickup-card">
                <h3>Table #{order.tables.table_number}</h3>
                <ul>
                  {order.order_items.map((item, index) => (
                    <li key={index}>{item.quantity} x {item.menu_items.name}</li>
                  ))}
                </ul>
                <button className="serve-btn" onClick={() => handleMarkAsServed(order.id)}>
                  Mark as Served
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}