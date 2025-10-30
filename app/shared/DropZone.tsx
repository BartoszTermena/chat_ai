import {
  Box,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import React, { useCallback, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import DeleteIcon from "@mui/icons-material/Delete";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InsertPhotoIcon from "@mui/icons-material/InsertPhoto";

const dropZoneStyle = {
  alignItems: "center",
  padding: "1rem",
  borderWidth: 2,
  borderRadius: 2,
  borderColor: "#121212",
  borderStyle: "dashed",
  margin: "1rem",
  fontWeight: "600",
  cursor: "pointer",
};

export interface DropZoneProps {
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
}

export default function DropZone(props: DropZoneProps) {
  const { files, setFiles } = props;
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setFiles((prevState) => [...prevState, ...acceptedFiles]);
    },
    [setFiles]
  );

  const removeFile = (file: File) => () => {
    const newFiles = files.filter((f) => f !== file);

    setFiles((prevState) => [...newFiles]);
  };

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject,
  } = useDropzone({ onDrop, accept: { "application/pdf": [".pdf"] } });

  const acceptedFileItems = files.map((file: File, index: number) => (
    <Box key={index}>
      <List>
        <ListItem>
          <ListItemIcon>
            <InsertPhotoIcon />
          </ListItemIcon>
          <ListItemText
            primary={`${file.name?.substring(0, 30)}${
              file.name?.length > 30 ? "..." : ""
            }`}
          />

          <Button onClick={removeFile(file)}>
            <DeleteIcon />
          </Button>
        </ListItem>
      </List>
    </Box>
  ));

  const style = useMemo(
    () => ({
      ...dropZoneStyle,
    }),
    [isDragActive, isDragReject, isDragAccept]
  );

  return (
    <>
      <div {...getRootProps({ style })}>
        <input {...getInputProps()} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            textAlign: "left",
            width: "100%",
          }}
        >
          <>
            <p style={{ padding: "1rem" }}>Drag and Drop</p>
            <p
              style={{
                marginLeft: "auto",
                fontWeight: "300",
                padding: "1rem",
              }}
            >
              or
            </p>
          </>

          <Button
            sx={{
              padding: "1rem",
              marginLeft: "auto",
              width: "200px",
              height: "60px",
              borderRadius: "14px",
            }}
            variant="contained"
            color="primary"
            aria-label="Start chat"
            startIcon={<CloudUploadIcon />}
          >
            Click to upload
          </Button>
        </div>
      </div>
      <>{acceptedFileItems}</>
    </>
  );
}
