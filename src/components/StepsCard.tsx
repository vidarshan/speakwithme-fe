import React from "react";
import { motion } from "motion/react";
import { Card, Center, Flex, Grid, Title } from "@mantine/core";

interface StepsCardProps {
  title: string;
  subheading: string;
  description: string;
  icon: React.ReactElement;
}

const StepsCard: React.FC<StepsCardProps> = ({
  title,
  subheading,
  description,
  icon,
}) => {
  return (
    <Grid.Col span={{ xs: 12, sm: 4, md: 4, lg: 4, xl: 4 }}>
      <motion.div
        style={{ height: "100%" }}
        whileHover={{
          scale: 1.05,
          x: [0, 0, 5, 0, 0, 0], // shake horizontally
        }}
        transition={{
          duration: 0.4, // speed of shake
          ease: "easeInOut",
        }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => console.log("hover started!")}
      >
        <Card h="100%" bg="blue" shadow="xl">
          <Flex h="100%" direction="column" justify="center">
            <Title fw={600} c="white" order={3} ta="center">
              {title}
            </Title>
            <Title fw={500} c="white" order={3} ta="center">
              {subheading}
            </Title>
            <Title fw={300} c="white" order={4} ta="center">
              {description}
            </Title>
            <Center mt="xs">{icon}</Center>
          </Flex>
        </Card>
      </motion.div>
    </Grid.Col>
  );
};

export default StepsCard;
