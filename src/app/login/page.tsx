"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Image from "next/image";
import logo from "../../asset/eand.png";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
} from "@mui/material";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Use redirect: true and callbackUrl to let NextAuth handle navigation
    await signIn("credentials", {
      username,
      password,
      redirect: true,
      callbackUrl: "/home", // redirect to home page after login
    });
  };

  return (
    <Container
      maxWidth="xs"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3, width: "100%" }}>
        <Image priority
          src={logo}
          alt="Logo"
          width={100}
          height={100}
          style={{ display: "block", margin: "0 auto 20px" }}
        />
        <Typography variant="h5" gutterBottom align="center">
          Fusion X - UI
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, borderRadius: 2, backgroundColor: "#e80b0bff" }}
          >
            Sign In
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
