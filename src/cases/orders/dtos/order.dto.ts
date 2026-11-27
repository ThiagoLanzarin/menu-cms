import type { ProductDTO } from '@/cases/products/dtos/product.dto'
import type { GuestCheckDTO } from '@/cases/guest-checks/dtos/guest-check.dto'

export type OrderStatus = 'NEW' | 'PREPARING' | 'READY' | 'DELIVERED'

// rótulo de cada status na interface (a ordem aqui também é a ordem das colunas do Kanban)
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  NEW: 'Novo',
  PREPARING: 'Em preparo',
  READY: 'Pronto',
  DELIVERED: 'Entregue',
}

export interface OrderItemDTO {
  id: string
  product: ProductDTO
  quantity: number
  price: number | string
  subtotal: number | string
}

export interface OrderDTO {
  id: string
  createdAt: string
  total: number | string
  status: OrderStatus
  items: OrderItemDTO[]
  guestCheck?: GuestCheckDTO // vem preenchido só na listagem geral de pedidos (Kanban)
}
