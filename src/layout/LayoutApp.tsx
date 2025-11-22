import { Box, Stack, useTheme } from '@mui/material'
import { CharacterList } from '../components/CharacterList';
import { CharacterModal } from '../components/CharacterModal';

import CustomAppBar from '../components/CustomAppBar';
import FavoritesBar from '../components/FavoritesBar';
import HomeBar from '../components/HomeBar';
import { useCharactersLogic } from '../hooks/useCharactersLogic';
import { Title } from '../components/Title';

interface LayoutAppProps {
    isHomePage: boolean;
}

const LayoutApp = ({isHomePage}: LayoutAppProps) => {
  const theme = useTheme();

  const {
    characters,
    isLoading,
    error,
    page,
    totalPages,
    favoritesIds,
    selectedCharacter,
    isModalOpen,
    handleCloseModal,
    handlePageChange,
    handleToggleFavorite,
    handleCharacterClick
  } = useCharactersLogic(isHomePage);

  return (
    <Box sx={{ backgroundColor: theme.palette.background.default, minHeight: '100vh' }}>

      <CharacterModal
        open={isModalOpen}
        onClose={handleCloseModal}
        character={selectedCharacter}
      />

      <Stack spacing={2}>
          <CustomAppBar >
            {isHomePage ? <HomeBar/> : <FavoritesBar />}
          </CustomAppBar>

        <Title subtitle={isHomePage ? 'Base de datos personajes' : 'Lista de favoritos'}/>

        <Box component="main" sx={{ minHeight: '500px', px: 4 }}>

          <CharacterList
            // Datos de la API
            characters={characters}
            isLoading={isLoading}
            error={error}

            // Paginación
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}

            // Lógica de Favoritos (Redux)
            favorites={favoritesIds}
            onToggleFavorite={handleToggleFavorite}

            // Interacción
            onCharacterClick={handleCharacterClick}
          />
        </Box>

      </Stack>
    </Box>
  )
}

export default LayoutApp;
