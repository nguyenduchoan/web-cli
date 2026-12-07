import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0b665c", dark: "#074e46", light: "#d9f1eb", contrastText: "#ffffff" },
    secondary: { main: "#38586b" },
    background: { default: "#f1f5f5", paper: "#ffffff" },
    text: { primary: "#172c31", secondary: "#4c6167" },
    divider: "#d0dddf",
    error: { main: "#a32a27" },
    success: { main: "#246944" },
    info: { main: "#245871" },
    warning: { main: "#8a520a" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: 'Inter, system-ui, "Segoe UI", sans-serif',
    h4: { fontWeight: 750, lineHeight: 1.17, letterSpacing: "-0.035em", fontSize: "clamp(1.75rem, 1.5rem + 1.2vw, 2.5rem)" },
    h6: { fontWeight: 700, lineHeight: 1.35, letterSpacing: "-0.018em", fontSize: "1.125rem" },
    subtitle1: { fontWeight: 700, lineHeight: 1.4 },
    button: { textTransform: "none", fontWeight: 700, lineHeight: 1.35 },
    body2: { lineHeight: 1.5 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 44, paddingInline: 15, whiteSpace: "normal" } } },
    MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { backgroundImage: "none" } } },
    MuiOutlinedInput: { styleOverrides: {
      root: { minHeight: 48, backgroundColor: "#fff" },
      notchedOutline: { borderColor: "#829799" },
    } },
    MuiInputLabel: { styleOverrides: { root: { color: "#4c6167" } } },
    MuiBottomNavigationAction: { styleOverrides: { root: { minWidth: 0, minHeight: 56, fontWeight: 650, paddingInline: 3 } } },
    MuiCssBaseline: { styleOverrides: {
      ":focus-visible": { outline: "2px solid #0b665c", outlineOffset: "3px" },
      "h1:focus": { outline: "none" },
      "main": { overflowWrap: "anywhere" },
    } },
  },
});
