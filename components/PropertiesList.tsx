import { Property } from '@/types'
import { formatCurrency, getStatusColor } from '@/lib/utils'
import { Building2, MapPin } from 'lucide-react'

interface PropertiesListProps {
  properties: Property[];
}

export default function PropertiesList({ properties }: PropertiesListProps) {
  if (!properties || properties.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-8 text-center">
        <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-600">Aucun bien disponible</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-200">
      {properties.map((property) => (
        <div key={property.id} className="p-4 hover:bg-slate-50 transition-colors">
          <div className="flex items-start gap-4">
            {property.metadata.photos && property.metadata.photos.length > 0 ? (
              <img 
                src={`${property.metadata.photos[0].imgix_url}?w=160&h=120&fit=crop&auto=format,compress`}
                alt={property.title}
                className="w-20 h-20 rounded-lg object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-lg bg-slate-100 flex items-center justify-center">
                <Building2 className="w-8 h-8 text-slate-400" />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{property.title}</h3>
                <span className={`badge ${getStatusColor(property.metadata.status.key)}`}>
                  {property.metadata.status.value}
                </span>
              </div>
              
              <div className="flex items-center gap-1 text-sm text-slate-600 mt-1">
                <MapPin className="w-4 h-4" />
                <span>{property.metadata.address}, {property.metadata.city}</span>
              </div>
              
              <div className="flex items-center gap-4 mt-2 text-sm">
                <span className="text-slate-600">
                  {property.metadata.surface} m²
                </span>
                {property.metadata.bedrooms !== undefined && (
                  <span className="text-slate-600">
                    {property.metadata.bedrooms} chambres
                  </span>
                )}
                <span className="font-semibold text-primary-600">
                  {formatCurrency(property.metadata.rent_amount)}/mois
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}