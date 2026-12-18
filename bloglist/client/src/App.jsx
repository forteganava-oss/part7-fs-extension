import blogService from "./services/blogService";
import { removeUser } from "./services/persistentUser";
import Notification from "./components/Notification";
import LoginForm from "./components/LoginForm";
import Footer from "./components/Footer";
import AllBlogs from "./components/AllBlogs";
import BlogDetails from "./components/BlogDetails";
import Users from  './components/Users'
import UserDetails from './components/UserDetails'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import AddBlogForm from "./components/AddBlogForm";
import {
  AppBar,
  Box,
  Button,
  Toolbar,
  } from "@mui/material";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./components/NotFound";
import useUserContext from './hooks/useUserContext'


const App = () => {
  
  const [user, setUser] = useUserContext();

 
const handleLogout = () => {
    removeUser();
    blogService.setToken(null);
    setUser(null);
  }
 
  return (
    
      <Router>
        <Box
          sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
        >
          <Notification />
          <AppBar
            component="nav"
            position="static"
            color="inherit"
            elevation={1}
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: "rgba(182, 181, 231, 0.39)",
            }}
          >
            <Toolbar
              disableGutters
              sx={{ width: "min(100% - 32px, 960px)", mx: "auto", gap: 1 }}
            >
              <Button
                component={Link}
                to="/"
                aria-label="blogs"
                color="primary"
                sx={{ mr: "auto", fontSize: 18, fontWeight: 750 }}
              >
                Blog List
              </Button>
              <Button
                component={Link}
                to="/users"
                aria-label="users"
                color="primary"
                sx={{ mr: "auto", fontSize: 18, fontWeight: 750 }}
              > Users 
              </Button>
              {user ? (
                <Button variant="outlined" onClick={handleLogout} aria-label="logout">
                  Log out
                </Button>
              ) : (
                <Button component={Link} to="/login" aria-label="login">
                  Login
                </Button>
              )}
              <Button
                component={Link}
                to="/create"
                variant={user ? "contained" : "text"}
              >
                Create Blog
              </Button>
            </Toolbar>
          </AppBar>
          <Box component="main" sx={{ flex: 1 }}>
            <ErrorBoundary>
              <Routes>
                <Route
                  path="/"
                  element={
                    <AllBlogs/>
                  }
                />
                <Route
                  path="/blogs/:id"
                  element={
                    <BlogDetails />
                  }
                />
                <Route
                  path="/login"
                  element={
                    user ? (
                      <Navigate to="/" replace />
                    ) : (
                      <LoginForm />
                    )
                  }
                />
                <Route
                  path="/create"
                  element={<AddBlogForm />}
                />
                <Route 
                    path="/users"
                    element={<Users />}
                    />
                <Route 
                  path="/users/:id"
                  element={<UserDetails />}
                  />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ErrorBoundary>
          </Box>
          <Footer />
        </Box>
      </Router>
   
  );
};

export default App;
