"use client";

import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Avatar,
  Paper,
  Stack,
  Alert,
  Snackbar,
} from "@mui/material";

export default function ProfilePage() {
  const [user, setUser] = useState({
    email: "",
    username: "",
    profilePicture: "",
  });
  const [newPicture, setNewPicture] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setUser(data.user);
      });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setNewPicture(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  const handleSave = async () => {
    const formData = new FormData();
    formData.append("username", user.username);
    if (newPicture) {
      formData.append("profilePicture", newPicture);
    }

    const res = await fetch("/api/profile", {
      method: "PUT",
      body: formData,
    });

    const data = await res.json();
    if (data.success) {
      setUser(data.user);
      setNewPicture(null);
      setPreview(null);
      setMessage("Saved");
    } else {
      setMessage("Error");
    }
    setOpenSnackbar(true);
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        overflow: "hidden",
        px: 4,
      }}
    >
      <Paper sx={{ p: 4, width: "100%", maxWidth: 500, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom>
          My profile
        </Typography>
        <Stack spacing={2} alignItems="center">
          <Avatar
            src={preview || user.profilePicture}
            sx={{ width: 100, height: 100 }}
          />

          <Button variant="outlined" component="label">
            Select a new photo
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleFileChange}
            />
          </Button>
          <TextField label="Email" value={user.email} disabled fullWidth />
          <TextField
            label="Username"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            fullWidth
          />

          {preview && (
            <Typography variant="body2" color="text.secondary">
              New photo preview
            </Typography>
          )}

          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>

          <Snackbar
            open={openSnackbar}
            autoHideDuration={2000}
            onClose={() => setOpenSnackbar(false)}
          >
            <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
              {message}
            </Alert>
          </Snackbar>
        </Stack>
      </Paper>
    </Box>
  );
}
