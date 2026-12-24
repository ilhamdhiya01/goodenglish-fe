import type { SpeakingIbt } from "@/lib/simulasi/ibt.types";

// TOEFL iBT Set 2, Speaking: no. 1–7 Listen and Repeat, 8–11 Take an Interview.

export const S: SpeakingIbt = {
  ulang: {
    konteks:
      "It is your first week on the crew of a small passenger ferry. An experienced crew member is showing you what to say to people on board. Repeat each sentence after her. Repeat only once.",
    soal: [
      { audio: "u1.mp3", teks: "Watch your step, please." },
      { audio: "u2.mp3", teks: "The seats upstairs have better views." },
      {
        audio: "u3.mp3",
        teks: "Does anyone need help getting down the stairs?",
      },
      {
        audio: "u4.mp3",
        teks: "Life jackets are kept in the boxes under your seats.",
      },
      {
        audio: "u5.mp3",
        teks: "Children can go out on the deck, but only with an adult.",
      },
      {
        audio: "u6.mp3",
        teks: "The crossing takes about forty minutes, and we'll let you know when we're almost there.",
      },
      {
        audio: "u7.mp3",
        teks: "Anyone who feels sick should sit near the middle of the boat, since that part moves the least.",
      },
    ],
  },
  wawancara: {
    konteks:
      "You have agreed to take part in a study about how people spend their free time outside the home. The interviewer will ask you four questions.",
    soal: [
      {
        audio: "w1.mp3",
        teks: "Hi, and thanks for joining our study on how people spend their free time outside the home. First, please tell me about the last time you went out just for fun. Where did you go, and what did you do there?",
      },
      {
        audio: "w2.mp3",
        teks: "When you go out in your free time, do you usually make plans in advance or decide at the last minute? Why does that work better for you?",
      },
      {
        audio: "w3.mp3",
        teks: "Some people say that going out has become too expensive. Others say there are still plenty of enjoyable things to do for free. What is your opinion, and why?",
      },
      {
        audio: "w4.mp3",
        teks: "Imagine that your city wants more people to spend their free time outside instead of at home. What is the most useful thing it could do, and why do you think it would work?",
      },
    ],
  },
};
