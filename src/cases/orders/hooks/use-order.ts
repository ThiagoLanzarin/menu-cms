import { useQuery } from '@tanstack/react-query'
import { useApiMutation } from '@/hooks/use-api-mutation'
import { OrderService } from '../services/order.service'

export function useOrders() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: OrderService.listAll,
  })
}

export function useUpdateOrderStatus() {
  // o status aparece no Kanban ('orders') e no detalhe da comanda ('guest-checks')
  return useApiMutation(OrderService.updateStatus, 'Status do pedido alterado!', ['orders', 'guest-checks'])
}
