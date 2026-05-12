import { useState } from 'react';
import TransactionForm from '../components/TransactionForm';
import SummaryBar from '../components/SummaryBar';
import TransactionList from '../components/TransactionList';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([
    { id: 1, date: '12 May 2026', account: 'BCA', category: 'Gift', note: 'Dari Robin', amount: 500000, type: 'income' },
    { id: 2, date: '12 May 2026', account: 'JAGO', category: 'Food', note: 'Makan siang', amount: 50000, type: 'expense' }
  ]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  return (
    <main className="max-w-5xl mx-auto mt-8 px-4 pb-12">
      <div className="bg-white border border-gray-200 shadow-sm rounded-sm">
        <TransactionForm onAdd={handleAddTransaction} />
        
        <SummaryBar transactions={transactions} />
        
        <TransactionList transactions={transactions} />
      </div>
    </main>
  );
}