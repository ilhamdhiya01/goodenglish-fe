import { openApp, startPractice } from "./support/app";
import { expect, test } from "./support/fixtures";

// The seven topics added to Panduan grammar: each page shows its lookup
// table, its steps and the first question of its practice bank.
const TOPICS = [
  ["pron", "Tabel ringkas · empat bentuk kata ganti"],
  ["art", "Tabel ringkas · a / an, the, atau tanpa artikel"],
  ["modal", "Tabel ringkas · dari arti ke modal"],
  ["comp", "Tabel ringkas · lebih dan paling"],
  ["pasif", "Tabel ringkas · aktif ke pasif"],
  ["ving", "Tabel ringkas · bentuk kata kerja kedua"],
  ["cond", "Tabel ringkas · tiga jenis pengandaian"],
  ["rel", "Tabel ringkas · kata penghubung klausa relatif"],
  ["rep", "Tabel ringkas · tense mundur satu langkah"],
  ["emph", "Tabel ringkas · pola penekanan"],
  ["tag", "Tabel ringkas · kalimat dan tagnya"],
] as const;

for (const [sub, table] of TOPICS) {
  test(`materi baru /grammar/${sub}: tabel, penjelasan, dan soal`, async ({
    page,
  }) => {
    await openApp(page, `/grammar/${sub}`);
    await expect(page.getByText(table)).toBeVisible();
    await expect(page.getByText(/^Penjelasan · \d+ langkah$/)).toBeVisible();
    await startPractice(page);
    await expect(page.getByText("Soal 1 / 20")).toBeVisible();
    await expect(page.getByTestId("practice-option")).toHaveCount(4);
  });
}
