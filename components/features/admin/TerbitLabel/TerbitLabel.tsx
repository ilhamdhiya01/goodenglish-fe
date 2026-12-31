import React from "react";

// "● Terbit" / "○ Disembunyikan", marked like a token's status.
const TerbitLabel = ({ terbit }: { terbit: boolean }) => (
  <span
    className={terbit ? "font-semibold text-ok" : "font-semibold text-ink-2"}
  >
    <span aria-hidden>{terbit ? "●" : "○"} </span>
    <span>{terbit ? "Terbit" : "Disembunyikan"}</span>
  </span>
);

export default TerbitLabel;
