import { Ticket, Property, User } from '@/types'
import { getStatusColor, getPriorityColor } from '@/lib/utils'
import { Wrench, MapPin, User as UserIcon } from 'lucide-react'

interface TicketsListProps {
  tickets: Ticket[];
}

export default function TicketsList({ tickets }: TicketsListProps) {
  if (!tickets || tickets.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-8 text-center">
        <Wrench className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-600">Aucun ticket en cours</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-200">
      {tickets.map((ticket) => {
        const property = ticket.metadata.property as Property;
        const tenant = ticket.metadata.tenant as User;
        
        return (
          <div key={ticket.id} className="p-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-slate-900">{ticket.metadata.title}</h3>
              <div className="flex gap-2">
                <span className={`badge ${getPriorityColor(ticket.metadata.priority.key)}`}>
                  {ticket.metadata.priority.value}
                </span>
                <span className={`badge ${getStatusColor(ticket.metadata.status.key)}`}>
                  {ticket.metadata.status.value}
                </span>
              </div>
            </div>
            
            <p className="text-sm text-slate-600 mb-3 line-clamp-2">
              {ticket.metadata.description}
            </p>
            
            {property && (
              <div className="flex items-center gap-1 text-sm text-slate-600 mb-1">
                <MapPin className="w-4 h-4" />
                <span>{property.title}</span>
              </div>
            )}
            
            {tenant && (
              <div className="flex items-center gap-1 text-sm text-slate-600">
                <UserIcon className="w-4 h-4" />
                <span>{tenant.metadata.full_name}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}