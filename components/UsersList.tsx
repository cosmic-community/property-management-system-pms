import { User } from '@/types'
import { Users, Mail, Phone, MapPin } from 'lucide-react'

interface UsersListProps {
  users: User[];
}

export default function UsersList({ users }: UsersListProps) {
  if (!users || users.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
        <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucun utilisateur</h3>
        <p className="text-slate-600">Les utilisateurs apparaîtront ici</p>
      </div>
    );
  }
  
  const usersByRole = {
    AGENCY_ADMIN: users.filter(u => u.metadata.role.key === 'AGENCY_ADMIN'),
    OWNER: users.filter(u => u.metadata.role.key === 'OWNER'),
    TENANT: users.filter(u => u.metadata.role.key === 'TENANT'),
  };
  
  return (
    <div className="space-y-6">
      {Object.entries(usersByRole).map(([role, roleUsers]) => {
        if (roleUsers.length === 0) return null;
        
        const roleLabels = {
          AGENCY_ADMIN: 'Administrateurs',
          OWNER: 'Propriétaires',
          TENANT: 'Locataires',
        };
        
        return (
          <div key={role}>
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              {roleLabels[role as keyof typeof roleLabels]} ({roleUsers.length})
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {roleUsers.map((user) => (
                <div key={user.id} className="bg-white rounded-lg border border-slate-200 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    {user.metadata.avatar ? (
                      <img 
                        src={`${user.metadata.avatar.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
                        alt={user.metadata.full_name}
                        className="w-16 h-16 rounded-full"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                        <Users className="w-8 h-8 text-primary-600" />
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900">{user.metadata.full_name}</h3>
                      <p className="text-sm text-primary-600 mb-3">{user.metadata.role.value}</p>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Mail className="w-4 h-4" />
                          <span className="truncate">{user.metadata.email}</span>
                        </div>
                        
                        {user.metadata.phone && (
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Phone className="w-4 h-4" />
                            <span>{user.metadata.phone}</span>
                          </div>
                        )}
                        
                        {user.metadata.address && (
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <MapPin className="w-4 h-4" />
                            <span className="truncate">{user.metadata.address}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}