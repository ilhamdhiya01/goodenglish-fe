import AnswerOption from "./answer-option";
import ChoiceButton from "./choice-button";
import Correction from "./correction";
import ListItem from "./list-item";
import MenuRow from "./menu-row";
import SwitchRow from "./switch-row";
import TargetMark from "./target-mark";
import WordTile from "./word-tile";

// Composite patterns built from the ui primitives, shared across screens.
export const Patterns = {
  AnswerOption,
  ChoiceButton,
  Correction,
  ListItem,
  MenuRow,
  SwitchRow,
  TargetMark,
  WordTile,
} as const;
