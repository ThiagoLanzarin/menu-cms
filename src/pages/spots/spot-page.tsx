import { useState } from 'react'
import { Pencil, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDelete } from '@/components/confirm-delete'
import { ListState } from '@/components/list-state'
import { PageHeader } from '@/components/page-header'
import { SpotForm } from '@/cases/spots/components/spot-form'
import type { SpotDTO } from '@/cases/spots/dtos/spot.dto'
import { useDeleteSpot, useSpots } from '@/cases/spots/hooks/use-spot'

const NEW_SPOT: SpotDTO = { name: '', active: true }

export function SpotPage() {
  const { data: spots = [], isLoading, isError } = useSpots()
  const deleteSpot = useDeleteSpot()
  const [editing, setEditing] = useState<SpotDTO | null>(null)

  return (
    <>
      <PageHeader title="Mesas">
        <Button onClick={() => setEditing(NEW_SPOT)}>
          <Plus /> Nova mesa
        </Button>
      </PageHeader>

      <ListState isLoading={isLoading} isError={isError} isEmpty={spots.length === 0} emptyMessage="Nenhuma mesa cadastrada.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Situação</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {spots.map((spot) => (
              <TableRow key={spot.id}>
                <TableCell className="font-medium">{spot.name}</TableCell>
                <TableCell>
                  <Badge variant={spot.active ? 'secondary' : 'outline'}>{spot.active ? 'Ativa' : 'Inativa'}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" title="Editar" onClick={() => setEditing(spot)}>
                    <Pencil />
                  </Button>
                  <ConfirmDelete
                    description={`Deseja excluir a mesa "${spot.name}"?`}
                    onConfirm={() => deleteSpot.mutate(spot.id!)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ListState>

      {editing && <SpotForm spot={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
