import type { Speaking } from "@/lib/simulasi/ielts.types";

export const S: Speaking = {
  part1: [
    {
      topik: "Work or studies",
      soal: [
        {
          audio: "s1-1.mp3",
          teks: "Let's talk about your work or studies. What do you do on a normal weekday?",
        },
        {
          audio: "s1-2.mp3",
          teks: "Which part of your work or studies do you enjoy most?",
        },
        {
          audio: "s1-3.mp3",
          teks: "What time of day is best for you to work or study? Why?",
        },
      ],
    },
    {
      topik: "Music",
      soal: [
        {
          audio: "s1-4.mp3",
          teks: "Now let's talk about music. When do you usually listen to music?",
        },
        {
          audio: "s1-5.mp3",
          teks: "Is there a song that always makes you feel happy?",
        },
        {
          audio: "s1-6.mp3",
          teks: "Has your taste in music changed since you were a child? How?",
        },
      ],
    },
    {
      topik: "The weather",
      soal: [
        {
          audio: "s1-7.mp3",
          teks: "Now let's talk about the weather. What is the weather usually like where you live?",
        },
        {
          audio: "s1-8.mp3",
          teks: "What do you like to do on a rainy day?",
        },
        {
          audio: "s1-9.mp3",
          teks: "Do you ever change your plans because of the weather?",
        },
      ],
    },
  ],
  part2: {
    pengantar: {
      audio: "s2.mp3",
      teks: "In this part, I'm going to give you a card with a topic on it. I'd like you to speak about the topic for one to two minutes. First, you'll have one minute to prepare, and you can make notes if you want to.",
    },
    kartu: {
      judul: "Describe the view from a window that you often look out of.",
      poin: [
        "where this window is",
        "what you can see from it",
        "how the view changes at different times",
      ],
      akhir: "and explain how you feel when you look out of this window.",
    },
  },
  part3: [
    {
      audio: "s3-1.mp3",
      teks: "You've been talking about the view from a window. Now I'd like to ask you some more general questions about views and windows. What kinds of views do people usually like to have from their homes?",
    },
    {
      audio: "s3-2.mp3",
      teks: "How is working in a room with windows different from working in a room without any?",
    },
    {
      audio: "s3-3.mp3",
      teks: "Why are some people willing to pay much more for a hotel room with a good view?",
    },
    {
      audio: "s3-4.mp3",
      teks: "How can a very tall new building affect the people who already live near it?",
    },
    {
      audio: "s3-5.mp3",
      teks: "Do you think natural light will become more important to people choosing a home in the future? Why, or why not?",
    },
  ],
};
