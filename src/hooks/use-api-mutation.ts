import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { toast } from 'sonner'

// Hook genérico usado por todas as gravações (cadastrar, editar, excluir, alterar status).
// Depois do sucesso: invalida as consultas afetadas (a tela busca o dado novo) e mostra um toast.
export function useApiMutation<TData>(
  mutationFn: (data: TData) => Promise<unknown>,
  successMessage: string,
  queryKeys: string[],
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryKeys.forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }))
      toast.success(successMessage)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error) && error.response?.data?.message) {
    return `Erro: ${error.response.data.message}`
  }
  return 'Não foi possível concluir a operação.'
}
