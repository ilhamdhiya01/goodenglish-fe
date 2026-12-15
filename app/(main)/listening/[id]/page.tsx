import { redirect } from "next/navigation";

import { Listening } from "@/components/features/listening";
import { ROUTES } from "@/routes";

// One audio (/listening/<item id>). The old tab links still land somewhere:
// Dikte and Dengar & jawab became the audio flow, Bunyi mirip is in Pelafalan.
const ListeningAudioPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  if (id === "dikte" || id === "dengar") redirect(ROUTES.LISTENING);
  if (id === "bunyi") redirect(`${ROUTES.PRONUNCIATION}?bagian=bunyi`);
  return <Listening.AudioPage id={id} />;
};

export default ListeningAudioPage;
