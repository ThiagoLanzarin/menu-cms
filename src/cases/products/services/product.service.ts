import { api } from '@/lib/axios'
import type { ProductDTO } from '../dtos/product.dto'

const ENDPOINT = '/products'

export const ProductService = {
  async listAll(categoryId?: string): Promise<ProductDTO[]> {
    const result = await api.get<ProductDTO[]>(ENDPOINT, {
      params: categoryId ? { categoryId } : undefined,
    })
    return result.data
  },

  // com id = edição (PATCH), sem id = cadastro (POST)
  // "category" fica de fora: para gravar, a API espera só o categoryId
  async save({ id, category, ...product }: ProductDTO): Promise<ProductDTO> {
    const result = id
      ? await api.patch<ProductDTO>(`${ENDPOINT}/${id}`, product)
      : await api.post<ProductDTO>(ENDPOINT, product)
    return result.data
  },

  async remove(id: string): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`)
  },
}
