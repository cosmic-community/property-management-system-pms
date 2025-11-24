import { Lease, Property, User } from '@/types'
import { formatCurrency, formatDate } from '@/lib/utils'
import { FileText, Calendar, DollarSign, User as UserIcon, MapPin } from 'lucide-react'

interface LeasesListProps {
  leases: Lease[];
}

export default function LeasesList({ leases }: LeasesListProps) {
  if (!leases || leases.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
        <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucun bail</h3>
        <p className="text-slate-600">Les baux apparaîtront ici</p>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {leases.map((lease) => {
        const property = lease.metadata.property as Property;
        const tenant = lease.metadata.tenant as User;
        
        return (
          <div key={lease.id} className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-slate-900 text-lg">{lease.title}</h3>
                {property && (
                  <div className="flex items-center gap-1 text-sm text-slate-600 mt-1">
                    <MapPin className="w-4 h-4" />
                    <span>{property.title}</span>
                  </div>
                )}
              </div>
              
              <span className={`badge ${lease.metadata.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                {lease.metadata.active ? 'Actif' : 'Inactif'}
              </span>
            </div>
            
            {tenant && (
              <div className="flex items-center gap-3 mb-4 p-3 bg-slate-50 rounded-lg">
                {tenant.metadata.avatar ? (
                  <img 
                    src={`${tenant.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                    alt={tenant.metadata.full_name}
                    className="w-10 h-10 rounded-full"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-primary-600" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-slate-900">{tenant.metadata.full_name}</p>
                  <p className="text-xs text-slate-600">{tenant.metadata.email}</p>
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="flex items-center gap-1 text-sm text-slate-600 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span>Début</span>
                </div>
                <p className="font-medium text-slate-900">{formatDate(lease.metadata.start_date)}</p>
              </div>
              
              <div>
                <div className="flex items-center gap-1 text-sm text-slate-600 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span>Fin</span>
                </div>
                <p className="font-medium text-slate-900">{formatDate(lease.metadata.end_date)}</p>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1 text-sm text-slate-600 mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Loyer mensuel</span>
                  </div>
                  <p className="text-xl font-bold text-primary-600">
                    {formatCurrency(lease.metadata.rent_amount)}
                  </p>
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-slate-600 mb-1">Dépôt de garantie</p>
                  <p className="font-semibold text-slate-900">
                    {formatCurrency(lease.metadata.deposit_paid)}
                  </p>
                </div>
              </div>
            </div>
            
            {lease.metadata.special_conditions && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">{lease.metadata.special_conditions}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}