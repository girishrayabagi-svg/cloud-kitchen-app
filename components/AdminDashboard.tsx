
import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { formatCurrency } from '../utils/geo';

interface AdminDashboardProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ orders, onUpdateStatus }) => {
  const [filter, setFilter] = useState<OrderStatus | 'All'>('All');

  const filteredOrders = orders.filter(o => filter === 'All' || o.status === filter);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case OrderStatus.PREPARING: return 'bg-orange-100 text-orange-700 border-orange-200';
      case OrderStatus.OUT_FOR_DELIVERY: return 'bg-blue-100 text-blue-700 border-blue-200';
      case OrderStatus.DELIVERED: return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Order Management</h1>
          <p className="text-gray-500">Monitor and update active orders in real-time.</p>
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
          {['All', ...Object.values(OrderStatus)].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                filter === s 
                  ? 'bg-gray-900 text-white border-gray-900 shadow-lg' 
                  : 'bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-800">No orders found</h3>
          <p className="text-gray-500 text-sm">When customers place orders, they will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
              <div className="p-6 md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100 bg-gray-50/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-gray-400">{order.id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <h4 className="font-black text-gray-800 mb-1">{formatCurrency(order.totalAmount)}</h4>
                <p className="text-xs text-gray-500 mb-4">{new Date(order.createdAt).toLocaleString()}</p>
                
                <div className="space-y-3">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Update Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.values(OrderStatus).map(status => (
                      <button
                        key={status}
                        onClick={() => onUpdateStatus(order.id, status)}
                        className={`text-[10px] font-bold py-1.5 px-2 rounded-lg border transition-all ${
                          order.status === status 
                            ? 'bg-orange-500 text-white border-orange-500 shadow-sm' 
                            : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div className="mb-4">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Items</p>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-700"><span className="font-bold text-orange-500">{item.quantity}x</span> {item.name}</span>
                        <span className="text-gray-400">{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Delivery Address</p>
                  <p className="text-sm text-gray-600 line-clamp-1">{order.address}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
