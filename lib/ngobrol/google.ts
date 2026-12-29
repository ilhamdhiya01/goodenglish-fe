const ALAMAT =
  "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token=";

/** Yang dipakai dari pesan Google. */
export interface PesanGoogle {
  setupComplete?: object;
  serverContent?: {
    interrupted?: boolean;
    turnComplete?: boolean;
    generationComplete?: boolean;
    outputTranscription?: { text?: string };
    /** Teks potongan yang sudah selesai diucapkan. */
    inputTranscription?: { text?: string };
    /** Teks sementara potongan yang sedang diucapkan, dari awal potongan. */
    interimInputTranscription?: { text?: string };
    modelTurn?: { parts?: { inlineData?: { data?: string } }[] };
  };
}

/** Sambungan langsung ke Gemini Live dengan izin sekali pakai dari server. */
export const sambungGoogle = (
  izin: { token: string; model: string },
  onPesan: (m: PesanGoogle) => void,
  onTutup: (e: CloseEvent) => void,
): WebSocket => {
  const ws = new WebSocket(ALAMAT + encodeURIComponent(izin.token));
  ws.binaryType = "arraybuffer";
  ws.onopen = () =>
    ws.send(JSON.stringify({ setup: { model: `models/${izin.model}` } }));
  ws.onmessage = (e: MessageEvent<string | ArrayBuffer>) =>
    onPesan(
      JSON.parse(
        typeof e.data === "string" ? e.data : new TextDecoder().decode(e.data),
      ),
    );
  ws.onclose = onTutup;
  return ws;
};
