# Contoh jawaban untuk uji konsistensi. Suaranya buatan TTS, bukan pelajar sungguhan.
import json, subprocess, urllib.request, pathlib, sys
A = pathlib.Path("__FE__")
def node(kode):
    return json.loads(subprocess.run(["node","--experimental-strip-types","--no-warnings","--input-type=module","-e",
     'import {register} from "node:module";register("data:text/javascript,"+encodeURIComponent(`export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://%s/"+s.slice(2)+".ts").href,c)}return n(s,c)}`));'%A+kode],check=True,capture_output=True,text=True).stdout)
i = node(f'''const w=await import("{A}/lib/simulasi/soal-writing.ts");const {{WA}}=await import("{A}/lib/simulasi/set/ielts-1/wa.ts");const {{WU}}=await import("{A}/lib/simulasi/set/ielts-1/wu.ts");const {{S}}=await import("{A}/lib/simulasi/set/ielts-1/s.ts");
console.log(JSON.stringify({{a1:w.teksTugas(WA.task1,1),d:w.teksGrafik(WA.task1.grafik),a2:w.teksTugas(WA.task2,2),u1:w.teksTugas(WU.task1,1),S}}))''')
W = {
"ielts-task1a": dict(tugas="task1-academic", soal=i["a1"], data=i["d"], jawaban="""The pie charts compare where one theatre got its money from in 1994 and in 2024. There are six sources of income.

Overall, the theatre depended much less on the government in 2024, while ticket sales became the biggest source. Donations also grew a lot in this period.

In 1994, government grants was the largest part with 41%, but thirty years later it dropped to only 17%. In contrast, ticket sales increased from 32% to 38%, so it became the main income of the theatre. Food and drink sales doubled from 10% to 20%, which made it the second largest source in 2024.

Looking at the smaller sources, donations rised from 4% to 15%, almost four times higher than before. Room hire did not change and stayed at 7% in both years. Programme sales was the only small source that went down, from 6% to 3%.

In conclusion, the theatre now earn most of its money from the visitors and not from the government."""),
"ielts-task1u": dict(tugas="task1-umum", soal=i["u1"], jawaban="""Dear Sir or Madam,

I am writing about the roof repair in our building. I live in apartment 12 on the top floor, and since last Monday the noise is very loud every day.

The workers start at six in the morning, so my children cannot sleep and they are tired at school. I also work from home, and it is difficult for me to have a meeting with my clients because they can hear the drilling.

Could you please tell me how long the work will continue? I would also like to know which days will be the most noisy, so I can plan to work in another place.

I have a suggestion to reduce this problem. Maybe the workers can start at eight o'clock and do the loudest job in the middle of the day, when most of people are at work. It would also help if you put a schedule on the notice board.

I understand that the repair is important, and I hope we can find a solution together. I look forward to hear from you.

Yours faithfully,
Dewi Lestari"""),
"ielts-task2": dict(tugas="task2", soal=i["a2"], jawaban="""Nowadays, many employers complain that graduates have knowledge but they do not have experience. Because of this, some people believe every student must do work experience before graduation. I mostly agree with this idea, but I think it should have some exceptions.

Firstly, work experience teach students things that they cannot learn in a classroom. For example, when I did an internship in a small company, I learned how to speak with angry customers and how to finish a report before the deadline. These skills was very useful when I looked for my first job. Students who only read books may find it hard to adapt with the real situation in the office.

Secondly, it helps students to know what career they want. Many students choose their major because of their parents or their friends. If they work for several months, they can see whether the job is suitable for them. It is better to discover this before they graduate than after they have worked for years.

However, there are some problems if it becomes a rule for everybody. In small cities there are not enough companies, so students must move to a big city and pay for rent and food. This is unfair for poor families, especially when the internship is not paid. In addition, some subjects such as mathematics or philosophy do not have a clear connection with one type of company. For these students, a research project could be more useful than making coffee in an office.

In conclusion, I agree that work experience has many benefits for students, and universities should encourage it. Nevertheless, they should help students with the cost and give another choice for those who cannot find a suitable place."""),
"ibt-email": dict(tes="ibt", tugas="email", soal="""You borrowed a camera from the campus media centre for a class project. Today you noticed that the battery cover is missing.
Write an email to Ms. Alvarez, who runs the centre. In your email, do the following:
- Explain what you found
- Say what you have already tried
- Ask what you should do next""", jawaban="""Dear Ms. Alvarez,

I borrowed a camera from the media centre on Monday for my film class. When I took it out of the bag this morning, I noticed that the battery cover was missing.

I have already looked in the bag and in the classroom where we were filming, but I could not find it. I also asked to my friends in the group and nobody have seen it.

Tell me what to do next. I can bring the camera to the centre today if you need.

Best regards,
Raka"""),
"ibt-diskusi": dict(tes="ibt", tugas="discussion", soal="""Your professor is teaching a class on city planning. Write a post responding to the professor's question.
Dr. Okafor: This week we are looking at how cities can reduce traffic. Some argue for higher parking fees, others for more buses. Which would work better, and why?
Lena: I would start with buses. People need another way to travel before you charge them more.
Marco: Fees change habits faster. In my town, the center was quieter within a month.""", jawaban="""I think buses should come first, but only if they run often. Lena is right that people need a real choice. In my city, a bus came every forty minutes, so most of my classmates kept driving. When the city added more buses in the morning, some of them start to use it because they did not have to wait long time. Marco says that fees work faster, and maybe it is true, but higher fees can be hard for people who live far and have a low salary. For me the best way is to improve the buses first, and after that raise the parking fees slowly, so nobody feels punished."""),
"ibt-diskusi-lemah": dict(tes="ibt", tugas="discussion", soal="", jawaban="""I agree with bus. Bus is good and cheap for people. If many bus, the car is less and no traffic. Parking expensive make people angry. In my city many motorcycle and always traffic every morning. So I choose bus because more better."""),
}
W["ibt-diskusi-lemah"]["soal"] = W["ibt-diskusi"]["soal"]
for k, v in W.items(): json.dump(v, open(f"{k}.json","w"), indent=1, ensure_ascii=False)
def suara(nama, teks, v="am_puck"):
    p = pathlib.Path(nama + ".webm")
    if not p.exists():
        bag, kini = [], ""
        for k in teks.replace("? ", "?|").replace(". ", ".|").split("|"):
            if len(kini) + len(k) > 440: bag.append(kini); kini = ""
            kini = (kini + " " + k).strip()
        bag.append(kini); isi = b""
        for b in bag:
            r = urllib.request.Request("http://127.0.0.1:8200/speak", json.dumps(dict(text=b, voice=v, speed=0.8)).encode(), {"content-type":"application/json"})
            isi += urllib.request.urlopen(r, timeout=180).read()
        p.write_bytes(subprocess.run(["docker","exec","-i","goodenglish-be-tts-1","sh","-c",f"cat > /tmp/uji-a.mp3; ffmpeg -y -loglevel error -i /tmp/uji-a.mp3 -ac 1 -c:a libopus -b:a 32k /tmp/uji-a.webm && cat /tmp/uji-a.webm; rm -f /tmp/uji-a.*"], input=isi, check=True, capture_output=True).stdout)
    s = subprocess.run(["docker","exec","-i","goodenglish-be-tts-1","sh","-c","cat > /tmp/uji-b.webm; ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/uji-b.webm; rm -f /tmp/uji-b.webm"], input=p.read_bytes(), check=True, capture_output=True).stdout
    return round(float(s), 1)
J = ["My house is quite easy to find because it is near a big market. But the street is small, so sometimes my friends must call me.",
"I like to relax in the living room, because there is a big window and I can see the garden. I usually drink tea there after work.",
"It is my old bicycle. My father gave it to me when I was in high school, and I still use it every weekend.",
"I cook maybe three times a week. On the other days I buy food near my office because I come home late.",
"Yes, I want to learn to make bread. My sister make it very well, but when I tried it was too hard like a stone.",
"The most difficult is the time. I must cut many vegetables, and I am slow, so I finish cooking after one hour.",
"I travelled by train last month to visit my grandparents. It took about three hours and it was comfortable.",
"I usually listen to music or a podcast. If the journey is long, I also read some news on my phone.",
"I think we need more buses in the evening. Now the last bus is at eight, so people who work late have to take a taxi.",
"I want to talk about the time when I chose a holiday place with my friends. It was two years ago, after we finished our exam in the university. There were five people in the group, me and four friends from the same class. We had to choose between the beach and the mountain. Two of my friends wanted the beach because they like swimming, but the others said that the beach is too hot and too crowded in that month. At first we just talked and talked and nobody want to change their opinion. So I suggested that everyone write the good things and the bad things about each place, and also the price. After we compared it, we saw that the mountain was cheaper and we could stay for three days, not two. Then we voted, and four people chose the mountain. I think it was the right choice, because the weather was cool, we could walk to a waterfall, and the friend who wanted the beach also enjoyed it. And I learned that writing down the reasons is better than arguing.",
"Families often decide together about money, for example buying a car or moving to a new house. They also decide about the school for the children, because it affects everybody.",
"Some people are shy, and some people are afraid that the others will laugh at their idea. Also, if the boss is in the group, they may think that their opinion is not important.",
"I think it depends on the situation. A group has more ideas, so the decision can be better, but it needs more time. In an emergency, one person should decide.",
"A good leader should listen to everybody first, and then explain why the group choose one option. If people understand the reason, they can accept it although they do not agree.",
"Yes, I think so. Now people can vote in a chat group in one minute, so it is faster. But sometimes they misunderstand each other because they cannot see the face."]
S = i["S"]; q = [(1, x["teks"]) for t in S["part1"] for x in t["soal"]]; k = S["part2"]["kartu"]
q += [(2, "\n".join([k["judul"], *k["poin"], k["akhir"]]))] + [(3, x["teks"]) for x in S["part3"]]
json.dump(dict(soal=[dict(part=p, pertanyaan=t, detik=suara(f"i{n+1}", J[n]), rekaman=f"i{n+1}.webm") for n, (p, t) in enumerate(q)]), open("ielts-speaking.json","w"), indent=1)
U = [("Welcome to the museum.","Welcome to the museum."),("Please keep your ticket with you.","Please keep your ticket with you."),("The main hall is on your left.","The main hall is on the left."),("You can take photos, but please don't use flash.","You can take photos, but please don't use flash."),
("The next space show starts in fifteen minutes upstairs.","The next space show start in fifteen minutes upstairs."),("If you have a large bag, you can leave it in a locker near the entrance.","If you have a large bag, you can leave it near the entrance."),
("Children under twelve need to stay with an adult while they are using the machines on this floor.","Children need to stay with an adult when they use the machine.")]
V = [("Thank you for joining this survey about shopping. First, how often do you buy things online, and what do you usually buy?","I buy things online maybe two times in one month. Usually I buy clothes and books, because it is cheaper than in the store near my house, and I do not have to spend time in the traffic."),
("Can you tell me about something you bought online that was different from what you expected?","Yes, last year I bought a blue jacket. In the picture it looked thick and warm, but when it came it was very thin. I wanted to return it, but the shipping was expensive, so I just gave it to my younger brother."),
("Some people like to see and touch a product before they pay for it. How important is that for you?","For me it is important for shoes and clothes, because the size is not always same. But for books or cable, I do not need to touch it. I just read the review from other people and look at the price."),
("Some people say that small local stores will disappear because of online shopping. Do you agree? Why or why not?","I do not really agree. Small stores can give a service that is not possible on the internet, for example the owner knows the customers and can give advice. But they must change, maybe they can also sell online, because young people always look on the phone first.")]
json.dump(dict(tes="ibt", soal=[dict(jenis="ulang", teks=a, detik=suara(f"u{n+1}", b), rekaman=f"u{n+1}.webm") for n, (a, b) in enumerate(U)] + [dict(jenis="wawancara", teks=a, detik=suara(f"w{n+1}", b), rekaman=f"w{n+1}.webm") for n, (a, b) in enumerate(V)]), open("ibt-speaking.json","w"), indent=1)
print({p.name: [s["detik"] for s in json.load(open(p))["soal"]] for p in map(pathlib.Path, ["ielts-speaking.json","ibt-speaking.json"])})
