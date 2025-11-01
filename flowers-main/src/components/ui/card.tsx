"use client";

import * as RadioGroup from "@radix-ui/react-radio-group";
import { styled } from "@stitches/react";

interface Option {
  id: string;
  title: string;
}

interface CardSelectorProps {
  options: Option[];
  value?: string; // ✅ 使用受控 value
  onChange?: (value: string) => void;
}

// 外層容器
const StyledRadioGroup = styled(RadioGroup.Root, {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  alignItems: "center",
});

// 單個選項樣式
const StyledRadioItem = styled(RadioGroup.Item, {
  all: "unset",
  width: "582px",
  height: "16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "52px 51px",
  borderRadius: "28px",
  border: "4px solid #FFCCF8",
  background: "linear-gradient(135deg, #FFECEC, white, #E5C4F6)",
  boxShadow: "0px 0px 26px 13px rgba(110, 107, 217, 0.15)",
  backdropFilter: "blur(25.26px)",
  fontFamily: '"Noto Serif TC", serif',
  fontSize: "32px",
  fontWeight: "900",
  color: "#3C3C3C",
  textAlign: "center",
  cursor: "pointer",
  transition: "transform 0.2s ease-in-out, box-shadow 0.3s ease-in-out",
  overflow: "hidden",

  "&:hover": {
    transform: "scale(1.05)",
  },
  '&[data-state="checked"]': {
    border: "4px solid #D16EFF",
    boxShadow: "0px 0px 30px rgba(147, 51, 234, 0.6)",
    background: "rgba(255, 255, 255, 0.85)",
  },
});

export function CardSelector({ options, value, onChange }: CardSelectorProps) {
  return (
    <StyledRadioGroup value={value} onValueChange={onChange}>
      {options.map((option) => (
        <StyledRadioItem key={option.id} value={option.id}>
          {option.title}
        </StyledRadioItem>
      ))}
    </StyledRadioGroup>
  );
}
