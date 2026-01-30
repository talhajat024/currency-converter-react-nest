import { useState } from 'react';
import { convertCurrency, convertWithDate } from '../api/currencyApi';

export default function Converter({
  currencies,
  onConvert,
  setConverting,
  converting
}) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState(1);
  const [date, setDate] = useState('');

  const resetForm = () => {
    setAmount(1);
    setFrom('');
    setTo('');
    setDate('');
  };

  const handleConvert = async () => {
    if (!from || !to || !amount || converting) return;

    try {
      setConverting(true);

      const payload = { from, to, amount };

      const res = date
        ? await convertWithDate({ ...payload, date })
        : await convertCurrency(payload);

      const now = new Date();
      const time = now.toLocaleTimeString();

      onConvert({
        ...payload,
        result: res.data.result,
        dateTime: `${date || now.toISOString().split('T')[0]}, ${time}`,
      });

      resetForm();
    } catch (err) {
      alert('Conversion failed.');
      console.error(err);
    } finally {
      setConverting(false);
    }
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-3 p-sm-4">
        <h5 className="mb-4 text-center">Currency Converter</h5>

        <input
          type="number"
          className="form-control form-control-lg mb-3"
          value={amount}
          min="1"
          onChange={e => setAmount(e.target.value)}
          disabled={converting}
        />

        <select
          className="form-select form-select-lg mb-3"
          value={from}
          onChange={e => setFrom(e.target.value)}
          disabled={converting}
        >
          <option value="">Select From</option>
          {currencies.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          className="form-select form-select-lg mb-3"
          value={to}
          onChange={e => setTo(e.target.value)}
          disabled={converting}
        >
          <option value="">Select To</option>
          {currencies.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          type="date"
          className="form-control form-control-lg mb-4"
          value={date}
          onChange={e => setDate(e.target.value)}
          disabled={converting}
        />

        <button
          className="btn btn-primary btn-lg w-100"
          onClick={handleConvert}
          disabled={converting || !from || !to}
        >
          {converting ? 'Converting…' : 'Convert'}
        </button>
      </div>
    </div>
  );
}
