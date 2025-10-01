import { Box, Button, Container, Flex, Title } from "@mantine/core";
import React from "react";
import { motion } from "motion/react";
import AnimatedTextSimple from "./AnimatedCharacters";

const HomeSection = () => {
  return (
    <Container h="calc(100% - 4rem)" size="xl">
      <Flex
        h="100%"
        style={{ position: "relative" }}
        justify="space-between"
        align="center"
      >
        <Box>
          <Title fw={800} mb="xl" tt="uppercase" c="blue" order={1}>
            Speakwithme!
          </Title>
          <AnimatedTextSimple />
          <Button mt="md" size="lg">
            Book now
          </Button>
        </Box>
        <motion.img
          src="https://placehold.co/1000x1000"
          alt="animated shape"
          style={{ width: 200, height: 200 }}
          animate={{
            borderRadius: ["20%", "40%", "60%", "40%", "20%"], // blob-like morph
            scale: [1, 1.1, 0.9, 1], // subtle pulse
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "mirror", // bounce back instead of restarting
            ease: "easeInOut",
          }}
        />
      </Flex>
    </Container>
  );
};

export default HomeSection;
