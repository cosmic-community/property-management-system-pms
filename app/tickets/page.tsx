import { cosmic, hasStatus } from '@/lib/cosmic'
import { Ticket, User } from '@/types'
import DashboardLayout from '@/components/DashboardLayout'
import TicketsKanban from '@/components/TicketsKanban'

async function getTickets(): Promise<Ticket[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'tickets' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Ticket[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw error;
  }
}

async function getAgencyAdmin(): Promise<User | null> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'users',
        'metadata.role.key': 'AGENCY_ADMIN'
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(0);
    
    const admin = response.objects[0] as User;
    return admin || null;
  } catch (error) {
    return null;
  }
}

export default async function TicketsPage() {
  const [tickets, admin] = await Promise.all([
    getTickets(),
    getAgencyAdmin(),
  ]);
  
  return (
    <DashboardLayout currentUser={admin}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Tickets de maintenance</h1>
          <p className="text-slate-600 mt-2">Gérez les demandes de maintenance</p>
        </div>
        
        <TicketsKanban tickets={tickets} />
      </div>
    </DashboardLayout>
  );
}