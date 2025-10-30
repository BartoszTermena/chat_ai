import * as React from "react";
import { styled } from "@mui/material/styles";
import Chip from "@mui/material/Chip";
import { Box } from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";

const ListItem = styled("li")(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

export interface DocumentsListProps {
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
}

export default function DocumentsList(props: DocumentsListProps) {
  const { files, setFiles } = props;

  const removeFile = (file: File) => () => {
    const newFiles = files.filter((f) => f !== file);

    setFiles((prevState) => [...newFiles]);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        listStyle: "none",
        p: 0.5,
        m: 0,
      }}
    >
      {files.map((file: File, index: number) => {
        const icon = <AttachFileIcon />;

        return (
          <ListItem key={index} >
            <Chip
              icon={icon}
              label={`${file.name?.substring(0, 20)}${
                file.name?.length > 20 ? "..." : ""
              }`}
              onDelete={removeFile(file)}
            />
          </ListItem>
        );
      })}
    </Box>
  );
}
