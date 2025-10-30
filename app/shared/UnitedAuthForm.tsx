"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
  Stack,
  Link,
  Avatar,
  CircularProgress,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

type AuthMode = "login" | "register";

interface UnifiedAuthFormProps {
  mode: AuthMode;
}

export default function UnifiedAuthForm({ mode }: UnifiedAuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setProfilePicture(file);
    if (file) setPreview(URL.createObjectURL(file));
    else setPreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const endpoint = mode === "login" ? "/api/login" : "/api/register";

    let body: BodyInit;
    let headers: HeadersInit | undefined = undefined;

    if (mode === "login") {
      body = JSON.stringify({ email, password });
      headers = { "Content-Type": "application/json" };
    } else {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      formData.append("username", username);
      if (profilePicture) {
        formData.append("profilePicture", profilePicture);
      }
      body = formData;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body,
        credentials: "same-origin",
      });

      const data = await res.json();
      console.log(data)
      if (data.success) {
        localStorage.setItem(
          "userProfile",
          JSON.stringify({
            email,
            username,
            profilePicture: data.user.profilePicture,
          })
        );
        router.push("/chat");
      } else {
        setError(data.message || "Error");
      }
    } catch {
      setError("Server connection error");
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        px: 4,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          maxWidth: 400,
          width: "100%",
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        {mode === "login" ? (
          <LockOutlinedIcon
            sx={{ fontSize: 50, color: "primary.main", mb: 2 }}
          />
        ) : (
          <PersonAddIcon sx={{ fontSize: 50, color: "primary.main", mb: 2 }} />
        )}

        <Typography variant="h5" component="h1" gutterBottom>
          {mode === "login" ? "Login" : "Register"}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <Stack spacing={2} alignItems="center">
            {mode === "register" && (
              <Stack spacing={1} alignItems="center" sx={{ width: "100%" }}>
                <Avatar
                  src={preview || undefined}
                  sx={{ width: 80, height: 80 }}
                />
                <Button variant="outlined" component="label">
                  Select a profile photo
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
                {preview && (
                  <Typography variant="body2" color="text.secondary">
                    New photo selected
                  </Typography>
                )}
              </Stack>
            )}

            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
            />

            {mode === "register" && (
              <TextField
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                fullWidth
                required
              />
            )}

            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
            />

            {error && <Alert severity="error">{error}</Alert>}

            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              disabled={isLoading}
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : mode === "login" ? (
                "Login"
              ) : (
                "Register"
              )}
            </Button>

            {mode === "login" ? (
              <Typography variant="body2">
                Don't have an account{" "}
                <Link
                  component="button"
                  onClick={() => router.push("/register")}
                  underline="hover"
                >
                  Register
                </Link>
              </Typography>
            ) : (
              <Typography variant="body2">
                Already have an account?{" "}
                <Link
                  component="button"
                  onClick={() => router.push("/login")}
                  underline="hover"
                >
                  Login
                </Link>
              </Typography>
            )}
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
