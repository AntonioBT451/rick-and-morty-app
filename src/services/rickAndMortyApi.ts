import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Character, CharactersResponse } from "../types/character";

export const rickAndMortyApi = createApi({
    reducerPath: 'rickAndMortyApi',

    baseQuery: fetchBaseQuery({
        baseUrl: 'https://rickandmortyapi.com/api',
    }),

    endpoints: (builder) => ({
        getCharacters: builder.query<CharactersResponse, { page?: number; name?: string }>({
            query: ({ page = 1, name = '' } = {}) => {
                const nameParam = name ? `&name=${name}` : '';
                return `/character/?page=${page}${nameParam}`;
            },
        }),

        getCharactersByIds: builder.query<Character[], number[]>({
            query: (ids: number[]) => `/character/${ids.join(',')}`,
            transformResponse: (response: any): Character[] => {
                if (Array.isArray(response)) return response;
                return [response];
            }
        }),
    }),

});

export const { useGetCharactersQuery, useGetCharactersByIdsQuery } = rickAndMortyApi;
