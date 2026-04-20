import React, { useState } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  CircularProgress,
  Alert,
  Paper
} from "@mui/material";
import { useForm } from "react-hook-form";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const onSubmit = (data) => {
    setLoading(true);
    setResponse(null);

    // Simulate API call
    setTimeout(() => {
      if (data.email === "test@gmail.com" && data.password === "123456") {
        setResponse({ type: "success", message: "Login successful!" });
      } else {
        setResponse({ type: "error", message: "Invalid credentials" });
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={4} style={{ padding: "30px", marginTop: "100px" }}>
        <Typography variant="h5" align="center" gutterBottom>
          🔐 Login
        </Typography>

        {response && (
          <Alert severity={response.type} style={{ marginBottom: "10px" }}>
            {response.message}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* EMAIL */}
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email format"
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          {/* PASSWORD */}
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters"
              }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            style={{ marginTop: "20px" }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default Login;