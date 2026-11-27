import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ListState } from '@/components/list-state'
import { PageHeader } from '@/components/page-header'
import { formatCurrency, formatDateTime, formatTime } from '@/lib/format'
import { useGuestCheck } from '@/cases/guest-checks/hooks/use-guest-check'
import { getGuestCheckTotal } from '@/cases/guest-checks/services/guest-check.service'
import { OrderStatusBadge } from '@/cases/orders/components/order-status-badge'
import { OrderStatusSelect } from '@/cases/orders/components/order-status-select'

export function GuestCheckDetailPage() {
  const { id = '' } = useParams()
  const { data: guestCheck, isLoading, isError } = useGuestCheck(id)
  const orders = guestCheck?.orders ?? []

  return (
    <>
      <PageHeader title={guestCheck ? `Comanda - ${guestCheck.spot.name}` : 'Comanda'}>
        <Button variant="outline" nativeButton={false} render={<Link to="/guest-checks" />}>
          <ArrowLeft /> Voltar
        </Button>
      </PageHeader>

      {guestCheck && (
        <p className="mb-6 text-muted-foreground">
          Aberta em {formatDateTime(guestCheck.createdAt)} · Total acumulado:{' '}
          <strong className="text-foreground">{formatCurrency(getGuestCheckTotal(guestCheck))}</strong>
        </p>
      )}

      <ListState
        isLoading={isLoading}
        isError={isError}
        isEmpty={orders.length === 0}
        emptyMessage="Esta comanda ainda não tem pedidos."
      >
        <div className="flex flex-col gap-6">
          {orders.map((order, index) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  Pedido {index + 1} · {formatTime(order.createdAt)}
                  <OrderStatusBadge status={order.status} />
                </CardTitle>
                <OrderStatusSelect order={order} />
              </CardHeader>

              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produto</TableHead>
                      <TableHead>Quantidade</TableHead>
                      <TableHead>Preço unitário</TableHead>
                      <TableHead className="text-right">Subtotal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {order.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.product.name}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{formatCurrency(item.price)}</TableCell>
                        <TableCell className="text-right">{formatCurrency(item.subtotal)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>

              <CardFooter className="justify-end font-semibold">Total do pedido: {formatCurrency(order.total)}</CardFooter>
            </Card>
          ))}
        </div>
      </ListState>
    </>
  )
}
