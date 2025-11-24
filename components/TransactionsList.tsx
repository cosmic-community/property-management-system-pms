import { Transaction, Lease, Property, User } from '@/types'
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils'
import { DollarSign, Calendar, CreditCard } from 'lucide-react'

interface TransactionsListProps {
  transactions: Transaction[];
}

export default function TransactionsList({ transactions }: TransactionsListProps) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
        <DollarSign className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune transaction</h3>
        <p className="text-slate-600">Les transactions apparaîtront ici</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Transaction
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Montant
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Date d'échéance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Méthode
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {transactions.map((transaction) => {
              const lease = transaction.metadata.lease as Lease;
              const property = lease?.metadata?.property as Property;
              const tenant = lease?.metadata?.tenant as User;
              
              return (
                <tr key={transaction.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="font-medium text-slate-900">{transaction.title}</div>
                      {property && (
                        <div className="text-sm text-slate-600">{property.title}</div>
                      )}
                      {tenant && (
                        <div className="text-sm text-slate-500">{tenant.metadata.full_name}</div>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="badge bg-slate-100 text-slate-700">
                      {transaction.metadata.type.value}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-semibold text-slate-900">
                      {formatCurrency(transaction.metadata.amount)}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(transaction.metadata.due_date)}</span>
                    </div>
                    {transaction.metadata.payment_date && (
                      <div className="text-xs text-slate-500 mt-1">
                        Payé le {formatDate(transaction.metadata.payment_date)}
                      </div>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`badge ${getStatusColor(transaction.metadata.status.key)}`}>
                      {transaction.metadata.status.value}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    {transaction.metadata.payment_method?.value && (
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <CreditCard className="w-4 h-4" />
                        <span>{transaction.metadata.payment_method.value}</span>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}