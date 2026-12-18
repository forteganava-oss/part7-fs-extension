import { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import blogService from "../services/blogService";
import loginService from "../services/loginService";
import { saveUser } from "../services/persistentUser";
import { notifyError } from "../utils/store";
import useUserContext from "../hooks/useUserContext";

const LoginForm = () => {
  const [, setUser] = useUserContext();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const newUser = await loginService.login({
        username: userName,
        password,
      });
      saveUser(newUser);
      blogService.setToken(newUser.token);
      setUser(newUser);
      setUserName("");
      setPassword("");
    } catch (error) {
      notifyError(
        error.response?.data?.error || "Could not log in. Please try again."
      );
    }
  };
  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "grid",
        placeItems: "center",
        px: 2,
        py: 5,
      }}
    >
      <Paper
        component="form"
        onSubmit={handleLogin}
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 430,
          p: { xs: 3, sm: 5 },
          border: 1,
          borderColor: "divider",
          borderRadius: 4,
          boxShadow: "0 20px 60px rgba(27,45,75,0.10)",
        }}
      >
        <Stack spacing={2.5}>
          <Box>
            <Typography
              variant="overline"
              color="primary.main"
              fontWeight={700}
            >
              BLOG LIST
            </Typography>
            <Typography
              variant="h4"
              component="h1"
              fontWeight={750}
              letterSpacing="-0.035em"
            >
              Welcome back
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Log in to manage and share your favorite blogs.
            </Typography>
          </Box>
          <TextField
            label="Username"
            value={userName}
            onChange={({ target }) => setUserName(target.value)}
            autoComplete="username"
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            autoComplete="current-password"
            fullWidth
          />
          <Button type="submit" variant="contained" size="large" fullWidth aria-label="login">
            Log in
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default LoginForm;
