import { cosmic, hasStatus } from '@/lib/cosmic'
import { Property, User } from '@/types'
import DashboardLayout from '@/components/DashboardLayout'
import PropertiesGrid from '@/components/PropertiesGrid'

async function getProperties(): Promise<Property[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'properties' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Property[];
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

export default async function PropertiesPage() {
  const [properties, admin] = await Promise.all([
    getProperties(),
    getAgencyAdmin(),
  ]);
  
  return (
    <DashboardLayout currentUser={admin}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Biens</h1>
            <p className="text-slate-600 mt-2">Gérez votre portefeuille immobilier</p>
          </div>
        </div>
        
        <PropertiesGrid properties={properties} />
      </div>
    </DashboardLayout>
  );
}