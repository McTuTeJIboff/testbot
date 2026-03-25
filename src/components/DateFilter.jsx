import React from 'react';

export default function DateFilter({ period, setPeriod, customRange, setCustomRange }) {
  return (
    <div className="card">
      <div className="title">Період</div>
      <select value={period} onChange={(e) => setPeriod(e.target.value)}>
        <option value="today">Сьогодні</option>
        <option value="yesterday">Вчора</option>
        <option value="week">Поточний тиждень</option>
        <option value="month">Поточний місяць</option>
        <option value="all">За весь час</option>
        <option value="custom">Довільний період</option>
      </select>
      
      {period === 'custom' && (
        <div style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="date" 
            value={customRange.startDate} 
            onChange={(e) => setCustomRange({ ...customRange, startDate: e.target.value })} 
          />
          <input 
            type="date" 
            value={customRange.endDate} 
            onChange={(e) => setCustomRange({ ...customRange, endDate: e.target.value })} 
          />
        </div>
      )}
    </div>
  );
}
