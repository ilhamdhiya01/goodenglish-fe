import { notFound } from "next/navigation";

import GegiSwap from "@/components/dev/GegiSwap";

// Gegi's mood swap, by hand: only in `next dev`, or in a build made with
// NEXT_PUBLIC_DEV_UI=1.
const DevGegiPage = () => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  return <GegiSwap />;
};

export default DevGegiPage;
