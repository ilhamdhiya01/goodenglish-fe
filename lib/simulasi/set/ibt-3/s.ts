import type { SpeakingIbt } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 3, Speaking: no. 1–7 Listen and Repeat, 8–11 Take an Interview.

export const S: SpeakingIbt = {
  ulang: {
    konteks:
      "You are a new volunteer at a city recycling center, learning to give directions to residents. Listen to the coordinator and repeat what she says. Repeat only once.",
    soal: [
      { audio: "u1.mp3", teks: "Cardboard goes over there." },
      { audio: "u2.mp3", teks: "Could you rinse these bottles first?" },
      {
        audio: "u3.mp3",
        teks: "We don't take broken glass or light bulbs.",
      },
      {
        audio: "u4.mp3",
        teks: "Please flatten your boxes before they go in the bin.",
      },
      {
        audio: "u5.mp3",
        teks: "If that bag is too heavy, we can carry it for you.",
      },
      {
        audio: "u6.mp3",
        teks: "The blue container is for paper, and the green one beside it is for cans.",
      },
      {
        audio: "u7.mp3",
        teks: "Old paint should be taken to the building behind the office, where someone will help you unload it.",
      },
    ],
  },
  wawancara: {
    konteks:
      "You have agreed to take part in a study about how people learn new skills. The interviewer will ask you four questions.",
    soal: [
      {
        audio: "w1.mp3",
        teks: "Hello, and thank you for talking with me about learning new skills. First, think of a skill you have learned outside of school, such as playing an instrument or riding a motorcycle. What was it, and how did you learn it?",
      },
      {
        audio: "w2.mp3",
        teks: "When you are learning something difficult, what usually makes you want to give up, and what helps you keep going?",
      },
      {
        audio: "w3.mp3",
        teks: "These days, many people learn new skills from online videos instead of taking lessons with a teacher. What do you think they gain, and what do they miss?",
      },
      {
        audio: "w4.mp3",
        teks: "Finally, imagine you had a year of free time for learning. Do you think it would be better to become very good at one skill or to learn the basics of several? Why?",
      },
    ],
  },
};
