import { useNavigate } from 'react-router';

import { Box, IconButton, Typography } from '@mui/material';
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const FavoritesBar = () => {

    const navigate = useNavigate();

    const handleGoToHome = () => {
        navigate('/homePage');
    };
    
    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <IconButton
                    onClick={(e) => {
                        e.stopPropagation();
                        handleGoToHome();
                    }}
                    color="inherit"
                    sx={{ mr: 2 }}
                >
                    <ArrowBackIcon />
                </IconButton>
                <Typography variant="h6" noWrap component="div">
                    Volver al inicio
                </Typography>
            </Box>

            <Typography variant="h5" fontWeight='bold' color='white' noWrap component="div">
                FAVORITOS
            </Typography>
        </>
    )
}

export default FavoritesBar;
