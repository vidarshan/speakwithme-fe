"use client";
import Image from "next/image";
import styles from "./page.module.css";
import {
  Accordion,
  AppShell,
  Avatar,
  Blockquote,
  Box,
  Burger,
  Button,
  Card,
  Center,
  Container,
  Divider,
  Flex,
  Grid,
  Group,
  Paper,
  Popover,
  Select,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import "@mantine/core/styles.css";
import backgroundHeader from "../../public/header.webp";
import { AiOutlineMessage } from "react-icons/ai";
import { useEffect, useRef, useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";
import { FaPeoplePulling, FaQuoteLeft } from "react-icons/fa6";
import { LuMonitor } from "react-icons/lu";
import { TbMessageCircle } from "react-icons/tb";
import { HiStar } from "react-icons/hi";
import { motion } from "motion/react";
import StepsCard from "@/components/StepsCard";

import AnimatedCharacters from "@/components/AnimatedCharacters";
import HomeSection from "@/components/HomeSection";
import ScrollText from "@/components/ScrollText";
import AnimatedCharacters1 from "@/components/ScrollText";

interface LanguageItem {
  title: string;
  line1: string;
  line2: string;
}

interface RotatingLanguageProps {
  languageObj: LanguageItem;
}

export default function Home() {
  const [opened, { toggle }] = useDisclosure();

  const items = [
    "Card 1",
    "Card 2",
    "Card 4",
    "Card 5",
    "Card 6",
    "Card 7",
    "Card 8",
    "Card 9",
    "Card 10",
    "Card 1",
    "Card 2",
    "Card 4",
    "Card 5",
    "Card 6",
    "Card 7",
    "Card 8",
    "Card 9",
    "Card 10",
  ];

  const data = [
    {
      value: "How are the lessons conducted?",
      emoji: "🙂",
      description:
        "You can choose online (Zoom/Google Meet) or in-person in downtown Vancouver.",
    },
    {
      value: "What types of classes are available?",
      emoji: "🙂",
      description:
        "We offer conversation, business English, and test prep (IELTS/TOEFL). Customized speaking practice for exam preparation is also included",
    },
    {
      value: "Do you offer a free trial?",
      emoji: "🙂",
      description: " Yes, we provide a 30-minute free trial lesson.",
    },
    {
      value: "Is there homework?",
      emoji: "🙂",
      description:
        "Homework is customized—more if you want, less if you find it difficult.",
    },
    {
      value: "What’s your cancellation/refund policy?",
      emoji: "🙂",
      description:
        "You can cancel free of charge up to one day before the class; later cancellations will be charged. We don’t have bundles yet, and you can request a full refund anytime.",
    },
  ];

  const faqs = data.map((item) => (
    <Accordion.Item key={item.value} value={item.value}>
      <Accordion.Control icon={item.emoji}>{item.value}</Accordion.Control>
      <Accordion.Panel>{item.description}</Accordion.Panel>
    </Accordion.Item>
  ));

  const [index, setIndex] = useState(0);
  const cards = [
    { id: 1, text: "Card 1" },
    { id: 2, text: "Card 2" },
    { id: 3, text: "Card 3" },
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 3000); // every 3s
    return () => clearInterval(interval);
  }, []);

  // Placeholder text data, as if from API

  return (
    <Container
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      p={0}
      fluid
    >
      <Flex
        bg="red"
        pos="fixed"
        top={0}
        p="sm"
        w="100%"
        justify="space-between"
        align="center"
        style={{
          zIndex: 1000,
          backgroundColor: "rgba(255, 255, 255, 0.1)", // light transparent background
          backdropFilter: "blur(8px)", // subtle blur of content behind
          WebkitBackdropFilter: "blur(8px)", // Safari support
        }}
      >
        <Box>
          <Burger
            opened={opened}
            // onClick={() => setOpened((o) => !o)}
            size="sm"
          />
        </Box>
        <Flex align="center">
          <Popover
            radius="md"
            width={200}
            position="bottom"
            withArrow
            shadow="md"
          >
            <Popover.Target>
              <Button variant="light">English</Button>
            </Popover.Target>
            <Popover.Dropdown bg="transparent">
              <Flex gap="xs" direction="column">
                <Button variant="light" size="xs" fullWidth>
                  Spanish
                </Button>
                <Button variant="light" size="xs" fullWidth>
                  French
                </Button>
                <Button variant="light" size="xs" fullWidth>
                  Korean
                </Button>
                <Button variant="light" size="xs" fullWidth>
                  Chinese
                </Button>
              </Flex>
            </Popover.Dropdown>
          </Popover>
          <AnimatedCharacters1 text="This a scroll text" type="h1" />
          <Button ml="xs">Log in | Sign up</Button>
        </Flex>
      </Flex>

      <Container p={0} h="100vh" fluid>
        <HomeSection />
        <Container
          style={{
            borderTopLeftRadius: "0.8rem",
            borderTopRightRadius: "0.8rem",
          }}
          mih="4rem"
          p="lg"
          bg="blue"
          fluid
        >
          <Text c="white" fw={500} ta="center">
            “Our mission is to help you build strong conversational English
            skills so that you can connect with others, adapt quickly, and feel
            at home in any corner of the world!”
          </Text>
        </Container>
        <Container pt="xl" bg="#cfe9ff" fluid>
          <Title tt="uppercase" c="blue" order={3} ta="center">
            Our Story
          </Title>
          <Center>
            <video
              style={{
                borderRadius: "1.6rem",
                padding: 0,
                width: "fit-content",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
              }}
              height={600}
              controls
              loop
            >
              <source
                src="https://res.cloudinary.com/dury4s2jk/video/upload/v1759177967/company_v7ahn6.mp4"
                type="video/mp4"
              />
              Your browser does not support HTML video.
            </video>
          </Center>
        </Container>

        <Container pt="xl" pb="xl" fluid>
          <Title tt="uppercase" c="blue" order={3} ta="center">
            {"What's"} next?
          </Title>
          <Title order={4} mt="xl" fw={500} ta="center">
            We’ve made it simple for you!
          </Title>
          <Title order={4} fw={500} ta="center">
            follow these steps and begin your SPEAKWITHME experience today.
          </Title>
        </Container>
        <Container size="xl">
          <Grid>
            <StepsCard
              title="STEP 1"
              subheading="Pick a Date !"
              description="Check your email for reminders! Also, if you wish to cancel or reschedule, a 24 hour notice for your speaker is required :)"
              icon={<IoCalendarOutline color="white" size={50} />}
            />
            <StepsCard
              title="STEP 2"
              subheading="In-person or Online?"
              description="Try them both! there’s definitely a lot more flexibiility with
                  online classes!"
              icon={
                <>
                  {" "}
                  <FaPeoplePulling color="white" size={50} />
                  <Title size="xl" c="white" mx="sm" fw={300}>
                    |
                  </Title>
                  <LuMonitor color="white" size={50} />
                </>
              }
            />
            <StepsCard
              title="STEP 3"
              subheading="Pick your speaker!"
              description="Get to know our speakers!"
              icon={
                <Center mt="xs">
                  <Button size="lg" variant="white">
                    Book Now
                  </Button>
                </Center>
              }
            />
          </Grid>
        </Container>

        <Container pt="xl" pb="xl" fluid>
          <Title tt="uppercase" c="blue" order={3} ta="center">
            Learning Together, Laughing Together!
          </Title>
          <Container
            pos="relative"
            style={{ width: "100%", height: "700px" }} // adjust height as needed
          >
            {/* Top Left */}
            <Image
              style={{ position: "absolute", top: 0, left: 0 }}
              width={450}
              height={280}
              src="https://placehold.co/600x400"
              alt="corner-img"
              unoptimized
            />

            {/* Top Right */}
            <Image
              style={{ position: "absolute", top: 0, right: 0 }}
              width={450}
              height={280}
              src="https://placehold.co/600x400"
              alt="corner-img"
              unoptimized
            />

            {/* Bottom Left */}
            <Image
              style={{ position: "absolute", bottom: 0, left: 0 }}
              width={450}
              height={280}
              src="https://placehold.co/600x400"
              alt="corner-img"
              unoptimized
            />

            {/* Bottom Right */}
            <Image
              style={{ position: "absolute", bottom: 0, right: 0 }}
              width={450}
              height={280}
              src="https://placehold.co/600x400"
              alt="corner-img"
              unoptimized
            />

            {/* Center (on top of all others) */}
            <Image
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 10,
                boxShadow: "0px 8px 20px rgba(0,0,0,0.25)", // makes it pop
                border: "6px solid white", // like a polaroid frame
              }}
              width={450}
              height={280}
              src="https://placehold.co/600x400"
              alt="center-img"
              unoptimized
            />
          </Container>
        </Container>

        <Container pt="xl" pb="xl" fluid>
          <Title tt="uppercase" c="blue" order={3} ta="center">
            Reviews
          </Title>
          <Box style={{ display: "flex", overflowX: "auto" }} p="lg">
            {items.map((item, index) => (
              <Blockquote
                key={index}
                style={{
                  position: "relative",
                  minWidth: "400px",
                }}
                mr="lg"
                color="blue"
                cite="– Forrest Gump"
                icon={<Avatar src="https://placehold.co/600x400" radius="xl" />}
                mt="xl"
              >
                <Group>
                  <HiStar color="#fed526" size={28} />
                  <HiStar color="#fed526" size={28} />
                  <HiStar color="#fed526" size={28} />
                  <HiStar color="#fed526" size={28} />
                  <HiStar color="#fed526" size={28} />
                </Group>
                <Text mt="xs">
                  I really enjoyed these English classes! The teacher explained
                  grammar in a very simple way and always gave real-life
                  examples. I feel much more confident speaking in daily
                  conversations now.
                </Text>
              </Blockquote>
            ))}
          </Box>
        </Container>
        <Container pt="xl" pb="xl" fluid>
          <Title tt="uppercase" c="blue" order={3} ta="center">
            Frequently Asked Questions
          </Title>
          <Container size="lg">
            <Accordion defaultValue="Apples" variant="separated">
              {faqs}
            </Accordion>
          </Container>
        </Container>
      </Container>
    </Container>
  );
}
