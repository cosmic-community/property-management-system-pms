import { cosmic, hasStatus } from '@/lib/cosmic'
import { User } from '@/types'
import DashboardLayout from '@/components/DashboardLayout'
import UsersList from '@/components/UsersList'

async function getUsers(): Promise<User[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'users' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(0);
    
    return response.objects as User[];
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

export default async function UsersPage() {
  const [users, admin] = await Promise.all([
    getUsers(),
    getAgencyAdmin(),
  ]);
  
  return (
    <DashboardLayout currentUser={admin}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Utilisateurs</h1>
          <p className="text-slate-600 mt-2">Gérez les utilisateurs de la plateforme</p>
        </div>
        
        <UsersList users={users} />
      </div>
    </DashboardLayout>
  );
}