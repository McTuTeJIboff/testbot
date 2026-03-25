import React, { useState } from 'react';

export default function ManagerList({ managers, onSelectManager }) {
  const [search, setSearch] = useState('');

  if (!managers) return null;

  const filtered = managers.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="card">
        <input 
          type="text" 
          placeholder="Пошук менеджера..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
      </div>
      
      {filtered.length === 0 && <div className="empty-state">Менеджерів не знайдено</div>}
      
      {filtered.map(m => (
        <div key={m.id} className="card" onClick={() => onSelectManager(m.id)} style={{ cursor: 'pointer' }}>
          <div className="title">{m.name}</div>
          <div className="stat-row">
            <span className="stat-label">Виконано замовлень:</span>
            <span className="stat-val">{m.ordersCount}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Сума замовлень:</span>
            <span className="stat-val">{m.totalAmount?.toLocaleString()} грн</span>
          </div>
          <div className="stat-row" style={{ color: 'var(--button-color)' }}>
            <span className="stat-label" style={{ color: 'inherit' }}>Комісія / Зарплата:</span>
            <span className="stat-val">{m.totalCommission?.toLocaleString()} грн</span>
          </div>
        </div>
      ))}
    </div>
  );
}
