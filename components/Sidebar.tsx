import { User } from '@/types'
import { Home, Building2, FileText, Wrench, DollarSign, User as UserIcon } from 'lucide-react'
import Link from 'next/link'

interface SidebarProps {
  currentUser: User | null;
}

export default function Sidebar({ currentUser }: SidebarProps) {
  const role = currentUser?.metadata.role.key;
  
  const agencyNavItems = [
    { icon: Home, label: 'Tableau de bord', href: '/' },
    { icon: Building2, label: 'Biens', href: '/properties' },
    { icon: FileText, label: 'Baux', href: '/leases' },
    { icon: Wrench, label: 'Tickets', href: '/tickets' },
    { icon: DollarSign, label: 'Transactions', href: '/transactions' },
    { icon: UserIcon, label: 'Utilisateurs', href: '/users' },
  ];
  
  const ownerNavItems = [
    { icon: Home, label: 'Tableau de bord', href: '/' },
    { icon: Building2, label: 'Mes biens', href: '/properties' },
    { icon: Wrench, label: 'Demandes de travaux', href: '/tickets' },
    { icon: DollarSign, label: 'Revenus', href: '/transactions' },
  ];
  
  const tenantNavItems = [
    { icon: Home, label: 'Accueil', href: '/' },
    { icon: FileText, label: 'Mon bail', href: '/lease' },
    { icon: DollarSign, label: 'Mes paiements', href: '/payments' },
    { icon: Wrench, label: 'Signaler un incident', href: '/report-issue' },
  ];
  
  const navItems = role === 'AGENCY_ADMIN' ? agencyNavItems : 
                   role === 'OWNER' ? ownerNavItems : tenantNavItems;
  
  return (
    <aside className="w-64 bg-white border-r border-slate-200 fixed h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary-600">PMS</h1>
        <p className="text-sm text-slate-600 mt-1">Property Management</p>
      </div>
      
      {currentUser && (
        <div className="px-6 py-4 border-t border-b border-slate-200">
          <div className="flex items-center gap-3">
            {currentUser.metadata.avatar ? (
              <img 
                src={`${currentUser.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={currentUser.metadata.full_name}
                className="w-10 h-10 rounded-full"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-primary-600" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {currentUser.metadata.full_name}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {currentUser.metadata.role.value}
              </p>
            </div>
          </div>
        </div>
      )}
      
      <nav className="px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-100 hover:text-primary-600 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}