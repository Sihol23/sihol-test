import { useState } from 'react';

export default function TransactionForm({ onAdd }) {
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    date: today,
    account: '',
    category: '',
    note: '',
    amount: '',
    type: 'expense'
  });

  const categoryOptions = ['Belanja', 'Investasi', 'Makanan', 'Transportasi', 'Gaji', 'Tagihan', 'Lainnya'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectAccount = (acc) => {
    setFormData({ ...formData, account: acc });
    setIsAccountOpen(false);
  };

  const handleSelectCategory = (cat) => {
    setFormData({ ...formData, category: cat });
    setIsCategoryOpen(false);
  };

  const handleSubmit = (e) => {
    if (e.key === 'Enter') {
      if (!formData.amount || !formData.account || !formData.category) {
        return alert("Account, Category, dan Amount wajib diisi!");
      }
      
      const newTx = {
        id: Date.now(),
        ...formData,
        amount: Number(formData.amount)
      };
      
      onAdd(newTx);
      
      setFormData({ ...formData, category: '', note: '', amount: '' });
    }
  };

  return (
    <>
      <div className="flex items-center space-x-4 px-6 py-3 border-b border-gray-100 text-xs font-mono text-gray-400">
        <button 
          onClick={() => setFormData({...formData, type: formData.type === 'expense' ? 'income' : 'expense'})}
          className={`font-bold ${formData.type === 'expense' ? 'text-red-500' : 'text-green-500'}`}
        >
          {formData.type === 'expense' ? 'Expense ▾' : 'Income ▾'}
        </button>
        <span>Tab Next</span>
        <span>Enter Submit</span>
      </div>

      <div className="grid grid-cols-5 gap-4 px-6 py-4 border-b border-gray-200 relative" onKeyDown={handleSubmit}>

        <div className="flex flex-col">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2">Date</label>
          <input 
            type="date" 
            name="date" 
            value={formData.date} 
            onChange={handleChange} 
            className="border-b border-black outline-none font-mono text-sm pb-1 cursor-pointer" 
          />
        </div>

        <div className="flex flex-col relative">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2">Account</label>
          <input 
            name="account" value={formData.account} 
            placeholder="Search to select" 
            className="border-b border-black outline-none font-mono text-sm pb-1 cursor-pointer"
            onClick={() => { setIsAccountOpen(!isAccountOpen); setIsCategoryOpen(false); }}
            readOnly
          />
          {isAccountOpen && (
            <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 shadow-lg rounded-md z-10 py-1">
              <div onClick={() => handleSelectAccount('BCA')} className="px-3 py-2 text-sm font-mono hover:bg-gray-50 cursor-pointer">BCA</div>
              <div onClick={() => handleSelectAccount('JAGO')} className="px-3 py-2 text-sm font-mono hover:bg-gray-50 cursor-pointer">JAGO</div>
              <div onClick={() => handleSelectAccount('CASH')} className="px-3 py-2 text-sm font-mono hover:bg-gray-50 cursor-pointer">CASH</div>
            </div>
          )}
        </div>

        <div className="flex flex-col relative">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2">Category</label>
          <input 
            name="category" value={formData.category} 
            placeholder="Pilih Kategori" 
            className="border-b border-black outline-none font-mono text-sm pb-1 cursor-pointer"
            onClick={() => { setIsCategoryOpen(!isCategoryOpen); setIsAccountOpen(false); }}
            readOnly
          />
          {isCategoryOpen && (
            <div className="absolute top-full left-0 mt-1 w-full max-h-40 overflow-y-auto bg-white border border-gray-200 shadow-lg rounded-md z-10 py-1">
              {categoryOptions.map(cat => (
                <div key={cat} onClick={() => handleSelectCategory(cat)} className="px-3 py-2 text-sm font-mono hover:bg-gray-50 cursor-pointer">
                  {cat}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2">Note</label>
          <input name="note" value={formData.note} onChange={handleChange} placeholder="-" className="border-b border-gray-300 outline-none font-mono text-sm pb-1 focus:border-black" />
        </div>

        <div className="flex flex-col">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2">Amount</label>
          <input name="amount" type="number" value={formData.amount} onChange={handleChange} placeholder="-" className="border-b border-gray-300 outline-none font-mono text-sm pb-1 focus:border-black" />
        </div>
      </div>
    </>
  );
}