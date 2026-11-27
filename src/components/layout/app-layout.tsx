import { NavLink, Outlet } from 'react-router-dom'
import { ClipboardList, Columns3, LayoutGrid, MapPin, Package } from 'lucide-react'
import { cn } from '@/lib/utils'

const menu = [
  { to: '/categories', label: 'Categorias', icon: LayoutGrid },
  { to: '/products', label: 'Produtos', icon: Package },
  { to: '/spots', label: 'Mesas', icon: MapPin },
  { to: '/guest-checks', label: 'Comandas', icon: ClipboardList },
  { to: '/kanban', label: 'Kanban', icon: Columns3 },
]

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 bg-brand p-4 text-brand-foreground">
        <h2 className="mb-6 px-3 text-xl font-bold">Menu CMS</h2>

        <nav className="flex flex-col gap-1">
          {menu.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn('flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10', isActive && 'bg-white/20 font-semibold')
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}
