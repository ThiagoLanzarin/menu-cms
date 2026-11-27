import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { SpotDTO } from '../dtos/spot.dto'
import { useSaveSpot } from '../hooks/use-spot'

type SpotFormProps = {
  spot: SpotDTO
  onClose: () => void
}

export function SpotForm({ spot, onClose }: SpotFormProps) {
  const [form, setForm] = useState(spot)
  const saveSpot = useSaveSpot()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (!form.name.trim()) {
      return toast.error('Informe o nome da mesa.')
    }

    saveSpot.mutate(form, { onSuccess: onClose })
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{spot.id ? 'Editar mesa' : 'Nova mesa'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Nome *</Label>
            <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>

          <Label className="flex items-center gap-2">
            <Checkbox checked={form.active} onCheckedChange={(checked) => setForm({ ...form, active: checked })} />
            Ativa
          </Label>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saveSpot.isPending}>
              {saveSpot.isPending ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
