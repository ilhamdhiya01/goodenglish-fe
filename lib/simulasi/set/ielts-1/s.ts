import type { Speaking } from "@/lib/simulasi/ielts.types";

export const S: Speaking = {
  part1: [
    {
      topik: "Your home",
      soal: [
        {
          teks: "Let's talk about your home. How easy is it for visitors to find your home?",
          audio: "s1-1.mp3",
        },
        {
          teks: "Where in your home do you like to relax? Why?",
          audio: "s1-2.mp3",
        },
        {
          teks: "Which thing in your home have you had for the longest time?",
          audio: "s1-3.mp3",
        },
      ],
    },
    {
      topik: "Cooking",
      soal: [
        {
          teks: "Now let's talk about cooking. How often do you cook?",
          audio: "s1-4.mp3",
        },
        {
          teks: "Is there a dish you would like to learn to make?",
          audio: "s1-5.mp3",
        },
        {
          teks: "What do you find most difficult about cooking?",
          audio: "s1-6.mp3",
        },
      ],
    },
    {
      topik: "Public transport",
      soal: [
        {
          teks: "Now let's talk about public transport. When did you last travel by bus or train?",
          audio: "s1-7.mp3",
        },
        {
          teks: "What do you usually do to pass the time on a journey?",
          audio: "s1-8.mp3",
        },
        {
          teks: "What would make public transport better in your area?",
          audio: "s1-9.mp3",
        },
      ],
    },
  ],
  part2: {
    pengantar: {
      teks: "Now I would like you to speak on your own about the topic on your card. First, you have one minute to prepare, and you can make notes if you want to. After that, please talk about the topic for one to two minutes.",
      audio: "s2.mp3",
    },
    kartu: {
      judul:
        "Describe a time when you chose something together with a group of people.",
      poin: [
        "what you had to choose",
        "who was in the group",
        "how the group came to a decision",
      ],
      akhir: "and explain whether you think it was the right choice.",
    },
  },
  part3: [
    {
      teks: "You have told me about a choice you made with a group. Now let's discuss making decisions with other people in general. What kinds of decisions do families often make together?",
      audio: "s3-1.mp3",
    },
    {
      teks: "Why do some people stay quiet when a group is trying to make a decision?",
      audio: "s3-2.mp3",
    },
    {
      teks: "Are people in villages more involved in decisions about their local area than people in large cities? Why, or why not?",
      audio: "s3-3.mp3",
    },
    {
      teks: "How can a group be affected when one person makes all the decisions?",
      audio: "s3-4.mp3",
    },
    {
      teks: "Do you think groups will make more of their decisions online, rather than face to face, in the future?",
      audio: "s3-5.mp3",
    },
  ],
};
