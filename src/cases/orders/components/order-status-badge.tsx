import { Badge } from '@/components/ui/badge'
import { ORDER_STATUS_LABELS, type OrderStatus } from '../dtos/order.dto'

// uma cor para cada status
const STATUS_COLORS: Record<OrderStatus, string> = {
  NEW: 'bg-blue-600 text-white',
  PREPARING: 'bg-amber-500 text-white',
  READY: 'bg-green-600 text-white',
  DELIVERED: 'bg-gray-500 text-white',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge className={STATUS_COLORS[status]}>{ORDER_STATUS_LABELS[status]}</Badge>
}
