"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ChatWindow from "./components/ChatWindow";
import { Grid, Popover, useMediaQuery, useTheme } from "@mui/material";
import ChatInput from "./components/ChatInput";
import { UploadDocumentsDialog } from "./components/UploadDocumentsDialog";
import DocumentsList from "./components/DocumentsList";

async function convertFilesToDataURLs(
  files: File[]
): Promise<
  { type: "file"; filename: string; mediaType: string; url: string }[]
> {
  return Promise.all(
    Array.from(files).map(
      (file) =>
        new Promise<{
          type: "file";
          filename: string;
          mediaType: string;
          url: string;
        }>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            resolve({
              type: "file",
              filename: file.name,
              mediaType: file.type,
              url: reader.result as string, // Data URL
            });
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
    )
  );
}

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // xs + sm
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handlePopoverOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);

  const { messages, sendMessage, status, stop} = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });
  async function handleSendMessage(content: string) {
    const fileParts =
      files && files.length > 0 ? await convertFilesToDataURLs(files) : [];

    await sendMessage({
      role: "user",
      parts: [{ type: "text", text: content }, ...fileParts],
    });
  }

  const handleClickOpen = () => {
    setDialogOpen(true);
  };

  const handleDialogClose = (newFiles: File[]) => {
    if (!newFiles.length) {
      setDialogOpen(false);

      return;
    }
    setFiles([...files, ...newFiles]);
    setDialogOpen(false);
  };
  return (
    <Grid container sx={{ marginTop: "64px" }}>
      <Grid
        size={{ md: 12 }}
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          px: 4,
        }}
      >
        <ChatWindow isMobile={isMobile} messages={messages} />

        <ChatInput
          handleSendMessage={handleSendMessage}
          handleClickOpen={handleClickOpen}
          handlePopoverOpen={handlePopoverOpen}
          onStop={stop}
          showPopoverButton={!!files.length}
          isMobile={isMobile}
          status={status}
        />
        <Popover
          open={open}
          color=""
          anchorEl={anchorEl}
          onClose={handlePopoverClose}
          anchorOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
        >
          {files?.length ? (
            <DocumentsList files={files} setFiles={setFiles} />
          ) : null}
        </Popover>

        <UploadDocumentsDialog open={dialogOpen} onClose={handleDialogClose} />
      </Grid>
    </Grid>
  );
}
