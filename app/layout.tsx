"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  CssBaseline,
  IconButton,
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import LogoutIcon from "@mui/icons-material/Logout";
const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#009eb3ff" },
    secondary: { main: "#121212" },
    info: { main: "#9c27b0" },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    button: {
      textTransform: "none",
    },
  },
});

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const pagesWithoutNavbar = ["/login", "/register"];
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login"); // przekierowanie po wylogowaniu
  };
  return (
    <html lang="pl">
      <body
        style={{ margin: 0, backgroundColor: theme.palette.background.default }}
      >
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {!pagesWithoutNavbar.includes(pathname) ? (
            <AppBar position="absolute" color="secondary" elevation={1}>
              <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1, color: "white" }}>
                  AI Chat
                </Typography>

                <Box>
                  <Button
                    disabled={pathname === "/chat"}
                    color="primary"
                    variant="contained"
                    component={Link}
                    sx={{
                      marginRight: "1rem",
                      "&.Mui-disabled": {
                        backgroundColor: (theme) => theme.palette.primary.main,
                        opacity: 1,
                      },
                    }}
                    href="/chat"
                  >
                    Chat
                  </Button>
                  <Button
                    disabled={pathname === "/profile"}
                    color="info"
                    variant="contained"
                    component={Link}
                    href="/profile"
                    sx={{
                      marginRight: "1rem",
                      "&.Mui-disabled": {
                        backgroundColor: (theme) => theme.palette.info.main,
                        opacity: 1,
                      },
                    }}
                  >
                    Profile
                  </Button>

                  <IconButton onClick={handleLogout}>
                    <LogoutIcon color="primary" />
                  </IconButton>
                </Box>
              </Toolbar>
            </AppBar>
          ) : null}
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
