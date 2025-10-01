import React, { useEffect, useState } from "react";
import {
  motion,
  useAnimation,
  TargetAndTransition,
  VariantLabels,
  LegacyAnimationControls,
  Variants,
} from "framer-motion";
import { Box, Title } from "@mantine/core";

interface LineProps {
  type: string;
  text: string;
}

const languages = {
  en: [
    { type: "heading1", text: "Your one stop for better conversations" },
    { type: "heading2", text: "Speak English." },
    { type: "heading2", text: "Simple, Fun & Enjoyable." },
  ],
  fr: [
    {
      type: "heading1",
      text: "Votre guichet unique pour de meilleures conversations",
    },
    { type: "heading2", text: "Parlez anglais." },
    { type: "heading2", text: "Simple, amusant et agréable." },
  ],
  es: [
    { type: "heading1", text: "Tu lugar único para mejores conversaciones" },
    { type: "heading2", text: "Habla inglés." },
    { type: "heading2", text: "Simple, divertido y agradable." },
  ],
  zh: [
    { type: "heading1", text: "一站式更好对话" },
    { type: "heading2", text: "说英语。" },
    { type: "heading2", text: "简单、有趣、愉快。" },
  ],
  ko: [
    { type: "heading1", text: "더 나은 대화를 위한 원스톱 서비스" },
    { type: "heading2", text: "영어로 말하세요." },
    { type: "heading2", text: "간단하고, 재미있고, 즐겁습니다." },
  ],
};

function AnimatedTextStagger({
  text,
  controls,
  type,
}: {
  text: string;
  controls:
    | boolean
    | LegacyAnimationControls
    | VariantLabels
    | TargetAndTransition
    | undefined;
  type: string;
}) {
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.03, delayChildren: 0.05 },
    },
  };

  const letter: Variants = {
    hidden: { opacity: 0, y: 8, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -8,
      scale: 0.95,
      transition: { duration: 0.3, ease: "easeIn" },
    },
  };

  return (
    <Title
      size={type === "heading1" ? "1rem" : "2rem"}
      fw={type === "heading1" ? 300 : 500}
      style={{ display: "block", margin: 8, color: "#0B1D3A" }}
    >
      <motion.span
        variants={container}
        initial="hidden"
        animate={controls}
        exit="exit"
        style={{ display: "inline-block", overflow: "hidden" }}
      >
        {Array.from(text).map((char, i) => (
          <motion.span
            key={i}
            variants={letter}
            style={{
              display: "inline-block",
              whiteSpace: char === " " ? "pre" : "normal",
              margin: 0,
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </Title>
  );
}

export default function LanguageRotator({
  interval = 5000,
}: {
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const controls = useAnimation();

  const langKeys: (keyof typeof languages)[] = ["fr", "es", "zh", "ko", "en"];
  const activeLang = languages[langKeys[index]];

  useEffect(() => {
    controls.start("visible");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      // Animate out first
      controls.start("exit").then(() => {
        setIndex((i) => (i + 1) % langKeys.length);
      });
    }, interval);
    return () => clearInterval(id);
  }, [interval, langKeys.length, controls]);

  useEffect(() => {
    controls.set("hidden");
    requestAnimationFrame(() => {
      controls.start("visible");
    });
  }, [index, controls]);

  return (
    <div>
      {activeLang.map((line: LineProps, i: number) => (
        <Box key={i} mb="sm">
          <AnimatedTextStagger
            text={line.text}
            controls={controls}
            type={line.type}
          />
        </Box>
      ))}
    </div>
  );
}
