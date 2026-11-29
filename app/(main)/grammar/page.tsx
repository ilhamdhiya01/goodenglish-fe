import { redirect } from "next/navigation";

import { GRAMMAR_SUBS } from "@/lib/types/grammar.types";
import { ROUTES } from "@/routes";

const GrammarIndex = () => redirect(ROUTES.grammarSub(GRAMMAR_SUBS[0].id));

export default GrammarIndex;
