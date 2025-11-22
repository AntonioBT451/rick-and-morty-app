import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  Typography, 
  Box, 
  Button, 
  Stack,
  Fade
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import type { Character } from '../types/character';

interface CharacterModalProps {
  open: boolean;
  onClose: () => void;
  character: Character | null;
}

// Etiquetas de colores (Pills)
const InfoPill: React.FC<{ 
  label: string; 
  value: string; 
  bgColor: string; 
}> = ({ label, value, bgColor }) => (
  <Box
    sx={{
      backgroundColor: bgColor,
      borderRadius: '20px',
      padding: '8px 16px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      minWidth: '140px'
    }}
  >
    <Typography variant="body2" component="span" sx={{ color: '#000' }}>
      <Box component="span" sx={{ fontWeight: 'bold' }}>{label}:</Box> {value}
    </Typography>
  </Box>
);

export const CharacterModal = ({ 
  open, 
  onClose, 
  character 
}: CharacterModalProps) => {
  if (!character) return null;

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '24px',
          padding: 0
        }
      }}
      TransitionComponent={Fade}
    >
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        
        {/* Botón CERRAR */}
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <Button
            onClick={onClose}
            endIcon={<CloseIcon />}
            sx={{
              backgroundColor: '#ffebee',
              color: '#d32f2f',
              fontWeight: 'bold',
              borderRadius: '8px',
              padding: '6px 16px',
              textTransform: 'uppercase',
              boxShadow: 'none',
              '&:hover': {
                backgroundColor: '#ffcdd2',
              }
            }}
          >
            Cerrar
          </Button>
        </Box>

        {/* Imagen del Personaje */}
        <Box 
          component="img"
          src={character.image}
          alt={character.name}
          sx={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            objectFit: 'cover',
            mb: 2,
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
          }}
        />

        {/* Nombre del Personaje */}
        <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 3 }}>
          {character.name}
        </Typography>

        {/* Grid de Información (Pills) */}
        <Stack spacing={1.5} alignItems="center" width="100%">
          
          {/* Fila 1: Estado y Género */}
          <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap>
            <InfoPill 
              label="Estado" 
              value={character.status || 'Unknown'} 
              bgColor="#e1f5fe"
            />
            <InfoPill 
              label="Género" 
              value={character.gender || 'Unknown'} 
              bgColor="#f3e5f5"
            />
          </Stack>

          {/* Fila 2: Especie y Origen */}
          <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap>
            <InfoPill 
              label="Especie" 
              value={character.species || 'Unknown'} 
              bgColor="#e8f5e9"
            />

            <InfoPill 
              label="Origen" 
              value={typeof character.origin === 'object' ? character.origin.name : character.origin || 'Unknown'} 
              bgColor="#fff9c4"
            />
          </Stack>

          {/* Fila 3: Ubicación */}
          <Box sx={{ pt: 0.5 }}>
             <InfoPill 
              label="Ubicación" 
              value={typeof character.location === 'object' ? character.location.name : character.location || 'Unknown'} 
              bgColor="#ffe0b2"
            />
          </Box>

        </Stack>
      </DialogContent>
    </Dialog>
  );
};