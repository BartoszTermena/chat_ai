"use client";

import {
  Card,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import React, { useEffect, useRef } from "react";
import { TextUIPart, UIMessage } from "ai";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";

interface ChatWindowProps {
  messages: UIMessage[];
  isMobile: boolean;
}

export default function ChatWindow({ messages, isMobile }: ChatWindowProps) {
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = React.useCallback(() => {
    messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  return (
    <Card
      sx={{
        backgroundColor: "transparent",
        overflowY: "scroll",
        height: "75vh",
        width: "auto",
        clipPath: "inset(0 round 9px)",
        marginY: "1rem",
        marginX: !isMobile ? "2rem" : "",
      }}
    >
      <CardContent>
        <List>
          {!messages.length ? (
            <ListItem
              alignItems="flex-start"
              sx={{
                textAlign: "left",
              }}
            >
              <ListItemAvatar>
                <SmartToyOutlinedIcon color="info" fontSize="large" />
              </ListItemAvatar>

              <ListItemText
                sx={{ marginTop: "1rem" }}
                primary={
                  <React.Fragment>How can i assist you today?</React.Fragment>
                }
              />
            </ListItem>
          ) : (
            ""
          )}

          {messages.map((msg: UIMessage, index: number) => {
            return (
              <ListItem
                sx={[
                  msg.role === "user" && {
                    textAlign: "left",
                    float: "right",
                    width: "fit-content",
                    minWidth: "fit-content",
                    backgroundColor: "rgba(0,0,0,0.1)",
                    borderRadius: "14px",
                  },
                ]}
                key={msg.id}
                alignItems="flex-start"
              >
                {msg.role === "assistant" ? (
                  <ListItemAvatar color="info">
                    <SmartToyOutlinedIcon color="info" fontSize="large" />
                  </ListItemAvatar>
                ) : (
                  ""
                )}

                {(msg.parts as TextUIPart[]).map(
                  (part: TextUIPart, index: number) =>
                    part.type === "text" && !!part.text ? (
                      <span
                        style={{
                          marginTop: msg.role === "assistant" ? "1rem" : "",
                        }}
                        key={index}
                      >
                        {part.text}
                      </span>
                    ) : (
                      ""
                    )
                )}
              </ListItem>
            );
          })}
        </List>
      </CardContent>
      <div ref={messagesEndRef}></div>
    </Card>
  );
}
