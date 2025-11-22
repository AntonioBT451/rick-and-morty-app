import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface FavoriteState {
    favoritesIds: number[];
}

const initialState: FavoriteState = {
    favoritesIds: [],
}

export const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<number>) => {
            const characterId = action.payload;

            if (!state.favoritesIds.includes(characterId)) {
                state.favoritesIds.push(characterId);
            }
        },

        removeFavorite: (state, action: PayloadAction<number>) => {
            const characterId = action.payload;
            state.favoritesIds = state.favoritesIds.filter(id => id !== characterId);
        }
    }
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;