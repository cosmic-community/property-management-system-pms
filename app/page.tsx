import { cosmic } from '@/lib/cosmic'
import { User } from '@/types'
import DashboardLayout from '@/components/DashboardLayout'
import AgencyDashboard from '@/components/AgencyDashboard'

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
    console.error('Error fetching agency admin:', error);
    return null;
  }
}

export default async function HomePage() {
  const admin = await getAgencyAdmin();
  
  return (
    <DashboardLayout currentUser={admin}>
      <AgencyDashboard />
    </DashboardLayout>
  );
}