import { api } from '@/lib/axios'
import type { CategoryDTO } from '../dtos/category.dto'

const ENDPOINT = '/categories'

export const CategoryService = {
  async listAll(): Promise<CategoryDTO[]> {
    const result = await api.get<CategoryDTO[]>(ENDPOINT)
    return result.data
  },

  // com id = edição (PATCH), sem id = cadastro (POST)
  async save({ id, ...category }: CategoryDTO): Promise<CategoryDTO> {
    const result = id
      ? await api.patch<CategoryDTO>(`${ENDPOINT}/${id}`, category)
      : await api.post<CategoryDTO>(ENDPOINT, category)
    return result.data
  },

  async remove(id: string): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`)
  },
}
