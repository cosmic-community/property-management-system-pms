import { Property, User } from '@/types'
import { formatCurrency, getStatusColor } from '@/lib/utils'
import { Building2, MapPin, Maximize, Bed, Bath } from 'lucide-react'

interface PropertiesGridProps {
  properties: Property[];
}

export default function PropertiesGrid({ properties }: PropertiesGridProps) {
  if (!properties || properties.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
        <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucun bien</h3>
        <p className="text-slate-600">Commencez par ajouter votre premier bien immobilier</p>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => {
        const owner = property.metadata.owner as User;
        
        return (
          <div key={property.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
            {property.metadata.photos && property.metadata.photos.length > 0 ? (
              <img 
                src={`${property.metadata.photos[0].imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="w-full h-48 bg-slate-100 flex items-center justify-center">
                <Building2 className="w-16 h-16 text-slate-300" />
              </div>
            )}
            
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-semibold text-slate-900 text-lg">{property.title}</h3>
                <span className={`badge ${getStatusColor(property.metadata.status.key)}`}>
                  {property.metadata.status.value}
                </span>
              </div>
              
              <div className="flex items-center gap-1 text-sm text-slate-600 mb-3">
                <MapPin className="w-4 h-4" />
                <span>{property.metadata.address}, {property.metadata.city} {property.metadata.postal_code}</span>
              </div>
              
              <div className="flex items-center gap-4 mb-4 text-sm text-slate-700">
                <div className="flex items-center gap-1">
                  <Maximize className="w-4 h-4" />
                  <span>{property.metadata.surface} m²</span>
                </div>
                
                {property.metadata.bedrooms !== undefined && (
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{property.metadata.bedrooms}</span>
                  </div>
                )}
                
                {property.metadata.bathrooms !== undefined && (
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span>{property.metadata.bathrooms}</span>
                  </div>
                )}
              </div>
              
              {property.metadata.amenities && property.metadata.amenities.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {property.metadata.amenities.slice(0, 3).map((amenity) => (
                    <span key={amenity} className="badge bg-slate-100 text-slate-700">
                      {amenity}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Loyer mensuel</p>
                    <p className="text-xl font-bold text-primary-600">
                      {formatCurrency(property.metadata.rent_amount)}
                    </p>
                  </div>
                  
                  {owner && (
                    <div className="flex items-center gap-2">
                      {owner.metadata.avatar ? (
                        <img 
                          src={`${owner.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                          alt={owner.metadata.full_name}
                          className="w-8 h-8 rounded-full"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-100" />
                      )}
                      <div className="text-right">
                        <p className="text-xs text-slate-600">Propriétaire</p>
                        <p className="text-sm font-medium text-slate-900">{owner.metadata.full_name}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}