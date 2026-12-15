import { Pronunciation } from "@/components/features/pronunciation";

// ?bagian=<section id> opens that section (e.g. ?bagian=bunyi from Progres).
// Keyed by it, so a link to another section from inside the page opens it.
const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ bagian?: string | string[] }>;
}) => {
  const { bagian } = await searchParams;
  return (
    <Pronunciation.PronPage
      key={typeof bagian === "string" ? bagian : ""}
      initialSection={typeof bagian === "string" ? bagian : undefined}
    />
  );
};

export default Page;
