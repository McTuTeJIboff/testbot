import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DateFilter from './components/DateFilter';
import ManagerList from './components/ManagerList';
import OrderList from './components/OrderList';

export default function App() {
  const [activeTab, setActiveTab] = useState('managers'); // 'stats', 'managers', 'orders'
  const [period, setPeriod] = useState('month');
  const [customRange, setCustomRange] = useState({ startDate: '', endDate: '' });
  
  const [data, setData] = useState({ summary: {}, managers: [], orders: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedManagerId, setSelectedManagerId] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { period };
      if (period === 'custom') {
        params.startDate = customRange.startDate;
        params.endDate = customRange.endDate;
      }
      if (selectedManagerId) {
        params.managerId = selectedManagerId;
      }

      // If running proxy, it redirects to backend. If deployed, adjust API base URL.
      const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/stats` : '/api/stats';
      const res = await axios.get(url, { params });
      if (res.data.success) {
        setData(res.data);
      } else {
        setError('Помилка завантаження даних');
      }
    } catch (err) {
      console.error(err);
      setError('Не вдалося з\'єднатися з сервером');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [period, customRange, selectedManagerId]);

  const handleManagerSelect = (id) => {
    setSelectedManagerId(id);
    setActiveTab('orders');
  };

  return (
    <div className="app-container">
      <div className="tabs">
        <div className={`tab ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => {setActiveTab('stats'); setSelectedManagerId(null);}}>
          Статистика
        </div>
        <div className={`tab ${activeTab === 'managers' ? 'active' : ''}`} onClick={() => {setActiveTab('managers'); setSelectedManagerId(null);}}>
          Менеджери
        </div>
        <div className={`tab ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
          Замовлення
        </div>
      </div>

      <div className="content">
        <DateFilter 
          period={period} setPeriod={setPeriod} 
          customRange={customRange} setCustomRange={setCustomRange} 
        />
        
        {loading && <div className="empty-state">Завантаження...</div>}
        {error && <div className="empty-state" style={{ color: 'red' }}>{error}</div>}
        
        {!loading && !error && (
          <>
            {selectedManagerId && (
              <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="title" style={{ margin: 0 }}>
                  Менеджер: {data.managers.find(m => m.id === selectedManagerId)?.name || 'Вибрано'}
                </span>
                <button 
                  style={{ width: 'auto', padding: '6px 12px', fontSize: '12px' }} 
                  onClick={() => setSelectedManagerId(null)}>
                  Скинути
                </button>
              </div>
            )}

            {activeTab === 'stats' && (
              <div className="card">
                <div className="title">Загальна статистика</div>
                <div className="subtitle">За вибраний період ({period})</div>
                
                <div className="stat-row">
                  <span className="stat-label">Виконано замовлень:</span>
                  <span className="stat-val">{data.summary.completedCount}</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Загальна сума на продажі:</span>
                  <span className="stat-val">{data.summary.totalAmount?.toLocaleString()} грн</span>
                </div>
                <div className="stat-row" style={{ color: 'var(--button-color)' }}>
                  <span className="stat-label" style={{ color: 'inherit' }}>Загальна комісія менеджерів:</span>
                  <span className="stat-val">{data.summary.totalCommission?.toLocaleString()} грн</span>
                </div>
              </div>
            )}

            {activeTab === 'managers' && !selectedManagerId && (
              <ManagerList managers={data.managers} onSelectManager={handleManagerSelect} />
            )}

            {activeTab === 'orders' && (
              <OrderList orders={data.orders} selectedManagerId={selectedManagerId} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
