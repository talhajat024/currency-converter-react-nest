import axios from 'axios';

const API_BASE = 'http://localhost:3000/currency';

export const getCurrencies = () =>
  axios.get(`${API_BASE}/list`);

export const convertCurrency = ({ from, to, amount }) =>
  axios.get(`${API_BASE}/convert`, { params: { from, to, amount } });

export const convertWithDate = ({ from, to, amount, date }) =>
  axios.get(`${API_BASE}/historical`, { params: { from, to, amount, date } });
