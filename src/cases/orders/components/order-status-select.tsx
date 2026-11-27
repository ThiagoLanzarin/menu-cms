import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ORDER_STATUS_LABELS, type OrderDTO, type OrderStatus } from '../dtos/order.dto'
import { useUpdateOrderStatus } from '../hooks/use-order'

// Select que grava o novo status do pedido na API assim que o usuário escolhe
export function OrderStatusSelect({ order }: { order: OrderDTO }) {
  const updateStatus = useUpdateOrderStatus()

  return (
    <Select
      items={ORDER_STATUS_LABELS}
      value={order.status}
      onValueChange={(status) => updateStatus.mutate({ id: order.id, status: status as OrderStatus })}
      disabled={updateStatus.isPending}
    >
      <SelectTrigger className="w-36">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(ORDER_STATUS_LABELS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
