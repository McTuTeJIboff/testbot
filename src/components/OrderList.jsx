import React from 'react';

export default function OrderList({ orders, selectedManagerId }) {
  if (!orders || orders.length === 0) {
    return <div className="empty-state">Немає замовлень за цей період</div>;
  }

  return (
    <div>
      {orders.map(o => (
        <div key={o.id} className="card">
          <div className="title" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>#{o.orderNumber}</span>
            <span style={{ fontSize: '12px', color: 'var(--hint-color)', fontWeight: 'normal' }}>
              {new Date(o.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          <div className="stat-row">
            <span className="stat-label">Сума:</span>
            <span className="stat-val">{o.totalPrice} грн</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Менеджер:</span>
            <span className="stat-val">{o.managerName}</span>
          </div>
          <div className="stat-row" style={{ color: 'var(--button-color)' }}>
            <span className="stat-label" style={{ color: 'inherit' }}>Комісія:</span>
            <span className="stat-val">{o.commission} грн</span>
          </div>
        </div>
      ))}
    </div>
  );
}
