import { api } from '@/lib/axios'
import type { GuestCheckDTO } from '../dtos/guest-check.dto'

const ENDPOINT = '/guest-checks'

export const GuestCheckService = {
  // só as comandas com status OPENED (o filtro é feito no backend)
  async listOpened(): Promise<GuestCheckDTO[]> {
    const result = await api.get<GuestCheckDTO[]>(`${ENDPOINT}/opened`)
    return result.data
  },

  // comanda com os pedidos e os itens de cada pedido
  async findOne(id: string): Promise<GuestCheckDTO> {
    const result = await api.get<GuestCheckDTO>(`${ENDPOINT}/${id}`)
    return result.data
  },
}

// soma o total de todos os pedidos da comanda
export function getGuestCheckTotal(guestCheck: GuestCheckDTO) {
  return (guestCheck.orders ?? []).reduce((sum, order) => sum + Number(order.total), 0)
}
