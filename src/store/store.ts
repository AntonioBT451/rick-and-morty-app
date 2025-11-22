import { configureStore } from '@reduxjs/toolkit';
import { favoritesSlice } from './slices/favoritesSlice';
import { rickAndMortyApi } from '../services/rickAndMortyApi';
import { searchSlice } from './slices/searchSlice';

export const store = configureStore({
    reducer: {
        favorites: favoritesSlice.reducer,
        searchCharacter: searchSlice.reducer,
        [rickAndMortyApi.reducerPath]: rickAndMortyApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(rickAndMortyApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;