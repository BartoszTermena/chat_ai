import React, { useEffect, useState } from "react";
import { Dialog, Button, DialogActions } from "@mui/material";
import DropZone from "@/app/shared/DropZone";

export interface UploadDocumentsDialogProps {
  open: boolean;
  onClose: (value: File[]) => void;
}

export function UploadDocumentsDialog(props: UploadDocumentsDialogProps) {
  const { onClose, open } = props;

  const [files, setFiles] = useState<File[]>([]);

  const handleDialogClose = (close: boolean) => {
    if (!close) {
      onClose([]);
    } else {
      onClose(files);
    }
  };

  useEffect(() => {
    if (open) setFiles([])
  }, [open])

  return (
    <Dialog  open={open} onClose={onClose}>
      <DropZone files={files} setFiles={setFiles} />

      <DialogActions sx={{ marginTop: "auto" }}>
        <Button
          color="info"
          variant="contained"
          aria-label="Start chat"
          onClick={() => handleDialogClose(true)}
        >
          Upload
        </Button>
      </DialogActions>
    </Dialog>
  );
}
