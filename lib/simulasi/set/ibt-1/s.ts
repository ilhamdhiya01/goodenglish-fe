import type { SpeakingIbt } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 1, Speaking: no. 1–7 Listen and Repeat, 8–11 Take an Interview.

export const S: SpeakingIbt = {
  ulang: {
    konteks:
      "You are starting a new job as a receptionist at a hair salon. The owner is showing you how to speak to customers. Listen to her and repeat what she says. Repeat only once.",
    soal: [
      { audio: "u1.mp3", teks: "Please have a seat." },
      { audio: "u2.mp3", teks: "Your stylist will be right out." },
      {
        audio: "u3.mp3",
        teks: "Can I get you some water or tea?",
      },
      {
        audio: "u4.mp3",
        teks: "You can hang your coat on the hook behind you.",
      },
      {
        audio: "u5.mp3",
        teks: "Is it just a haircut today, or would you like color too?",
      },
      {
        audio: "u6.mp3",
        teks: "If the water feels too hot while we wash your hair, please let us know.",
      },
      {
        audio: "u7.mp3",
        teks: "Let's book your next visit before you leave, because our Saturday appointments usually fill up two weeks ahead.",
      },
    ],
  },
  wawancara: {
    konteks:
      "You have agreed to take part in a survey about lunch habits and cooking. The interviewer will ask you four questions.",
    soal: [
      {
        audio: "w1.mp3",
        teks: "Hello, and thank you for taking part in our survey about lunch and cooking. To begin, please tell me about your lunch on a busy day. What do you usually eat, and where do you eat it?",
      },
      {
        audio: "w2.mp3",
        teks: "Now think of a meal that you or someone you know made at home recently. What was it, and what did you like or dislike about it?",
      },
      {
        audio: "w3.mp3",
        teks: "Some people bring lunch from home, while others buy something when they get hungry. Which do you think is better for people with busy schedules, and why?",
      },
      {
        audio: "w4.mp3",
        teks: "Some people believe that all high schools should teach students how to cook. Do you agree or disagree with this idea? Please give reasons for your opinion.",
      },
    ],
  },
};
