import type { CategoryDTO } from '@/cases/categories/dtos/category.dto'

export interface ProductDTO {
  id?: string
  name: string
  description?: string | null
  price: number | string // a API devolve numeric como string ("28.90")
  picture?: string | null
  active: boolean
  vegetarian: boolean
  isNew: boolean
  category?: CategoryDTO | null // vem da API (leitura)
  categoryId?: string | null // vai para a API (gravação)
}
