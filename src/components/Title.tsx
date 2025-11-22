import { Box, Typography } from '@mui/material';

interface TitleProps {
    subtitle?: string;
}

export const Title = ({subtitle = 'Rick and Morty App'}: TitleProps) => {
    return (
        <Box
            component="header"
            sx={{
                width: '100%',
                textAlign: 'center',
            }}
        >
            {/* Título Principal */}
            {/* <Typography
                variant="h6"
                component="h1"
                sx={{
                    fontFamily: 'fantasy',
                    fontWeight: 'bold',
                    color: 'text.primary',
                    fontSize: { xs: '1.5rem', md: '2rem' },
                }}
            >
                Rick and Morty App
            </Typography> */}

            <img
                src='https://upload.wikimedia.org/wikipedia/commons/b/b1/Rick_and_Morty.svg'
                alt="Logo"
                style={{
                    width: '100%',
                    maxWidth: '250px',
                    height: 'auto',
                    marginBottom: '8px'
                }}
            />


            {/* Subtítulo */}
            <Typography
                variant="subtitle1"
                component="h2"
                sx={{
                    color: 'text.primary',
                    fontWeight: 'normal',
                    fontSize: { xs: '0.875rem', md: '1rem' }
                }}
            >
                {subtitle}
            </Typography>
        </Box>
    );
};