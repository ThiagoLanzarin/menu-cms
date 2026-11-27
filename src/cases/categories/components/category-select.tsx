import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCategories } from '../hooks/use-category'

type CategorySelectProps = {
  value: string | null
  onChange: (categoryId: string | null) => void
  emptyLabel: string // texto da opção "nenhuma" (ex.: "Todas as categorias")
}

// Select de categorias alimentado pela API (usado no filtro e no formulário de produto)
export function CategorySelect({ value, onChange, emptyLabel }: CategorySelectProps) {
  const { data: categories = [] } = useCategories()

  const items = [
    { value: null, label: emptyLabel },
    ...categories.map((category) => ({ value: category.id!, label: category.name })),
  ]

  return (
    <Select items={items} value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value ?? 'empty'} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
