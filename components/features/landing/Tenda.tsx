import React from "react";

const PINGGIR = "M0 0h56v44a28 28 0 0 1-56 0z";
const PINGGIR_2 = "M56 0h56v44a28 28 0 0 1-56 0z";

/** Tenda kedai: di pembuka (`id` "atas") dan di penutup (`id` "bawah"). */
const Tenda = ({ id, turun }: { id: string; turun: number }) => (
  <svg className="tenda" aria-hidden="true">
    <defs>
      <pattern
        id={`tnd-${id}`}
        width="112"
        height="72"
        patternUnits="userSpaceOnUse"
      >
        <path fill="#ffc21a" d={PINGGIR} />
        <path fill="#fdfcf9" d={PINGGIR_2} />
      </pattern>
      <pattern
        id={`tnd-b-${id}`}
        width="112"
        height="72"
        patternUnits="userSpaceOnUse"
      >
        <path fill="#1c469f" d={PINGGIR + PINGGIR_2} />
      </pattern>
    </defs>
    <rect
      y={turun}
      width="100%"
      height="72"
      fill={`url(#tnd-b-${id})`}
      opacity=".55"
    />
    <rect width="100%" height="72" fill={`url(#tnd-${id})`} />
  </svg>
);

export default Tenda;
