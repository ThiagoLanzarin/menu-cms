export interface CategoryDTO {
  id?: string // opcional: categoria nova ainda não tem id
  name: string
  icon?: string | null
  displayOrder: number
  active: boolean
}
