import { cosmic, hasStatus } from '@/lib/cosmic'
import { Transaction, User } from '@/types'
import DashboardLayout from '@/components/DashboardLayout'
import TransactionsList from '@/components/TransactionsList'

async function getTransactions(): Promise<Transaction[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'transactions' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Transaction[];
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

export default async function TransactionsPage() {
  const [transactions, admin] = await Promise.all([
    getTransactions(),
    getAgencyAdmin(),
  ]);
  
  return (
    <DashboardLayout currentUser={admin}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Transactions</h1>
          <p className="text-slate-600 mt-2">Suivi financier des loyers et paiements</p>
        </div>
        
        <TransactionsList transactions={transactions} />
      </div>
    </DashboardLayout>
  );
}