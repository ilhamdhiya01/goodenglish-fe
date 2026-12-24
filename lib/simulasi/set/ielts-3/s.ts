import type { Speaking } from "@/lib/simulasi/ielts.types";

export const S: Speaking = {
  part1: [
    {
      topik: "Mornings",
      soal: [
        {
          teks: "Let's talk about your mornings. What is the first thing you do after you wake up?",
          audio: "s1-1.mp3",
        },
        {
          teks: "Were your mornings different when you were a child?",
          audio: "s1-2.mp3",
        },
        {
          teks: "Would you like to have more time in the morning? Why?",
          audio: "s1-3.mp3",
        },
      ],
    },
    {
      topik: "Shopping",
      soal: [
        {
          teks: "Now let's talk about shopping. What kind of shops do you like going to?",
          audio: "s1-4.mp3",
        },
        {
          teks: "What do you usually do if a shop is very crowded?",
          audio: "s1-5.mp3",
        },
        {
          teks: "What was the last thing you bought for yourself?",
          audio: "s1-6.mp3",
        },
      ],
    },
    {
      topik: "Photos",
      soal: [
        {
          teks: "Now let's talk about photos. What do you usually take photos of?",
          audio: "s1-7.mp3",
        },
        {
          teks: "Do you prefer taking photos or being in them? Why?",
          audio: "s1-8.mp3",
        },
        {
          teks: "Do you ever print your photos? Why, or why not?",
          audio: "s1-9.mp3",
        },
      ],
    },
  ],
  part2: {
    pengantar: {
      teks: "In this part, I would like you to speak on your own about the topic on your card. You have one minute to prepare, and you can make notes if you want to. After that, please speak for one to two minutes.",
      audio: "s2.mp3",
    },
    kartu: {
      judul: "Describe a household job that you do not mind doing.",
      poin: ["what the job is", "when you usually do it", "how you do it"],
      akhir: "and explain why you do not mind doing this job.",
    },
  },
  part3: [
    {
      teks: "We have been talking about a household job that you do not mind doing. Now I would like to ask you some more general questions about housework. Why do some people find it difficult to keep their homes tidy?",
      audio: "s3-1.mp3",
    },
    {
      teks: "Do older and younger people have different ideas about how housework should be shared? In what way?",
      audio: "s3-2.mp3",
    },
    {
      teks: "What effects can it have on children if their parents do all the housework for them?",
      audio: "s3-3.mp3",
    },
    {
      teks: "Should governments pay people who stay at home to look after their house and family? Why, or why not?",
      audio: "s3-4.mp3",
    },
    {
      teks: "How do you think the way people do housework will change in the next twenty years?",
      audio: "s3-5.mp3",
    },
  ],
};
