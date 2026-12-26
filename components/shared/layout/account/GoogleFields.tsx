"use client";

import { useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { LuX } from "react-icons/lu";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Modal from "@/components/ui/modal";
import { accessErrorText } from "@/const/access.constant";
import { authKeys } from "@/lib/hooks/auth/queryKeys";
import { toast } from "@/lib/toast";
import type { ApiResponse } from "@/lib/types/api.types";
import type { SessionData } from "@/lib/types/session.types";
import { API_AUTH_GOOGLE_LINK } from "@/routes";
import { unlinkGoogle } from "@/services/auth.service";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";

// "Akun Google" in the account menu: link this token to a Google account
// (so a new device can sign in without the token), or unlink it.
export const GoogleDialog = ({ onClose }: { onClose: () => void }) => {
  const queryClient = useQueryClient();
  const session = useAccessStore((s) => s.session);
  const email = session?.googleEmail;
  const [busy, setBusy] = useState(false);

  const unlink = async () => {
    const ok = await confirmDialog({
      title: "Lepas tautan Google?",
      message: `${email} tidak bisa lagi dipakai untuk masuk. Token tetap bisa dipakai.`,
      confirmLabel: "Lepas tautan",
      tone: "danger",
    });
    if (!ok || !session) return;
    setBusy(true);
    try {
      await unlinkGoogle();
      const next = { ...session, googleEmail: null, googlePicture: null };
      useAccessStore.getState().setSession(next);
      queryClient.setQueryData<ApiResponse<SessionData>>(
        authKeys.session(),
        (old) => (old ? { ...old, data: next } : old),
      );
      toast.success("Tautan Google dilepas");
    } catch (err) {
      toast.error(accessErrorText((err as Error).message));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal label="Akun Google" onClose={onClose}>
      <Card pad="lg">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xl leading-[26px] font-bold">Akun Google</span>
          <IconButton aria-label="Tutup" title="Tutup" onClick={onClose}>
            <LuX aria-hidden size={18} />
          </IconButton>
        </div>
        {email ? (
          <>
            <p className="m-0 text-[15px] leading-[22px] text-ink-2">
              Tertaut ke <strong className="text-ink">{email}</strong>. Di
              perangkat baru, cukup pilih &ldquo;Masuk dengan Google&rdquo;.
            </p>
            {/* A token born from a Google sign-in has no other way in. */}
            {!session.googleOnly && (
              <Button variant="danger" disabled={busy} onClick={unlink}>
                Lepas tautan
              </Button>
            )}
          </>
        ) : (
          <>
            <p className="m-0 text-[15px] leading-[22px] text-ink-2">
              Tautkan akun Google supaya di perangkat baru kamu bisa masuk tanpa
              mengetik token.
            </p>
            <Button
              variant="green"
              onClick={() => {
                // A full navigation: the backend redirects to Google and back.

                window.location.href = API_AUTH_GOOGLE_LINK;
              }}
            >
              Tautkan akun Google
            </Button>
          </>
        )}
      </Card>
    </Modal>
  );
};
