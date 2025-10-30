import { useState } from "react";
import { Avatar, Button, Stack, Typography } from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

interface FileUploadInputProps {
  onFileSelect: (file: File | null) => void;
  initialImage?: string | null;
}

export default function FileUploadInput({
  onFileSelect,
  initialImage,
}: FileUploadInputProps) {
  const [preview, setPreview] = useState<string | null>(initialImage || null);
  const [fileName, setFileName] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFileName(file.name);
      onFileSelect(file);
    } else {
      setPreview(initialImage || null);
      setFileName("");
      onFileSelect(null);
    }
  };

  return (
    <Stack spacing={1} alignItems="center">
      <Avatar src={preview || undefined} sx={{ width: 100, height: 100 }} />
      <Button
        variant="outlined"
        component="label"
        startIcon={<PhotoCameraIcon />}
      >
        Wybierz zdjęcie
        <input type="file" accept="image/*" hidden onChange={handleChange} />
      </Button>
      {fileName && (
        <Typography variant="body2" color="text.secondary">
          {fileName}
        </Typography>
      )}
    </Stack>
  );
}
