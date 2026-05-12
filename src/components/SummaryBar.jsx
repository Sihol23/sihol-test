export default function SummaryBar({ transactions }) {
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const total = totalIncome - totalExpense;

  const formatRp = (num) => `Rp${num.toLocaleString('id-ID')}`;

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-gray-50 border-b border-gray-200 text-xs font-mono uppercase">
      <div className="flex items-center space-x-8">
        <span>Expense ↗ <strong className="text-red-500 ml-2">{formatRp(totalExpense)}</strong></span>
        <span>Income ↘ <strong className="text-green-500 ml-2">{formatRp(totalIncome)}</strong></span>
      </div>
      <div>
        <span>Total <strong className={`${total >= 0 ? 'text-green-500' : 'text-red-500'} ml-2 text-sm`}>{formatRp(total)}</strong></span>
      </div>
    </div>
  );
}