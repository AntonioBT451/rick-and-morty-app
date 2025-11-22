# Rick and Morty App

Aplicación React + TypeScript creada con Vite que consume la API pública de Rick and Morty y permite listar personajes, marcarlos como favoritos y ver detalles en un modal.

## Características
- Listado paginado de personajes.
- Búsqueda con debounce.
- Favoritos persistidos en Redux (IDs).
- Visualización de detalles en modal.
- Tema MUI (Dark / "Dracula").

## Ejecutar localmente

Instalar dependencias:
```sh
npm install
```

Modo desarrollo:
```sh
npm run dev
```

Build de producción:
```sh
npm run build
```

Previsualizar build:
```sh
npm run preview
```

Lint:
```sh
npm run lint
```

## Rutas principales
- /homePage — página principal (lista).
- /favorites — página de favoritos.

Definidas en: [src/App.tsx](src/App.tsx)

## Estructura relevante
- Configuración y entrada:
  - [package.json](package.json)
  - [vite.config.ts](vite.config.ts)
  - [index.html](index.html)
  - Punto de entrada: [src/main.tsx](src/main.tsx)

- Estado y API:
  - Store: [src/store/store.ts](src/store/store.ts)
  - Slice favoritos: [src/store/slices/favoritesSlice.ts](src/store/slices/favoritesSlice.ts)
  - Slice búsqueda: [src/store/slices/searchSlice.ts](src/store/slices/searchSlice.ts)
  - API RTK Query: [src/services/rickAndMortyApi.ts](src/services/rickAndMortyApi.ts) — hooks: [`useGetCharactersQuery`](src/services/rickAndMortyApi.ts), [`useGetCharactersByIdsQuery`](src/services/rickAndMortyApi.ts)

- Lógica y hooks:
  - Lógica principal de UI/data: [src/hooks/useCharactersLogic.ts](src/hooks/useCharactersLogic.ts)
  - Hooks typed: [src/store/hooks/hooks.ts](src/store/hooks/hooks.ts)

- Layout y componentes:
  - Layout: [src/layout/LayoutApp.tsx](src/layout/LayoutApp.tsx)
  - Barra superior: [src/components/CustomAppBar.tsx](src/components/CustomAppBar.tsx)
  - Home bar (búsqueda): [src/components/HomeBar.tsx](src/components/HomeBar.tsx)
  - Favorites bar: [src/components/FavoritesBar.tsx](src/components/FavoritesBar.tsx)
  - Lista de personajes: [src/components/CharacterList.tsx](src/components/CharacterList.tsx)
  - Card de personaje: [src/components/CharacterCard.tsx](src/components/CharacterCard.tsx)
  - Modal detalle: [src/components/CharacterModal.tsx](src/components/CharacterModal.tsx)
  - Título/branding: [src/components/Title.tsx](src/components/Title.tsx)

- Tema:
  - Tema MUI: [src/theme/Theme.ts](src/theme/Theme.ts)

- Tipos:
  - Definición de personaje: [src/types/character.ts](src/types/character.ts)

## Notas de implementación
- RTK Query: la API está definida en [src/services/rickAndMortyApi.ts](src/services/rickAndMortyApi.ts). Usar los hooks exportados para fetching y caching.
- El hook [`useCharactersLogic`](src/hooks/useCharactersLogic.ts) orquesta la paginación, búsqueda y favoritos.
- Los favoritos se guardan como un array de IDs en el slice [src/store/slices/favoritesSlice.ts](src/store/slices/favoritesSlice.ts).
- Tema y estilos están centralizados en [src/theme/Theme.ts](src/theme/Theme.ts) usando MUI v7.

## Advertencias / TODOs
- Revisar rutas en [src/App.tsx](src/App.tsx) (mayor/minúsculas en la ruta por defecto).
- Actualmente los favoritos almacenan solo IDs; si se desea persistencia entre sesiones, agregar middleware/persistencia.
- Validar manejo de errores y mensajes UX al fallar la API.

## Contribuir
1. Crear branch feature/...
2. Abrir PR con descripción y screenshots si aplica.
3. Asegurar lint y build passing.

---- 

Archivos principales: [src/main.tsx](src/main.tsx), [src/App.tsx](src/App.tsx), [src/services/rickAndMortyApi.ts](src/services/rickAndMortyApi.ts), [src/store/store.ts](src/store/store.ts), [src/hooks/useCharactersLogic.ts](src/hooks/useCharactersLogic.ts)