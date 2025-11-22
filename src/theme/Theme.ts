import { createTheme, type ThemeOptions } from '@mui/material/styles';

const draculaThemeOptions: ThemeOptions = {
  palette: {
    mode: "dark",
    primary: { main: "#bd93f9" },   // purple
    secondary: { main: "#ff79c6" }, // pink
    error: { main: "#ff5555" },     // red
    warning: { main: "#ffb86c" },   // orange
    info: { main: "#8be9fd" },      // cyan
    success: { main: "#50fa7b" },   // green
    text: { primary: "#f8f8f2", secondary: "#6272a4" },
    background: { default: "#282a36", paper: "#44475a" },
  },
  typography: {
    fontFamily: `"Fira Code", "Roboto", monospace`,
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#44475a",
        },
      },
    },
  },
};

const draculaTheme = createTheme(draculaThemeOptions);

export default draculaTheme;
