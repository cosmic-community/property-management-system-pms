import { Ticket, Property, User } from '@/types'
import { getStatusColor, getPriorityColor, formatCurrency } from '@/lib/utils'
import { MapPin, User as UserIcon, DollarSign, Image as ImageIcon } from 'lucide-react'

interface TicketsKanbanProps {
  tickets: Ticket[];
}

const statusColumns = [
  { key: 'OPEN', title: 'Ouvert' },
  { key: 'PENDING_OWNER', title: 'En attente propriétaire' },
  { key: 'ASSIGNED', title: 'Assigné' },
  { key: 'IN_PROGRESS', title: 'En cours' },
  { key: 'RESOLVED', title: 'Résolu' },
];

export default function TicketsKanban({ tickets }: TicketsKanbanProps) {
  const ticketsByStatus = statusColumns.map(column => ({
    ...column,
    tickets: tickets.filter(t => t.metadata.status.key === column.key),
  }));
  
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-max">
        {ticketsByStatus.map((column) => (
          <div key={column.key} className="w-80 flex-shrink-0">
            <div className="bg-slate-100 rounded-t-lg px-4 py-3 border-b-2 border-slate-300">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">{column.title}</h3>
                <span className="text-sm font-medium text-slate-600 bg-white px-2 py-1 rounded">
                  {column.tickets.length}
                </span>
              </div>
            </div>
            
            <div className="space-y-3 p-3 bg-slate-50 rounded-b-lg min-h-[200px]">
              {column.tickets.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">Aucun ticket</p>
              ) : (
                column.tickets.map((ticket) => {
                  const property = ticket.metadata.property as Property;
                  const tenant = ticket.metadata.tenant as User;
                  
                  return (
                    <div key={ticket.id} className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-slate-900 text-sm">{ticket.metadata.title}</h4>
                        <span className={`badge ${getPriorityColor(ticket.metadata.priority.key)}`}>
                          {ticket.metadata.priority.value}
                        </span>
                      </div>
                      
                      <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                        {ticket.metadata.description}
                      </p>
                      
                      {property && (
                        <div className="flex items-center gap-1 text-xs text-slate-600 mb-1">
                          <MapPin className="w-3 h-3" />
                          <span>{property.title}</span>
                        </div>
                      )}
                      
                      {tenant && (
                        <div className="flex items-center gap-1 text-xs text-slate-600 mb-2">
                          <UserIcon className="w-3 h-3" />
                          <span>{tenant.metadata.full_name}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                        <div className="flex items-center gap-3 text-xs text-slate-600">
                          {ticket.metadata.photos && ticket.metadata.photos.length > 0 && (
                            <div className="flex items-center gap-1">
                              <ImageIcon className="w-3 h-3" />
                              <span>{ticket.metadata.photos.length}</span>
                            </div>
                          )}
                          
                          {ticket.metadata.estimated_cost && ticket.metadata.estimated_cost > 0 && (
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              <span>{formatCurrency(ticket.metadata.estimated_cost)}</span>
                            </div>
                          )}
                        </div>
                        
                        {ticket.metadata.assigned_to && (
                          <span className="text-xs text-primary-600 font-medium">
                            {ticket.metadata.assigned_to}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}