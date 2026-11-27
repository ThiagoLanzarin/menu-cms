import { useState } from 'react'
import { Pencil, Plus, Utensils } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDelete } from '@/components/confirm-delete'
import { ListState } from '@/components/list-state'
import { PageHeader } from '@/components/page-header'
import { CategoryForm } from '@/cases/categories/components/category-form'
import type { CategoryDTO } from '@/cases/categories/dtos/category.dto'
import { useCategories, useDeleteCategory } from '@/cases/categories/hooks/use-category'

const NEW_CATEGORY: CategoryDTO = { name: '', icon: '', displayOrder: 0, active: true }

export function CategoryPage() {
  const { data: categories = [], isLoading, isError } = useCategories()
  const deleteCategory = useDeleteCategory()

  // null = formulário fechado; objeto = formulário aberto com esses dados
  const [editing, setEditing] = useState<CategoryDTO | null>(null)

  return (
    <>
      <PageHeader title="Categorias">
        <Button onClick={() => setEditing(NEW_CATEGORY)}>
          <Plus /> Nova categoria
        </Button>
      </PageHeader>

      <ListState
        isLoading={isLoading}
        isError={isError}
        isEmpty={categories.length === 0}
        emptyMessage="Nenhuma categoria cadastrada."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ícone</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Ordem</TableHead>
              <TableHead>Situação</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>
                  {category.icon ? <img src={category.icon} className="size-8" /> : <Utensils className="size-6" />}
                </TableCell>
                <TableCell className="font-medium">{category.name}</TableCell>
                <TableCell>{category.displayOrder}</TableCell>
                <TableCell>
                  <Badge variant={category.active ? 'secondary' : 'outline'}>
                    {category.active ? 'Ativa' : 'Inativa'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" title="Editar" onClick={() => setEditing(category)}>
                    <Pencil />
                  </Button>
                  <ConfirmDelete
                    description={`Deseja excluir a categoria "${category.name}"?`}
                    onConfirm={() => deleteCategory.mutate(category.id!)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ListState>

      {editing && <CategoryForm category={editing} onClose={() => setEditing(null)} />}
    </>
  )
}
