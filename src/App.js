import logo from "./logo.svg";
import "./App.css";

import { Route, Routes, Navigate } from "react-router-dom";

// ========================= MYCOMPONENT ===============================
import Nav from "./Components/Nav/Nav";
import { createTheme } from "@mui/material/styles";
import { ThemeProvider } from "@mui/material";
import Footer from "./Components/Footer/Footer";
import Home from "./Components/Pages/Home";
import Cart from "./Components/Pages/Cart";
import WishList from "./Components/Pages/WishList";
import { Products } from "./Data/Products";
import productcontext from "./Contexts/ProductContext";
// ========================= MUI ===============================
import Box from "@mui/material/Box";
import { SnackbarProvider, useSnackbar } from "notistack";
import ProductDetails from "./Components/Pages/ProductDetails";
import CheckOut from "./Components/Pages/CheckOut";
import About from "./Components/Pages/About";
import Store from "./Components/Pages/Store";
import Blog from "./Components/Pages/Blog";
import Contact from "./Components/Pages/Contact";
import Shop from "./Components/Pages/Shop";
import Login from "./Components/Pages/login";
import Signup from "./Components/Pages/Signup";
import Search from "./Components/Pages/Search";
import Profile from "./Components/Pages/Profile";

const theme = createTheme({
  palette: {
    primary: {
      light: "#e7e7e7",
      main: "#f3f3f3",
      dark: "#002884",
      contrastText: "#fff",
    },
    secondary: {
      light: "#ff7961",
      main: "#f44336",
      dark: "#ba000d",
      contrastText: "#000",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <productcontext.Provider value={Products}>
        <SnackbarProvider maxSnack={3}>
          <Nav />
          <Box>
            <Routes>
              <Route path="/" element={<Navigate to="/Login" replace />} />
              <Route path="/Home" element={<Home />} />
              <Route path="/Cart" element={<Cart />} />
              <Route path="/WishList" element={<WishList />} />
              <Route path="/ProductDetails" element={<ProductDetails />} />
              <Route path="/CheckOut" element={<CheckOut />} />
              <Route path="/About" element={<About />} />
              <Route path="/Store" element={<Store />} />
              <Route path="/Blog" element={<Blog />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/Shop" element={<Shop />} />
              <Route path="/Login" element={<Login />} />
              <Route path="/Signup" element={<Signup />} />
              <Route path="/Search" element={<Search />} />
              <Route path="/Profile" element={<Profile />} />

              {/* <Route path="/pages/Home" element={<Home />} />
            <Route path="/pages/Home" element={<Home />} />
            <Route path="/pages/Home" element={<Home />} />{" "}
            <Route path="/pages/Home" element={<Home />} />
            <Route path="/pages/Home" element={<Home />} />
            <Route path="/pages/Home" element={<Home />} /> */}
            </Routes>
          </Box>
          <Footer />
        </SnackbarProvider>
      </productcontext.Provider>
    </ThemeProvider>
  );
}

export default App;
