import { createServer } from '../lib/supabase/server';
import { redirect } from 'next/navigation';
import DashboardSwitcher from './DashboardSwitcher';

export const runtime = 'nodejs';
export const revalidate = 0;

export default async function DashboardPage() {
  const supabase = createServer();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  let userRole = null;
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('uuid', user.id)
    .single();
  
  if (profile) {
    userRole = profile.role;
  } else {
    console.error(`No profile found for user ID: ${user.id}`);
    redirect('/login');
  }

  const { data: initialOrders } = await supabase
    .from('orders')
    .select(`*, tables(*), order_items(quantity, menu_items(*))`)
    .neq('payment_status', 'paid')
    .order('created_at', { ascending: true });

  return (
    <div className="app-container">
      <DashboardSwitcher userRole={userRole} initialOrders={initialOrders || []} />
    </div>
  );
}