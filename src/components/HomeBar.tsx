import { styled, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';

import IconButton from '@mui/material/IconButton';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '../store/hooks/hooks';
import { setSearchTerm } from '../store/slices/searchSlice';

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: 'auto',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: '20ch',
        },
    },
}));

const HomeBar = () => {

    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [localSearch, setLocalSearch] = useState("");

    // Debounce para evitar actualizaciones rápidas en Redux
    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(setSearchTerm(localSearch));
        }, 500);

        return () => clearTimeout(timer);
    }, [localSearch, dispatch]);

    const handleGoToFavorites = () => {
        navigate('/favorites');
    };

    const handleClearSearch = () => {
        setLocalSearch("");
        dispatch(setSearchTerm(""));
    };

    return (
        <>
            <Search>
                <SearchIconWrapper>
                    <SearchIcon />
                </SearchIconWrapper>

                <StyledInputBase
                    placeholder="Buscar…"
                    inputProps={{ 'aria-label': 'search' }}
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                />

                {localSearch.length > 0 && (
                    <IconButton
                        size="small"
                        onClick={handleClearSearch}
                        sx={{
                            position: 'absolute',
                            right: 4,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'inherit',
                            padding: '4px' // Hacerlo un poco más compacto
                        }}
                    >
                        <ClearIcon fontSize="small" />
                    </IconButton>
                )}
            </Search>

            <Box
                onClick={handleGoToFavorites}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    cursor: 'pointer',
                }}
            >
                
                <Typography
                    component="div"
                    variant="h6"
                    noWrap
                    sx={{
                        '&:hover': { opacity: 0.8 }
                    }}
                >
                    Favoritos
                </Typography>

                <IconButton
                    color="inherit"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleGoToFavorites();
                    }}
                >
                    <StarBorderIcon />
                </IconButton>
            </Box>

        </>
    )
}

export default HomeBar;
