import React from "react";
import { motion, Variants } from "framer-motion";

interface WrapperProps {
  children: React.ReactNode;
}
const Wrapper = ({ children }: WrapperProps) => {
  return <span className="word-wrapper">{children}</span>;
};

const tagMap = {
  paragraph: "p",
  heading1: "h1",
  heading2: "h2",
};

interface AnimatedCharactersProps {
  text: string;
  type: keyof typeof tagMap;
}

const AnimatedCharacters1 = ({ text, type }: AnimatedCharactersProps) => {
  // Parent container variant to handle stagger
  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04, // stagger letters sequentially
      },
    },
  };

  // Individual character animation
  const item: Variants = {
    hidden: {
      y: "200%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        ease: [0.455, 0.03, 0.515, 0.955],
        duration: 0.65,
      },
    },
  };

  // Split text into words and characters
  const splitWords = text.split(" ");
  const words: string[][] = splitWords.map((w) => [...w.split(""), "\u00A0"]);

  const Tag = tagMap[type];

  return React.createElement(
    motion[Tag], // make the tag motion-enabled
    { variants: container, initial: "hidden", animate: "visible" },
    words.map((word, wordIndex) => (
      <Wrapper key={wordIndex}>
        {word.map((char, charIndex) => (
          <span
            key={charIndex}
            style={{ overflow: "hidden", display: "inline-block" }}
          >
            <motion.span style={{ display: "inline-block" }} variants={item}>
              {char}
            </motion.span>
          </span>
        ))}
      </Wrapper>
    ))
  );
};

export default AnimatedCharacters1;
