import { useEffect, useState } from 'react';
import Converter from './components/Converter';
import History from './components/History';
import useLocalStorage from './hooks/useLocalStorage';
import { getCurrencies } from './api/currencyApi';

export default function App() {
  const [history, setHistory] = useLocalStorage('currencyHistory', []);
  const [currencies, setCurrencies] = useState([]);
  const [loadingCurrencies, setLoadingCurrencies] = useState(true);
  const [converting, setConverting] = useState(false);

  useEffect(() => {
    getCurrencies()
      .then(res => setCurrencies(Object.keys(res.data.data)))
      .catch(console.error)
      .finally(() => setLoadingCurrencies(false));
  }, []);

  if (loadingCurrencies) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="container-fluid px-2 py-3 position-relative">
      {converting && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: 'rgba(255,255,255,0.7)', zIndex: 9999 }}
        >
          <div className="spinner-border text-primary" />
        </div>
      )}

      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4">
          <Converter
            currencies={currencies}
            onConvert={data => setHistory(prev => [data, ...prev])}
            setConverting={setConverting}
            converting={converting}
          />

          <History history={history} />
        </div>
      </div>
    </div>
  );
}
