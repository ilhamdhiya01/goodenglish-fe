/** Potongan kalimat. `beda`: yang salah, atau yang dibetulkan. Potongan beda
 * yang kosong = ada kata yang kurang di situ. */
export interface Potongan {
  teks: string;
  beda: boolean;
}

const polos = (kata: string) =>
  kata
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^\p{L}\p{N}']/gu, "");

/** Kata yang berubah dari kalimat yang salah ke yang benar. Huruf besar dan
 * tanda baca tidak dihitung, karena itu bukan yang diucapkan. */
export const bedaKalimat = (
  salah: string,
  benar: string,
): { salah: Potongan[]; benar: Potongan[] } => {
  const a = salah.split(/\s+/).filter(Boolean);
  const b = benar.split(/\s+/).filter(Boolean);
  // Urutan kata terpanjang yang sama di keduanya, dihitung dari belakang.
  const n = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  );
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      n[i][j] =
        polos(a[i]) === polos(b[j])
          ? n[i + 1][j + 1] + 1
          : Math.max(n[i + 1][j], n[i][j + 1]);

  // Berselang-seling: kata yang sama, lalu kata yang beda.
  const bagian: { a: string[]; b: string[]; beda: boolean }[] = [];
  const masuk = (beda: boolean, dariA?: string, dariB?: string) => {
    if (bagian.at(-1)?.beda !== beda) bagian.push({ a: [], b: [], beda });
    if (dariA !== undefined) bagian.at(-1)!.a.push(dariA);
    if (dariB !== undefined) bagian.at(-1)!.b.push(dariB);
  };
  let [i, j] = [0, 0];
  while (i < a.length || j < b.length)
    if (i < a.length && j < b.length && polos(a[i]) === polos(b[j]))
      masuk(false, a[i++], b[j++]);
    else if (j === b.length || (i < a.length && n[i + 1][j] >= n[i][j + 1]))
      masuk(true, a[i++]);
    else masuk(true, undefined, b[j++]);

  // Kata yang hanya pindah tempat bukan kata yang kurang.
  const dibuang = bagian.flatMap((x) => (x.beda ? x.a.map(polos) : []));
  const kurang = (x: (typeof bagian)[number]) =>
    x.beda && !x.b.every((k) => dibuang.includes(polos(k)));
  return {
    salah: bagian
      .filter((x) => x.a.length || kurang(x))
      .map((x) => ({ teks: x.a.join(" "), beda: x.beda })),
    benar: bagian
      .filter((x) => x.b.length)
      .map((x) => ({ teks: x.b.join(" "), beda: x.beda })),
  };
};
