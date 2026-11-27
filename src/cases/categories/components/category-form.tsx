import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { CategoryDTO } from '../dtos/category.dto'
import { useSaveCategory } from '../hooks/use-category'

type CategoryFormProps = {
  category: CategoryDTO
  onClose: () => void
}

export function CategoryForm({ category, onClose }: CategoryFormProps) {
  const [form, setForm] = useState(category)
  const saveCategory = useSaveCategory()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (!form.name.trim()) {
      return toast.error('Informe o nome da categoria.')
    }

    saveCategory.mutate({ ...form, icon: form.icon || null }, { onSuccess: onClose })
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{category.id ? 'Editar categoria' : 'Nova categoria'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Nome *</Label>
            <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="icon">URL do ícone</Label>
            <Input id="icon" value={form.icon ?? ''} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="displayOrder">Ordem de exibição</Label>
            <Input
              id="displayOrder"
              type="number"
              min={0}
              value={form.displayOrder}
              onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
            />
          </div>

          <Label className="flex items-center gap-2">
            <Checkbox checked={form.active} onCheckedChange={(checked) => setForm({ ...form, active: checked })} />
            Ativa
          </Label>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saveCategory.isPending}>
              {saveCategory.isPending ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
