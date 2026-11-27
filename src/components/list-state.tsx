import type { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'

type ListStateProps = {
  isLoading: boolean
  isError: boolean
  isEmpty: boolean
  emptyMessage: string
  children: ReactNode
}

// Trata os 3 estados de qualquer tela de leitura: carregando, erro e lista vazia.
// Se estiver tudo certo, mostra o conteúdo (children).
export function ListState({ isLoading, isError, isEmpty, emptyMessage, children }: ListStateProps) {
  if (isLoading) {
    return (
      <p className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
        <Loader2 className="animate-spin" /> Carregando...
      </p>
    )
  }

  if (isError) {
    return (
      <p className="py-12 text-center text-destructive">
        Erro ao carregar os dados. Verifique se a API está rodando.
      </p>
    )
  }

  if (isEmpty) {
    return <p className="py-12 text-center text-muted-foreground">{emptyMessage}</p>
  }

  return children
}
