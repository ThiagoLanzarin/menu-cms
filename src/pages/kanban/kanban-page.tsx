import type { DragEvent } from 'react'
import { ListState } from '@/components/list-state'
import { PageHeader } from '@/components/page-header'
import { OrderCard } from '@/cases/orders/components/order-card'
import { OrderStatusBadge } from '@/cases/orders/components/order-status-badge'
import { ORDER_STATUS_LABELS, type OrderStatus } from '@/cases/orders/dtos/order.dto'
import { useOrders, useUpdateOrderStatus } from '@/cases/orders/hooks/use-order'

// uma coluna para cada status: NEW, PREPARING, READY, DELIVERED
const COLUMNS = Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]

export function KanbanPage() {
  const { data: orders = [], isLoading, isError } = useOrders()
  const updateStatus = useUpdateOrderStatus()

  // ao soltar o cartão numa coluna, grava o novo status na API (useMutation)
  function handleDrop(event: DragEvent, status: OrderStatus) {
    const id = event.dataTransfer.getData('orderId')
    const order = orders.find((order) => order.id === id)

    if (order && order.status !== status) {
      updateStatus.mutate({ id, status })
    }
  }

  return (
    <>
      <PageHeader title="Kanban de pedidos" />

      <ListState isLoading={isLoading} isError={isError} isEmpty={orders.length === 0} emptyMessage="Nenhum pedido feito.">
        <div className="grid grid-cols-4 gap-4">
          {COLUMNS.map((status) => (
            <section
              key={status}
              onDragOver={(event) => event.preventDefault()} // necessário para permitir o "drop"
              onDrop={(event) => handleDrop(event, status)}
              className="flex min-h-96 flex-col gap-3 rounded-xl bg-muted p-3"
            >
              <OrderStatusBadge status={status} />

              {orders
                .filter((order) => order.status === status)
                .map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
            </section>
          ))}
        </div>
      </ListState>
    </>
  )
}
