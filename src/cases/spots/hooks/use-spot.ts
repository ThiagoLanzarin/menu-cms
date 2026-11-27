import { useQuery } from '@tanstack/react-query'
import { useApiMutation } from '@/hooks/use-api-mutation'
import { SpotService } from '../services/spot.service'

export function useSpots() {
  return useQuery({
    queryKey: ['spots'],
    queryFn: SpotService.listAll,
  })
}

export function useSaveSpot() {
  return useApiMutation(SpotService.save, 'Mesa salva!', ['spots'])
}

export function useDeleteSpot() {
  return useApiMutation(SpotService.remove, 'Mesa excluída!', ['spots'])
}
