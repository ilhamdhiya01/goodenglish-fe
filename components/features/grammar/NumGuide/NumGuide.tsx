import React from "react";

import GrammarDetail from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Numbers from "@/components/features/grammar/Numbers/Numbers";
import { DETAIL } from "@/const/grammar.constant";

// Sub-tab "Angka": cardinal vs ordinal to look up, then how numbers are read.
const NumGuide = React.memo(() => {
  return (
    <>
      <GrammarDetail d={DETAIL.num} reference={<Numbers />} />
    </>
  );
});

NumGuide.displayName = "NumGuide";

export default NumGuide;
