import React from 'react';
import { Box, Pagination, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/GridLegacy';

import type { Character } from '../types/character';
import { CharacterCard } from './CharacterCard';

interface CharacterListProps {
  characters: Character[];
  isLoading: boolean;
  error: boolean;
  page: number;
  totalPages: number;
  onPageChange: (event: React.ChangeEvent<unknown>, value: number) => void;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onCharacterClick: (character: Character) => void;
}

export const CharacterList = ({
  characters,
  isLoading,
  error,
  page,
  totalPages,
  favorites,
  onPageChange,
  onToggleFavorite,
  onCharacterClick
}: CharacterListProps) => {

  if (isLoading) {
    return <Box sx={{ textAlign: 'center', py: 4 }}>Cargando personajes...</Box>;
  }

  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No se encontraron personajes.
        </Typography>
      </Box>
    )
  }

  if (!characters || characters.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          Sin personajes favoritos.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', m: 0 }}>
      <Grid container spacing={2}>
        {characters.map((character) => {
          const isFavorite = favorites.includes(character.id);

          return (
            <Grid
              item
              key={character.id}
              xs={12}
              sm={6}
              md={3}
            >
              <CharacterCard
                character={character}
                isFavorite={isFavorite}
                onToggleFavorite={onToggleFavorite}
                onClick={onCharacterClick}
              />
            </Grid>
          );
        })}
      </Grid>

      {/* Sección de PAGINACIÓN: */}
      <Stack spacing={2} alignItems="center" sx={{ mt: 4, mb: 2 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={onPageChange}
          color="primary"
          shape="rounded"
          size="medium"
          showFirstButton
          showLastButton
        />
      </Stack>
    </Box>
  );
};