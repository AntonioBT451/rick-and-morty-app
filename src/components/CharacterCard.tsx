import React from 'react';
import { 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  IconButton, 
  Box 
} from '@mui/material';

import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

import type { Character } from '../types/character';

interface CharacterCardProps {
  character: Character;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClick: (character: Character) => void;
}

export const CharacterCard = ({ 
  character, 
  isFavorite, 
  onToggleFavorite, 
  onClick 
}: CharacterCardProps) => {
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    onToggleFavorite(character.id);
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        transition: 'transform 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
        }
      }}
      onClick={() => onClick(character)}
    >
      {/* Imagen del personaje */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          image={character.image}
          alt={character.name}
          sx={{
            width: '100%',
            height: 'auto',
            aspectRatio: '1/1',
            objectFit: 'cover'
          }}
        />
      </Box>

      {/* Contenido inferior: Nombre y Botón de Favorito */}
      <CardContent 
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '12px 16px !important',
        }}
      >
        {/* Nombre del personaje */}
        <Typography 
          variant="subtitle1" 
          component="h3" 
          sx={{ 
            fontWeight: 'bold', 
            fontSize: '0.95rem',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: '80%'
          }}
        >
          {character.name}
        </Typography>

        {/* Botón de Favorito */}
        <IconButton 
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? "Eliminar de favoritos" : "Añadir a favoritos"}
          size="small"
          sx={{ 
            color: isFavorite ? 'primary.main' : 'action.disabled',
            backgroundColor: isFavorite ? 'rgba(25, 118, 210, 0.04)' : 'transparent',
            '&:hover': {
              backgroundColor: 'rgba(25, 118, 210, 0.1)',
            }
          }}
        >
          {isFavorite ? <StarIcon /> : <StarBorderIcon />}
        </IconButton>
      </CardContent>
    </Card>
  );
};