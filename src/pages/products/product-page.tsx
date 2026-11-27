import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ImageOff, Pencil, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDelete } from '@/components/confirm-delete'
import { ListState } from '@/components/list-state'
import { PageHeader } from '@/components/page-header'
import { formatCurrency } from '@/lib/format'
import { CategorySelect } from '@/cases/categories/components/category-select'
import { ProductForm } from '@/cases/products/components/product-form'
import type { ProductDTO } from '@/cases/products/dtos/product.dto'
import { useDeleteProduct, useProducts } from '@/cases/products/hooks/use-product'

const NEW_PRODUCT: ProductDTO = {
  name: '',
  description: '',
  price: '',
  picture: '',
  active: true,
  vegetarian: false,
  isNew: false,
}

export function ProductPage() {
  // o filtro fica na URL (?categoryId=...), igual ao menu-frontend
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryId = searchParams.get('categoryId')

  const { data: products = [], isLoading, isError } = useProducts(categoryId ?? undefined)
  const deleteProduct = useDeleteProduct()
  const [editing, setEditing] = useState<ProductDTO | null>(null)

  function handleFilter(id: string | null) {
    setSearchParams(id ? { categoryId: id } : {})
  }

  return (
    <>
      <PageHeader title="Produtos">
        <div className="w-56">
          <CategorySelect value={categoryId} onChange={handleFilter} emptyLabel="Todas as categorias" />
        </div>
        <Button onClick={() => setEditing(NEW_PRODUCT)}>
          <Plus /> Novo produto
        </Button>
      </PageHeader>

      <ListState
        isLoading={isLoading}
        isError={isError}
        isEmpty={products.length === 0}
        emptyMessage="Nenhum produto encontrado."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Imagem</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Indicadores</TableHead>
              <TableHead>Situação</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  {product.picture ? (
                    <img src={product.picture} alt={product.name} className="size-12 rounded-md object-cover" />
                  ) : (
                    <ImageOff className="size-6 text-muted-foreground" />
                  )}
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.category?.name ?? '—'}</TableCell>
                <TableCell>{formatCurrency(product.price)}</TableCell>
                <TableCell className="space-x-1">
                  {product.vegetarian && <Badge className="bg-green-600 text-white">Vegetariano</Badge>}
                  {product.isNew && <Badge>Novidade</Badge>}
                </TableCell>
                <TableCell>
                  <Badge variant={product.active ? 'secondary' : 'outline'}>
                    {product.active ? 'Ativo' : 'Inativo'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" title="Editar" onClick={() => setEditing(product)}>
                    <Pencil />
                  </Button>
                  <ConfirmDelete
                    description={`Deseja excluir o produto "${product.name}"?`}
                    onConfirm={() => deleteProduct.mutate(product.id!)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ListState>

      {editing && <ProductForm product={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
