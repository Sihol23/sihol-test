import { useState } from 'react';

export default function TransactionList({ transactions }) {
  const [sortBy, setSortBy] = useState('date'); 
  
  const [filterDate, setFilterDate] = useState(''); 
  const [expenseOnly, setExpenseOnly] = useState(false);

  let processedData = transactions;
  
  if (expenseOnly) {
    processedData = processedData.filter(t => t.type === 'expense');
  }
  
  if (filterDate) {
    processedData = processedData.filter(t => t.date === filterDate);
  }

  processedData = [...processedData].sort((a, b) => {
    if (sortBy === 'amount-high') return b.amount - a.amount;
    if (sortBy === 'amount-low') return a.amount - b.amount;
    if (sortBy === 'category') return a.category.localeCompare(b.category);
    if (sortBy === 'account') return a.account.localeCompare(b.account);
    
    return new Date(b.date) - new Date(a.date) || b.id - a.id; 
  });

  const getTabClass = (tabName) => {
    return sortBy === tabName
      ? "text-black bg-white px-3 py-1 rounded shadow-sm border border-gray-200 transition-all"
      : "text-gray-400 hover:text-black px-3 py-1 transition-all";
  };

  const formatDate = (dateStr) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-GB', options);
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center px-6 py-3 bg-gray-50 border-b border-gray-200 gap-4">
        <div className="flex flex-wrap gap-2 text-xs font-bold text-gray-500">
          <button onClick={() => setSortBy('date')} className={getTabClass('date')}>By Date</button>
          <button onClick={() => setSortBy('category')} className={getTabClass('category')}>By Category</button>
          <button onClick={() => setSortBy('account')} className={getTabClass('account')}>By Account</button>
          <button onClick={() => setSortBy('amount-high')} className={getTabClass('amount-high')}>Highest</button>
        </div>

        <div className="flex items-center space-x-4 text-xs font-mono">
          <label className="flex items-center space-x-2 cursor-pointer text-gray-600">
            <input 
              type="checkbox" 
              checked={expenseOnly} 
              onChange={(e) => setExpenseOnly(e.target.checked)} 
              className="accent-red-500"
            />
            <span>Hanya Pengeluaran</span>
          </label>
          
          <div className="flex items-center space-x-2 border border-gray-300 bg-white px-2 py-1 rounded">
            <span className="text-gray-400">Pilih Tanggal:</span>
            <input 
              type="date" 
              value={filterDate} 
              onChange={(e) => setFilterDate(e.target.value)}
              className="outline-none bg-transparent cursor-pointer"
            />
            {filterDate && (
              <button onClick={() => setFilterDate('')} className="text-red-500 ml-1 hover:font-bold">x</button>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 py-4 space-y-2">
        {processedData.length === 0 && (
          <p className="text-center text-gray-400 font-mono text-sm py-4">Data tidak ditemukan.</p>
        )}
        
        {processedData.map((t) => (
          <div key={t.id} className="flex justify-between items-center bg-white border border-gray-100 rounded-lg p-3 shadow-sm hover:bg-gray-50 transition-colors">
            <div className="flex items-center space-x-4">
              {t.type === 'income' ? (
                <div className="w-8 h-8 rounded-full bg-green-50 text-green-500 flex items-center justify-center font-bold">↘</div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center font-bold">↗</div>
              )}
              
              <div>
                <div className="text-xs font-bold text-blue-600 uppercase">
                  {t.account} <span className="text-gray-400 font-normal">/ {t.category}</span>
                </div>
                <div className="text-sm font-medium">
                  {t.note || '-'} <span className="text-gray-400 text-xs ml-2">({formatDate(t.date)})</span>
                </div>
              </div>
            </div>
            <div className={`text-sm font-bold font-mono ${t.type === 'expense' ? 'text-red-500' : 'text-green-500'}`}>
              {t.type === 'expense' ? '-' : '+'}Rp{t.amount.toLocaleString('id-ID')}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}