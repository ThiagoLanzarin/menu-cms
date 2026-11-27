import { useQuery } from '@tanstack/react-query'
import { useApiMutation } from '@/hooks/use-api-mutation'
import { ProductService } from '../services/product.service'

export function useProducts(categoryId?: string) {
  return useQuery({
    queryKey: ['products', categoryId],
    queryFn: () => ProductService.listAll(categoryId),
  })
}

export function useSaveProduct() {
  return useApiMutation(ProductService.save, 'Produto salvo!', ['products'])
}

export function useDeleteProduct() {
  return useApiMutation(ProductService.remove, 'Produto excluído!', ['products'])
}
