import { Toaster as Sonner, type ToasterProps } from "sonner"

// Versão simplificada do componente do shadcn: o CMS usa só o tema claro,
// então não precisamos da dependência next-themes.
const Toaster = (props: ToasterProps) => {
  return <Sonner theme="light" richColors position="top-right" {...props} />
}

export { Toaster }
