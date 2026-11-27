# Menu CMS

CMS (painel administrativo) do Cardápio Digital. A equipe do restaurante usa para gerenciar
**categorias, produtos e mesas**, acompanhar as **comandas em aberto** e alterar o **status dos pedidos**
(inclusive por um **Kanban** com arrastar e soltar).

Todos os dados vêm da API NestJS do projeto [menu-backend](https://github.com/ThiagoLanzarin/menu-backend).
Nenhum dado fica fixo no código.

## Stack

Vite · React · Tailwind CSS · shadcn/ui · Axios · TanStack Query

## Como executar

1. Suba o backend (`menu-backend`) com `npm run start:dev` (porta 3000).
2. No CMS:

```bash
cp .env.example .env   # ajuste VITE_API_URL se a API não estiver em http://localhost:3000
npm install
npm run dev
```

## Variáveis de ambiente

| Variável       | Descrição                    | Exemplo                 |
| -------------- | ---------------------------- | ----------------------- |
| `VITE_API_URL` | Endereço base da API NestJS  | `http://localhost:3000` |

## Organização do código

Mesma estrutura do `menu-frontend`, separada por domínio (`cases`):

```
src/
├── cases/                 # um diretório por domínio
│   ├── categories/        # dtos/ services/ hooks/ components/
│   ├── products/
│   ├── spots/
│   ├── guest-checks/
│   └── orders/
├── components/
│   ├── layout/            # layout com o menu lateral
│   ├── ui/                # componentes do shadcn/ui
│   ├── list-state.tsx     # estados de carregando / erro / lista vazia
│   ├── confirm-delete.tsx # diálogo de confirmação de exclusão
│   └── page-header.tsx
├── hooks/
│   └── use-api-mutation.ts # useMutation + invalidateQueries + toast
├── lib/
│   ├── axios.ts           # instância única do Axios (baseURL = VITE_API_URL)
│   └── format.ts          # moeda (R$) e datas
└── pages/                 # uma página por rota
```

Fluxo dos dados: **API → Service (Axios) → Hook (useQuery / useMutation) → Componente**.

## Telas

| Rota                | Tela                                                                    |
| ------------------- | ----------------------------------------------------------------------- |
| `/categories`       | CRUD de categorias (nome, ícone, ordem de exibição, situação)           |
| `/products`         | CRUD de produtos + filtro por categoria (`?categoryId=`)                |
| `/spots`            | CRUD de mesas                                                           |
| `/guest-checks`     | Comandas em aberto (mesa, data de abertura, total acumulado)            |
| `/guest-checks/:id` | Pedidos da comanda, itens, total e alteração de status                  |
| `/kanban`           | Kanban de pedidos (bônus): arrastar o cartão grava o novo status na API |

## Decisões técnicas

- **Um hook genérico para as gravações (`useApiMutation`)**: todo cadastro, edição, exclusão e alteração de
  status precisa fazer as mesmas três coisas: chamar a API, invalidar as consultas afetadas e mostrar um toast.
  Esse hook concentra isso num lugar só, e cada domínio só informa a função da service, a mensagem e as queryKeys.
- **Um `save` por service**: se o objeto tem `id`, faz `PATCH` (edição); se não tem, faz `POST` (cadastro).
  Assim o mesmo formulário serve para cadastrar e editar.
- **Kanban com o drag and drop nativo do HTML5** (`draggable`, `onDragStart`, `onDragOver`, `onDrop`), sem
  biblioteca extra: para mover cartões entre 4 colunas, a API do navegador basta e o código fica pequeno.
- **Filtro de produtos na URL** (`useSearchParams`), igual ao `menu-frontend`: o filtro continua aplicado ao
  recarregar a página.

## Dependências além da stack obrigatória

| Dependência                                        | Por quê                                                                                         |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `react-router-dom`                                 | Rotas e menu de navegação entre as áreas do CMS (a mesma usada no `menu-frontend`).             |
| `sonner`                                           | Toast de sucesso/erro. É a biblioteca que o próprio componente `Sonner` do shadcn/ui usa.        |
| `lucide-react`                                     | Ícones. É a biblioteca de ícones padrão do shadcn/ui.                                            |
| `@base-ui/react`, `class-variance-authority`, `cn`, `tw-animate-css` | Instaladas pelo shadcn/ui: são a base dos componentes de interface.            |
| `@fontsource-variable/*`                           | Fontes do projeto, herdadas do `menu-frontend`.                                                 |

## Ajustes feitos no backend

Para atender aos requisitos do CMS, o `menu-backend` recebeu os seguintes ajustes:

- `Category`: campo `displayOrder` (ordem de exibição); o ícone passou a ser editável.
- `Product`: campos `vegetarian` e `isNew`; a listagem passou a trazer também os produtos inativos.
- `GuestCheck`: rotas `GET /guest-checks/opened` (comandas abertas com seus pedidos) e `GET /guest-checks/:id`
  (comanda com pedidos, itens e produtos).
- `Order`: status `DELIVERED` (antes era `DELIVERY`), transições livres entre status, e `GET /orders`
  passou a trazer a mesa e os itens (usado no Kanban).
- `created_at` de comandas e pedidos com fuso horário (`timestamptz`), para o horário aparecer certo.
