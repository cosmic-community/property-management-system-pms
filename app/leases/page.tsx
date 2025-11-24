import { cosmic, hasStatus } from '@/lib/cosmic'
import { Lease, User } from '@/types'
import DashboardLayout from '@/components/DashboardLayout'
import LeasesList from '@/components/LeasesList'

async function getLeases(): Promise<Lease[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'leases' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Lease[];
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

export default async function LeasesPage() {
  const [leases, admin] = await Promise.all([
    getLeases(),
    getAgencyAdmin(),
  ]);
  
  return (
    <DashboardLayout currentUser={admin}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Baux</h1>
          <p className="text-slate-600 mt-2">Gérez les contrats de location</p>
        </div>
        
        <LeasesList leases={leases} />
      </div>
    </DashboardLayout>
  );
}