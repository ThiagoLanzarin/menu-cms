import { formatTime } from '@/lib/format'
import type { OrderDTO } from '../dtos/order.dto'

// Cartão do Kanban: mesa, horário e itens do pedido.
// draggable + onDragStart = API nativa de arrastar e soltar do HTML5.
export function OrderCard({ order }: { order: OrderDTO }) {
  return (
    <div
      draggable
      onDragStart={(event) => event.dataTransfer.setData('orderId', order.id)}
      className="cursor-grab rounded-lg border bg-white p-3 shadow-sm active:cursor-grabbing"
    >
      <div className="mb-2 flex justify-between font-semibold">
        <span>{order.guestCheck?.spot.name}</span>
        <span className="text-sm text-muted-foreground">{formatTime(order.createdAt)}</span>
      </div>

      <ul className="text-sm">
        {order.items.map((item) => (
          <li key={item.id}>
            {item.quantity}x {item.product.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
