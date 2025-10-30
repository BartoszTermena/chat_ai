"use client";

import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import { useState, useRef } from "react";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import AttachmentIcon from "@mui/icons-material/Attachment";

interface ChatInputProps {
  handleSendMessage: (text: string) => Promise<void>;
  handleClickOpen: () => void;
  handlePopoverOpen: (event: React.MouseEvent<HTMLElement>) => void;
  showPopoverButton: boolean;
  isMobile: boolean;
  onStop: () => void;
  status: string;
}

export default function ChatInput({
  handleSendMessage,
  handleClickOpen,
  handlePopoverOpen,
  showPopoverButton,
  isMobile,
  onStop,
  status,
}: ChatInputProps) {
  const [chat, setChat] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const initSpeech = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition error");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-EN";

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        transcript += event.results[i][0].transcript;
      }

      setChat(transcript);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        handleSubmit(transcript);
      }, 2000);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
  };

  const toggleListening = () => {
    if (!recognitionRef.current) initSpeech();

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
    } else {
      recognitionRef.current?.start();
      setListening(true);
    }
  };

  const handleSubmit = (text?: string) => {
    const message = text !== undefined ? text : chat;
    if (message.trim() === "") return;

    handleSendMessage(message.trim());
    setChat("");

    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        marginX: !isMobile ? "2rem" : "",
      }}
    >
      <TextField
        focused
        id="outlined"
        color="secondary"
        variant="outlined"
        label="Start Chat"
        value={chat}
        onChange={(e) => setChat(e.target.value)}
        onKeyDown={(ev) => {
          if (ev.key === "Enter") {
            handleSubmit();
            ev.preventDefault();
          }
        }}
        sx={{ width: "100%" }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              {showPopoverButton ? (
                <Tooltip title="Attached Files">
                  <IconButton
                    edge="start" sx={{marginRight: "0.5rem"}}
                    aria-label="info"
                    onClick={handlePopoverOpen}
                  >
                    <AttachmentIcon color="primary" />
                  </IconButton>
                </Tooltip>
              ) : null}

              <Tooltip title="Attach a File">
                <IconButton
                  disabled={status === "submitted"}
                  edge="start" sx={{marginRight: "0.5rem"}}
                  aria-label="upload"
                  onClick={handleClickOpen}
                >
                  <FileUploadIcon color="info" />
                </IconButton>
              </Tooltip>
              <Tooltip title={listening ? "Stop Talking" : "Start Talking"}>
                <IconButton
                  disabled={status === "submitted"}
                  edge="start" sx={{marginRight: "0.5rem"}}
                  aria-label="voice"
                  onClick={toggleListening}
                  color={listening ? "primary" : "default"}
                >
                  {listening ? (
                    <MicIcon color="info" />
                  ) : (
                    <MicOffIcon color="info" />
                  )}
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {status === "submitted" && <CircularProgress size="20px" color="primary"/>}
              <Tooltip title={"Stop"}>
                <IconButton
                  disabled={!(status === "streaming" || status === "submitted")}
                  edge="end"
                  aria-label="stop"
                  onClick={onStop}
                  color={listening ? "primary" : "default"}
                ></IconButton>
              </Tooltip>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
}
