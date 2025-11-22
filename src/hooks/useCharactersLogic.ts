import { useEffect, useState } from 'react';
import { addFavorite, removeFavorite } from '../store/slices/favoritesSlice'; // Tus acciones
import { useGetCharactersByIdsQuery, useGetCharactersQuery } from '../services/rickAndMortyApi'; // Asumo este hook generado por RTK Query
import { useAppDispatch, useAppSelector } from '../store/hooks/hooks';
import type { Character } from '../types/character';

export const useCharactersLogic = (isHomePage: boolean = true) => {

  const dispatch = useAppDispatch();

  // Estado local para la paginación
  const [page, setPage] = useState(1);

  // Modal
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Favoritos desde el Store
  const favoritesIds = useAppSelector((state) => state.favorites.favoritesIds);

  // Búsqueda desde el Store
  const searchTerm = useAppSelector((state) => state.searchCharacter.searchTerm);

  // Carga Home
  const {
    data: homeData,
    isLoading: isLoadingHome,
    isFetching: isFetchingHome,
    isError: isErrorHome
  } = useGetCharactersQuery(
    { page, name: searchTerm },
    { skip: !isHomePage }
  );

  // Cargar Favoritos
  const {
    data: favoritesData,
    isLoading: isLoadingFavs,
    isFetching: isFetchingFavs,
    isError: isErrorFavs,
  } = useGetCharactersByIdsQuery(favoritesIds, {
    skip: isHomePage || favoritesIds.length === 0
  });

  // Data según el modo
  const characters = isHomePage
    ? homeData?.results || []
    : (favoritesIds.length > 0 ? favoritesData || [] : []);

  // Carga según el modo
  const isLoading = isHomePage
    ? (isLoadingHome || isFetchingHome)
    : (isLoadingFavs || isFetchingFavs);

  // Paginación solo para Home
  const totalPages = isHomePage ? homeData?.info?.pages || 0 : 1;

  useEffect(() => {
    if (isHomePage) setPage(1);
  }, [searchTerm, isHomePage]);

  // Manejadores de eventos
  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    event.preventDefault();
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id: number) => {
    if (favoritesIds.includes(id)) {
      dispatch(removeFavorite(id));
    } else {
      dispatch(addFavorite(id));
    }
  };

  const handleCharacterClick = (character: Character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCharacter(null), 300);
  };

  return {
    characters,
    isLoading,
    error: isHomePage ? isErrorHome : isErrorFavs,
    page,
    totalPages,
    favoritesIds,
    selectedCharacter,
    isModalOpen,
    handleCloseModal,
    handlePageChange,
    handleToggleFavorite,
    handleCharacterClick,
  };
};