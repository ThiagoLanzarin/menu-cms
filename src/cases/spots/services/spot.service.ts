import { api } from '@/lib/axios'
import type { SpotDTO } from '../dtos/spot.dto'

const ENDPOINT = '/spots'

export const SpotService = {
  async listAll(): Promise<SpotDTO[]> {
    const result = await api.get<SpotDTO[]>(ENDPOINT)
    return result.data
  },

  // com id = edição (PATCH), sem id = cadastro (POST)
  async save({ id, ...spot }: SpotDTO): Promise<SpotDTO> {
    const result = id
      ? await api.patch<SpotDTO>(`${ENDPOINT}/${id}`, spot)
      : await api.post<SpotDTO>(ENDPOINT, spot)
    return result.data
  },

  async remove(id: string): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`)
  },
}
