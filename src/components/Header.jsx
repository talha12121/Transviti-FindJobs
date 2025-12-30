import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  InputBase,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Container,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Menu as MenuIcon, Search as SearchIcon } from "@mui/icons-material";
import { Images } from "../assets/images";
import Colors from "../assets/style/Colors";

const navItems = [
  "Find Jobs",
  "Top Companies",
  "Job Tracker",
  "My Calendar",
  "Documents",
  "Messages",
  "Notifications",
];

const Header = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const handleToggleDrawer = () => {
    setMobileDrawerOpen((prev) => !prev);
  };

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: "#fff",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <Container maxWidth="xl" disableGutters>
          <Toolbar sx={{ minHeight: 64, justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {/*  menu icon */}
              <IconButton
                onClick={handleToggleDrawer}
                sx={{ display: { lg: "none" } }}
              >
                <MenuIcon />
              </IconButton>
              <Box
                component="img"
                src={Images.logo}
                alt="logo"
                sx={{ height: 30 }}
              />

              {/* Nav items */}
              <Box
                sx={{
                  display: { xs: "none", lg: "flex" },
                  gap: "16px",
                  ml: 4,
                }}
              >
                {navItems.map((item, index) => (
                  <Typography
                    key={index}
                    sx={{
                      fontSize: 16,
                      fontWeight: index === 0 ? 600 : 500,
                      color: index === 0 ? Colors.primary : Colors.navGreyColor,
                      cursor: "pointer",
                      "&:hover": { color: Colors.primary },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            </Box>
                
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  display: { xs: "none", lg: "flex" },
                  alignItems: "center",
                  backgroundColor: "#f1f5ff",
                  px: 2,
                  py: "6px",
                  borderRadius: 2,
                  width: "180px",
                }}
              >
                <Box component="img" src={Images.searchIconGrey} width={14} />
                <InputBase
                  placeholder="Search"
                  sx={{ ml: 1, fontSize: 14, width: "100%" }}
                />
              </Box>

              <Button
                variant="contained"
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  fontSize: 13,
                  px: 2,
                  boxShadow: "none",
                  backgroundColor: Colors.primary,
                  display: { xs: "none", lg: "flex" },
                }}
              >
                Resume Builder
              </Button>

              <Avatar
                src={Images.avatar}
                sx={{ width: 32, height: 32, cursor: "pointer" }}
              />
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {/* Mobile Drawer */}
      <Drawer
  anchor="left"
  open={mobileDrawerOpen}
  onClose={handleToggleDrawer}
  sx={{
    "& .MuiDrawer-paper": {
      width: 260,
    },
  }}
>
  <Box sx={{ p: 2 }}>
    
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2,
      }}
    >
      <Box
        component="img"
        src={Images.logo}
        alt="logo"
        sx={{ height: 28 }}
      />

      <IconButton onClick={handleToggleDrawer}>
        <CloseIcon />
      </IconButton>
    </Box>

    
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "#f3f4f6",
        px: 1.5,
        py: 0.5,
        borderRadius: 2,
        mb: 2,
      }}
    >
      <SearchIcon sx={{ fontSize: 18 }} />
      <InputBase placeholder="Search" sx={{ ml: 1, fontSize: 14 }} />
    </Box>

    <Divider />

    {/* Nav Items */}
    <List>
      {navItems.map((item, index) => (
        <ListItem button key={index}>
          <ListItemText
            primary={item}
            primaryTypographyProps={{
              fontWeight: index === 0 ? 600 : 500,
              color:
                index === 0
                  ? Colors.primary
                  : Colors.navGreyColor,
            }}
          />
        </ListItem>
      ))}
    </List>

    
    <Button
      fullWidth
      variant="contained"
      sx={{
        mt: 2,
        textTransform: "none",
        borderRadius: 2,
        backgroundColor: Colors.primary,
      }}
    >
      Resume Builder
    </Button>
  </Box>
</Drawer>

    </>
  );
};

export default Header;
