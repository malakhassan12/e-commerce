// ============================ Components ==========================
import * as React from "react";
import { Link, Route, Routes } from "react-router-dom";

// ============================== MUI ================================
import PropTypes from "prop-types";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import CssBaseline from "@mui/material/CssBaseline";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Slide from "@mui/material/Slide";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { styled } from "@mui/material/styles";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import Badge from "@mui/material/Badge";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useSelector } from "react-redux";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

function HideOnScroll(props) {
  const { children, window } = props;
  // Note that you normally won't need to set the window ref as useScrollTrigger
  // will default to window.
  // This is only being set here because the demo is in an iframe.
  const trigger = useScrollTrigger({
    target: window ? window() : undefined,
  });

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children ?? <div />}
    </Slide>
  );
}

HideAppBar.propTypes = {
  children: PropTypes.element,
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window: PropTypes.func,
};

const drawerWidth = 240;
const navItems = ["Home", "About", "Shop", "Store", "Blog", "Contact"];

export default function HideAppBar(props) {
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);


  const cart = useSelector((state) => state.storeCart.Cart);
  const wish =  useSelector((state) => state.storeWishList.WishList);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        BluShify
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton
              sx={{ textAlign: "center" }}
              component={Link}
              to={`/${item}`}
            >
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box>
        <IconButton size="large" color="inherit" component={Link} to="/Search">
          <SearchIcon />
        </IconButton>
        <IconButton size="large" color="inherit" component={Link} to="/Profile">
          <PersonIcon />
        </IconButton>
        <IconButton
          size="large"
          color="inherit"
          component={Link}
          to="/WishList"
        >
          <FavoriteBorderIcon />
        </IconButton>
        <IconButton size="large" color="inherit" component={Link} to="/Cart">
          <ShoppingBagIcon />
        </IconButton>
      </Box>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;

  return (
    <React.Fragment>
      <CssBaseline />
      <HideOnScroll {...props}>
        <AppBar
          sx={{
            bgcolor: (theme) => theme.palette.primary.light,
            color: "black",
          }}
        >
          <Toolbar
            sx={{
              justifyContent: "space-between",
            }}
          >
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Box
              sx={{
                display: { xs: "none", md: "block" },
              }}
            >
              {navItems.map((item) => (
                <Link to={`/${item}`} key={item}>
                  <Button
                    sx={{
                      color: "black",
                      fontWeight: "bold",
                      position: "relative",
                    }}
                    className="nav-item"
                  >
                    {item}
                  </Button>
                </Link>
              ))}
            </Box>
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                justifyContent: "space-between",
                width: "50%",
              }}
            >
              <Typography
                variant="h5"
                component="h5"
                sx={{
                  display: { xs: "none", md: "block" },
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  lineHeight: "1.8",
                }}
              >
                BluShify
              </Typography>
              <Box>
                <IconButton
                  component={Link}
                  to="/Search"
                  size="large"
                  color="inherit"
                >
                  <SearchIcon />
                </IconButton>

                <IconButton
                  component={Link}
                  to="/Profile"
                  size="large"
                  color="inherit"
                >
                  <PersonIcon />
                </IconButton>

                <IconButton
                  component={Link}
                  to="/WishList"
                  size="large"
                  color="inherit"
                >
                  <Badge badgeContent={wish.length} color="error">
                    <FavoriteBorderIcon />
                  </Badge>
                </IconButton>

                <IconButton
                  component={Link}
                  to="/Cart"
                  size="large"
                  color="inherit"
                >
                  <Badge badgeContent={cart.length} color="error">
                    <ShoppingBagIcon />
                  </Badge>
                </IconButton>
              </Box>
            </Box>
          </Toolbar>
        </AppBar>
      </HideOnScroll>
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { sm: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </React.Fragment>
  );
}
