'use client';

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useRouter } from "next/navigation";
import menuList from "../../asset/menu.json";
import { signOut } from "next-auth/react";

const drawerWidth = 240;

interface MenuItem {
  id: number;
  name: string;
  link: string;
}

export default function AppSideBar({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

   const handleAction = async (action?: string, path?: string) => {
    if (action === "logout") {
      await signOut({ callbackUrl: "/login" });
    } else if (path) {
      router.push(path);
    }
  };

  const drawer = (
    <Box sx={{ width: drawerWidth }} role="presentation" onClick={toggleDrawer} paddingTop={2}>
      <List>
        {menuList.menues.map((item: MenuItem) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              onClick={() => handleAction(item.name, item.link)}>
              <ListItemText primary={item.name.charAt(0).toUpperCase() + item.name.slice(1)} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: "red" }} >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleDrawer}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Emirates Skywards | Fusion-X
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={toggleDrawer}
        ModalProps={{ keepMounted: true }}
        sx={{
          "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        {drawer}
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        {children}
      </Box>
    </Box>
  );
}
