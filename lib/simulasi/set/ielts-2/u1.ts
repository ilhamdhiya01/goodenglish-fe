import type { PartBaca } from "@/lib/simulasi/ielts.types";

export const U1: PartBaca = {
  teks: [
    {
      judul: "Harnby to Colworth: buses replace trains",
      isi: [
        [
          { tipe: "judul", teks: "What is happening" },
          {
            tipe: "paragraf",
            teks: "No trains will run between Harnby and Colworth from Saturday 7 to Sunday 22 March while we renew the track and repair Sallow Bridge. The bridge was on our list for last autumn, but we decided to wait and close the line once rather than twice. Some of the work will be noisy, and we have written to everyone who lives beside the railway.",
          },
        ],
        [
          { tipe: "judul", teks: "Catching the bus" },
          {
            tipe: "paragraf",
            teks: "Fast buses go straight to Colworth, while stopping buses also serve Penlow and Dray Cross. The lane to Penlow station is too narrow for buses, so please wait outside the library instead. At the other stations, follow the yellow signs from the main exit.",
          },
          {
            tipe: "tabel",
            kolom: ["Service", "Leaves Harnby", "Journey time"],
            baris: [
              ["Fast bus", "Every 30 minutes", "35 minutes"],
              ["Stopping bus", "Every 20 minutes", "55 minutes"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Tickets and fares" },
          {
            tipe: "paragraf",
            teks: "Your train ticket is also your bus ticket. If it is for a particular train, you may use it on any bus that day. Weekly and monthly tickets bought for this period are a quarter cheaper, but singles and returns cost the same as usual. Drivers cannot sell tickets, so please use the machines or our app.",
          },
        ],
        [
          { tipe: "judul", teks: "Bicycles and wheelchairs" },
          {
            tipe: "daftar",
            isi: [
              "Folding bicycles can travel on the buses, provided that they are in a bag.",
              "Other bicycles cannot be carried, but there is a locked store at Harnby station.",
              "Every bus has a ramp and space for one wheelchair. If that space is already taken, we will send a taxi at no extra cost.",
            ],
          },
        ],
        [
          { tipe: "judul", teks: "After the work" },
          {
            tipe: "paragraf",
            teks: "Trains start again on Monday 23 March. Some departure times will change from that date, so check the new timetable on our website before you travel.",
          },
        ],
      ],
    },
    {
      judul: "Small places to stay: our six favourites",
      berhuruf: true,
      isi: [
        [
          { tipe: "judul", teks: "Kiln Cottage" },
          {
            tipe: "paragraf",
            teks: "Once the home of a brickmaker, this cottage stands alone at the end of a farm track. The river at the bottom of the garden is perfect for a morning swim, and the owners, who live across the field, will gladly lend you their canoe. After heavy winter rain the track is often under water, so we take bookings only from April to October.",
          },
          {
            tipe: "isian",
            isi: [
              ["Sleeps", "Four"],
              ["Price", "£110 a night"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "The Net Loft" },
          {
            tipe: "paragraf",
            teks: "Fishermen used to mend their nets in this bright flat above the harbour. Downstairs is the Blue Anchor, a fish restaurant that takes ten per cent off the bill for anyone staying here. It can be lively until about eleven at night, even in winter. You can park in the yard right beside the front door, and bicycles are for hire at the shop opposite.",
          },
          {
            tipe: "isian",
            isi: [
              ["Sleeps", "Two"],
              ["Price", "£95 a night"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Tansy Barn" },
          {
            tipe: "paragraf",
            teks: "Families return to this huge barn year after year, and it is easy to see why: there is a games room, a walled garden and a table long enough for everyone. Several of last summer’s visitors told us that the bedrooms got too hot, so we have now put in blinds and ceiling fans. A box of local food can be ordered for £30.",
          },
          {
            tipe: "isian",
            isi: [
              ["Sleeps", "Twelve"],
              ["Price", "£340 a night"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Quince House" },
          {
            tipe: "paragraf",
            teks: "This quiet house has a brand-new kitchen, fitted in January, and views across the orchard to the hills. From July onwards, help yourself to whatever is ripe on the fruit trees; we ask only that you leave the beehives alone. The footpaths start at the gate, so bring strong boots. If you book with us again, we will take £40 off your second stay.",
          },
          {
            tipe: "isian",
            isi: [
              ["Sleeps", "Six"],
              ["Price", "£160 a night"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "The Crow’s Nest" },
          {
            tipe: "paragraf",
            teks: "Sleep among the branches in a wooden cabin built around a living oak. It has a proper bed, a tiny kitchen and a hot shower, and you can park directly below. The only way up is by a four-metre ladder, so we cannot accept bookings that include under-tens. In the woods nearby, a guide runs walks on Saturday evenings to look for badgers.",
          },
          {
            tipe: "isian",
            isi: [
              ["Sleeps", "Three"],
              ["Price", "£125 a night"],
            ],
          },
        ],
        [
          { tipe: "judul", teks: "Nine Cobble Row" },
          {
            tipe: "paragraf",
            teks: "In the heart of the old town, this tall, narrow house is two minutes from the theatre and the market. Vehicles are not allowed in Cobble Row itself, and the nearest car park is behind the church, about ten minutes away on foot. The stairs are steep, but there are gates at the top and bottom for anyone with toddlers. Dogs are welcome too.",
          },
          {
            tipe: "isian",
            isi: [
              ["Sleeps", "Five"],
              ["Price", "£140 a night"],
            ],
          },
        ],
      ],
    },
  ],
  kelompok: [
    {
      bentuk: "benar",
      jenis: "True/False",
      perintah:
        "Do the following statements agree with the information in the text? Choose True if the statement agrees with the information, False if the statement contradicts the information, or Not given if there is no information on this.",
      teks: 0,
      soal: [
        {
          no: 1,
          tanya:
            "The repairs to Sallow Bridge are taking place later than first planned.",
          kunci: 0,
          bukti:
            "The bridge was on our list for last autumn, but we decided to wait and close the line once rather than twice.",
          bahas:
            "Jembatan itu tadinya “on our list for last autumn”, tetapi perusahaan “decided to wait”. Jadi perbaikannya memang lebih lambat dari rencana awal (“later than first planned”).",
        },
        {
          no: 2,
          tanya: "The noisiest work will be done during the day.",
          kunci: 2,
          bukti: "",
          bahas:
            "Teks hanya bilang “some of the work will be noisy” dan warga di dekat rel sudah dikirimi surat. Jam pengerjaannya, siang atau malam, tidak disebutkan.",
        },
        {
          no: 3,
          tanya: "Stopping buses pick up passengers outside Penlow station.",
          kunci: 1,
          bukti:
            "The lane to Penlow station is too narrow for buses, so please wait outside the library instead.",
          bahas:
            "Jalan ke stasiun Penlow “too narrow for buses”, jadi penumpang menunggu “outside the library instead”. Busnya tidak berhenti di depan stasiun.",
        },
        {
          no: 4,
          tanya:
            "Passengers with a ticket for a specific train can choose which bus to take.",
          kunci: 0,
          bukti:
            "If it is for a particular train, you may use it on any bus that day.",
          bahas:
            "Tiket untuk “a particular train” (= “a specific train”) boleh dipakai “on any bus that day”. Jadi penumpang bebas memilih busnya pada hari itu.",
        },
        {
          no: 5,
          tanya:
            "Single tickets will be cheaper than usual while the buses are running.",
          kunci: 1,
          bukti:
            "Weekly and monthly tickets bought for this period are a quarter cheaper, but singles and returns cost the same as usual.",
          bahas:
            "Yang lebih murah hanya tiket mingguan dan bulanan. Tiket sekali jalan (“singles”) harganya “the same as usual”, jadi tidak turun.",
        },
        {
          no: 6,
          tanya:
            "Passengers need a bag if they want to take a folding bicycle on a bus.",
          kunci: 0,
          bukti:
            "Folding bicycles can travel on the buses, provided that they are in a bag.",
          bahas:
            "Sepeda lipat boleh dibawa “provided that they are in a bag”. “Provided that” berarti “asalkan”, jadi tasnya wajib ada.",
        },
        {
          no: 7,
          tanya:
            "A taxi sent for a wheelchair user may also carry other passengers.",
          kunci: 2,
          bukti: "",
          bahas:
            "Teks hanya bilang taksi dikirim “at no extra cost” kalau tempat kursi roda di bus sudah terisi. Apakah penumpang lain boleh ikut naik tidak disebutkan.",
        },
      ],
    },
    {
      bentuk: "cocok",
      jenis: "Informasi",
      perintah:
        "Look at the six descriptions of holiday accommodation, A–F. Which description contains the following information? You may use any letter more than once.",
      teks: 1,
      pilihan: "paragraf",
      bolehUlang: true,
      kenapaSalah: [
        "",
        "Potongan harganya untuk makan di restoran, sepedanya disewakan, dan mobil bisa diparkir di samping pintu, jadi tidak ada soal yang cocok.",
        "",
        "",
        "",
        "",
      ],
      soal: [
        {
          no: 8,
          tanya: "food that guests can have free of charge",
          kunci: 3,
          bukti:
            "From July onwards, help yourself to whatever is ripe on the fruit trees",
          bahas:
            "Tamu dipersilakan “help yourself to whatever is ripe on the fruit trees”, artinya boleh mengambil buah yang matang tanpa membayar (“free of charge”).",
        },
        {
          no: 9,
          tanya: "a period when guests cannot stay at the property",
          kunci: 0,
          bukti:
            "After heavy winter rain the track is often under water, so we take bookings only from April to October.",
          bahas:
            "Pemesanan diterima “only from April to October”. Jadi dari November sampai Maret tamu tidak bisa menginap di sana.",
        },
        {
          no: 10,
          tanya: "the need to walk from the place where cars are left",
          kunci: 5,
          bukti:
            "Vehicles are not allowed in Cobble Row itself, and the nearest car park is behind the church, about ten minutes away on foot.",
          bahas:
            "Mobil tidak boleh masuk ke jalan itu, dan tempat parkir terdekat “about ten minutes away on foot”. Jadi tamu harus berjalan kaki dari tempat parkirnya.",
        },
        {
          no: 11,
          tanya: "an improvement made in response to guests’ comments",
          kunci: 2,
          bukti:
            "Several of last summer’s visitors told us that the bedrooms got too hot, so we have now put in blinds and ceiling fans.",
          bahas:
            "Tamu tahun lalu “told us that the bedrooms got too hot”, lalu pemilik memasang “blinds and ceiling fans”. Itu perbaikan karena masukan tamu (“guests’ comments”).",
        },
        {
          no: 12,
          tanya: "something that the owners are willing to lend to guests",
          kunci: 0,
          bukti:
            "the owners, who live across the field, will gladly lend you their canoe",
          bahas:
            "Pemiliknya “will gladly lend you their canoe”, artinya dengan senang hati meminjamkan kano. “Gladly” sama maksudnya dengan “willing to”.",
        },
        {
          no: 13,
          tanya: "a group of people who are not allowed to stay",
          kunci: 4,
          bukti:
            "The only way up is by a four-metre ladder, so we cannot accept bookings that include under-tens.",
          bahas:
            "Pemesanan yang menyertakan “under-tens” (anak di bawah sepuluh tahun) tidak diterima. Jadi kelompok itu tidak boleh menginap (“not allowed to stay”).",
        },
        {
          no: 14,
          tanya: "a saving for people who have stayed at the property before",
          kunci: 3,
          bukti:
            "If you book with us again, we will take £40 off your second stay.",
          bahas:
            "Tamu yang memesan lagi mendapat potongan: “we will take £40 off your second stay”. Itu penghematan (“a saving”) bagi orang yang pernah menginap.",
        },
      ],
    },
  ],
};
