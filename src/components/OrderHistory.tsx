import { OrderWithItems } from '../types';

interface OrderHistoryProps {
  orders: OrderWithItems[];
  loading: boolean;
}

export default function OrderHistory({ orders, loading }: OrderHistoryProps) {
  if (loading) {
    return <div className="text-center py-4 text-gray-500">Загрузка истории...</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
        <p className="text-gray-500">Заказов пока нет.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map(order => {
        const total = order.items.reduce((sum, item) => sum + item.price_at_order * item.quantity, 0);
        return (
          <div key={order.id} className="border rounded-xl p-4 bg-white shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold">Заказ #{order.id}</span>
              <span className="text-sm text-gray-500">
                {new Date(order.created_at).toLocaleString()}
              </span>
            </div>
            <p className="text-sm mb-2">Адрес: {order.delivery_address}</p>
            <p className="text-sm mb-2">
              Статус: <span className="font-medium">{order.status}</span>
            </p>
            <ul className="border-t pt-2 mt-2">
              {order.items.map(item => (
                <li key={item.id} className="flex justify-between py-1 text-sm">
                  <span>{item.product_name} × {item.quantity}</span>
                  <span>{(item.price_at_order * item.quantity).toFixed(2)} ₽</span>
                </li>
              ))}
            </ul>
            <div className="text-right font-bold mt-2">
              Итого: {total.toFixed(2)} ₽
            </div>
          </div>
        );
      })}
    </div>
  );
}