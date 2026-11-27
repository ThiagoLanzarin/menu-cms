import { useQuery } from '@tanstack/react-query'
import { useApiMutation } from '@/hooks/use-api-mutation'
import { CategoryService } from '../services/category.service'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: CategoryService.listAll,
  })
}

export function useSaveCategory() {
  return useApiMutation(CategoryService.save, 'Categoria salva!', ['categories'])
}

export function useDeleteCategory() {
  // produtos mostram o nome da categoria, então também recarregamos 'products'
  return useApiMutation(CategoryService.remove, 'Categoria excluída!', ['categories', 'products'])
}
