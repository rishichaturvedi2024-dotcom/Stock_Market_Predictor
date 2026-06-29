import Link from 'next/link';

const TICKERS = ['AAPL', 'NVDA', 'TSLA', 'MSFT', 'AMZN', 'GOOGL', 'META', 'JPM', 'V', 'XOM', 'AMD', 'NFLX', 'CRM', 'INTC', 'PYPL', 'UBER', 'BA', 'GS', 'DIS', 'COIN'];

const MOCK_DATA = TICKERS.map((ticker) => {
  return {
    ticker,
    lstm: { mape: 1.2 + Math.random() * 2, acc: 75 + Math.random() * 20 },
    gru: { mape: 1.5 + Math.random() * 2, acc: 70 + Math.random() * 20 },
    transformer: { mape: 2.5 + Math.random() * 3, acc: 55 + Math.random() * 20 },
  };
});

export function TickerPerformanceTable() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full mx-6 mb-6">
      <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
        <h3 className="font-bold text-slate-100">Per-Ticker Model Performance</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-400 bg-slate-950/50 border-b border-slate-800">
            <tr>
              <th className="px-6 py-3 font-medium uppercase" rowSpan={2}>Ticker</th>
              <th className="px-6 py-2 font-medium text-center border-l border-slate-800 uppercase" colSpan={2}>LSTM</th>
              <th className="px-6 py-2 font-medium text-center border-l border-slate-800 uppercase" colSpan={2}>GRU</th>
              <th className="px-6 py-2 font-medium text-center border-l border-slate-800 uppercase" colSpan={2}>Transformer</th>
            </tr>
            <tr className="border-t border-slate-800">
              <th className="px-6 py-2 font-medium text-right border-l border-slate-800">MAPE</th>
              <th className="px-6 py-2 font-medium text-right text-slate-500">Dir. Acc</th>
              <th className="px-6 py-2 font-medium text-right border-l border-slate-800">MAPE</th>
              <th className="px-6 py-2 font-medium text-right text-slate-500">Dir. Acc</th>
              <th className="px-6 py-2 font-medium text-right border-l border-slate-800">MAPE</th>
              <th className="px-6 py-2 font-medium text-right text-slate-500">Dir. Acc</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {MOCK_DATA.map((row) => (
              <tr key={row.ticker} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-3 font-mono font-bold text-slate-200">
                  <Link href={`/stock-analysis?ticker=${row.ticker}`} className="hover:text-primary">
                    {row.ticker}
                  </Link>
                </td>
                
                {/* LSTM */}
                <td className={`px-6 py-3 font-mono text-right border-l border-slate-800/50 ${row.lstm.mape > 3 ? 'text-negative' : 'text-slate-300'}`}>
                  {row.lstm.mape.toFixed(2)}%
                </td>
                <td className={`px-6 py-3 font-mono text-right ${row.lstm.acc > 80 ? 'text-positive' : 'text-slate-400'}`}>
                  {row.lstm.acc.toFixed(1)}%
                </td>
                
                {/* GRU */}
                <td className={`px-6 py-3 font-mono text-right border-l border-slate-800/50 ${row.gru.mape > 3 ? 'text-negative' : 'text-slate-300'}`}>
                  {row.gru.mape.toFixed(2)}%
                </td>
                <td className={`px-6 py-3 font-mono text-right ${row.gru.acc > 80 ? 'text-positive' : 'text-slate-400'}`}>
                  {row.gru.acc.toFixed(1)}%
                </td>
                
                {/* Transformer */}
                <td className={`px-6 py-3 font-mono text-right border-l border-slate-800/50 ${row.transformer.mape > 3 ? 'text-warning' : 'text-slate-300'}`}>
                  {row.transformer.mape.toFixed(2)}%
                </td>
                <td className={`px-6 py-3 font-mono text-right ${row.transformer.acc > 80 ? 'text-positive' : 'text-slate-400'}`}>
                  {row.transformer.acc.toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
