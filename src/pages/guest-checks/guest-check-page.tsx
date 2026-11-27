import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ListState } from '@/components/list-state'
import { PageHeader } from '@/components/page-header'
import { formatCurrency, formatDateTime } from '@/lib/format'
import { useOpenedGuestChecks } from '@/cases/guest-checks/hooks/use-guest-check'
import { getGuestCheckTotal } from '@/cases/guest-checks/services/guest-check.service'

// Comandas só são lidas: o backend abre a comanda sozinho no primeiro pedido da mesa
export function GuestCheckPage() {
  const { data: guestChecks = [], isLoading, isError } = useOpenedGuestChecks()

  return (
    <>
      <PageHeader title="Comandas em aberto" />

      <ListState
        isLoading={isLoading}
        isError={isError}
        isEmpty={guestChecks.length === 0}
        emptyMessage="Nenhuma comanda em aberto."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mesa</TableHead>
              <TableHead>Aberta em</TableHead>
              <TableHead>Pedidos</TableHead>
              <TableHead>Total</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {guestChecks.map((guestCheck) => (
              <TableRow key={guestCheck.id}>
                <TableCell className="font-medium">{guestCheck.spot.name}</TableCell>
                <TableCell>{formatDateTime(guestCheck.createdAt)}</TableCell>
                <TableCell>{guestCheck.orders?.length ?? 0}</TableCell>
                <TableCell className="font-semibold">{formatCurrency(getGuestCheckTotal(guestCheck))}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" nativeButton={false} render={<Link to={`/guest-checks/${guestCheck.id}`} />}>
                    <Eye /> Ver pedidos
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ListState>
    </>
  )
}
