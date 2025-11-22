import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { CssBaseline } from '@mui/material';

import type React from 'react';

interface CustomAppBarProps {
  children: React.ReactNode;
}

export default function CustomAppBar({ children }: CustomAppBarProps) {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: 'space-between' }}>

          {children}

        </Toolbar>
      </AppBar>
    </Box>
  );
}
