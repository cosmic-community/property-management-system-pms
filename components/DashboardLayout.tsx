import { User } from '@/types'
import Sidebar from '@/components/Sidebar'

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentUser: User | null;
}

export default function DashboardLayout({ children, currentUser }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex">
      <Sidebar currentUser={currentUser} />
      <main className="flex-1 ml-64">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}