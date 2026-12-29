import type { Metadata } from "next";
import { Suspense } from "react";

import { Access } from "@/components/features/access";

// Alamat tertutup dan yang tidak ada juga berakhir di sini (proxy.ts).
export const metadata: Metadata = { robots: { index: false } };

// AccessForm reads ?callbackUrl, which needs a Suspense boundary.
const AccessPage = () => (
  <Suspense>
    <Access.AccessForm />
  </Suspense>
);

export default AccessPage;
