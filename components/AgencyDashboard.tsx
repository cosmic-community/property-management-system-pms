import { cosmic, hasStatus } from '@/lib/cosmic'
import { Property, Lease, Ticket, Transaction } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { Building2, Users, Wrench, DollarSign } from 'lucide-react'
import StatCard from '@/components/StatCard'
import PropertiesList from '@/components/PropertiesList'
import TicketsList from '@/components/TicketsList'

async function getDashboardData() {
  try {
    const [propertiesResponse, leasesResponse, ticketsResponse, transactionsResponse] = await Promise.all([
      cosmic.objects.find({ type: 'properties' }).props(['id', 'title', 'metadata']).depth(1),
      cosmic.objects.find({ type: 'leases' }).props(['id', 'metadata']).depth(1),
      cosmic.objects.find({ type: 'tickets' }).props(['id', 'title', 'metadata']).depth(1),
      cosmic.objects.find({ type: 'transactions' }).props(['id', 'metadata']).depth(1),
    ]);
    
    const properties = propertiesResponse.objects as Property[];
    const leases = leasesResponse.objects as Lease[];
    const tickets = ticketsResponse.objects as Ticket[];
    const transactions = transactionsResponse.objects as Transaction[];
    
    // Calculate stats
    const totalRevenue = transactions
      .filter(t => t.metadata.status.key === 'PAID' && t.metadata.type.key === 'RENT')
      .reduce((sum, t) => sum + t.metadata.amount, 0);
    
    const totalProperties = properties.length;
    const rentedProperties = properties.filter(p => p.metadata.status.key === 'RENTED').length;
    const occupancyRate = totalProperties > 0 ? (rentedProperties / totalProperties) * 100 : 0;
    
    const openTickets = tickets.filter(t => 
      t.metadata.status.key === 'OPEN' || 
      t.metadata.status.key === 'PENDING_OWNER' ||
      t.metadata.status.key === 'ASSIGNED'
    ).length;
    
    return {
      properties,
      tickets,
      stats: {
        totalRevenue,
        occupancyRate,
        openTickets,
        totalProperties,
      },
    };
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return {
        properties: [],
        tickets: [],
        stats: {
          totalRevenue: 0,
          occupancyRate: 0,
          openTickets: 0,
          totalProperties: 0,
        },
      };
    }
    throw error;
  }
}

export default async function AgencyDashboard() {
  const { properties, tickets, stats } = await getDashboardData();
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Tableau de bord Agence</h1>
        <p className="text-slate-600 mt-2">Vue d'ensemble de votre portefeuille immobilier</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Loyers encaissés ce mois"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          color="text-green-600"
          bgColor="bg-green-50"
        />
        
        <StatCard
          title="Taux d'occupation"
          value={`${stats.occupancyRate.toFixed(1)}%`}
          icon={Building2}
          color="text-blue-600"
          bgColor="bg-blue-50"
        />
        
        <StatCard
          title="Tickets ouverts"
          value={stats.openTickets.toString()}
          icon={Wrench}
          color="text-orange-600"
          bgColor="bg-orange-50"
        />
        
        <StatCard
          title="Biens gérés"
          value={stats.totalProperties.toString()}
          icon={Users}
          color="text-purple-600"
          bgColor="bg-purple-50"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Biens récents</h2>
          <PropertiesList properties={properties.slice(0, 5)} />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Tickets à traiter</h2>
          <TicketsList tickets={tickets.slice(0, 5)} />
        </div>
      </div>
    </div>
  );
}