import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CategorySelect } from '@/cases/categories/components/category-select'
import type { ProductDTO } from '../dtos/product.dto'
import { useSaveProduct } from '../hooks/use-product'

type ProductFormProps = {
  product: ProductDTO
  onClose: () => void
}

export function ProductForm({ product, onClose }: ProductFormProps) {
  // ao editar, o produto vem com "category"; o formulário trabalha com o categoryId
  const [form, setForm] = useState({ ...product, categoryId: product.category?.id ?? null })
  const saveProduct = useSaveProduct()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (!form.name.trim()) {
      return toast.error('Informe o nome do produto.')
    }
    if (!(Number(form.price) > 0)) {
      return toast.error('O preço deve ser maior que zero.')
    }

    saveProduct.mutate(
      { ...form, price: Number(form.price), picture: form.picture || null },
      { onSuccess: onClose },
    )
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{product.id ? 'Editar produto' : 'Novo produto'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Nome *</Label>
            <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={form.description ?? ''}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="price">Preço (R$) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Categoria</Label>
              <CategorySelect
                value={form.categoryId}
                onChange={(categoryId) => setForm({ ...form, categoryId })}
                emptyLabel="Sem categoria"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="picture">URL da imagem</Label>
            <Input id="picture" value={form.picture ?? ''} onChange={(e) => setForm({ ...form, picture: e.target.value })} />
          </div>

          <div className="flex gap-6">
            <Label className="flex items-center gap-2">
              <Checkbox checked={form.vegetarian} onCheckedChange={(checked) => setForm({ ...form, vegetarian: checked })} />
              Vegetariano
            </Label>
            <Label className="flex items-center gap-2">
              <Checkbox checked={form.isNew} onCheckedChange={(checked) => setForm({ ...form, isNew: checked })} />
              Novidade
            </Label>
            <Label className="flex items-center gap-2">
              <Checkbox checked={form.active} onCheckedChange={(checked) => setForm({ ...form, active: checked })} />
              Ativo
            </Label>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saveProduct.isPending}>
              {saveProduct.isPending ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
