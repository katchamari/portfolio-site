import { ComponentProps } from "@/types/ComponentProps";
import styles from "./HighlightedPhrase.module.css";
interface Props extends ComponentProps {
  color: "yellow" | "blue" | "red" | "green";
}
export default function HighlightedPhrase({
  children,
  color = "yellow",
}: Props) {
  return (
    <span className={`${styles[color]} ${styles.highlighted_phrase}`}>
      {children}
    </span>
  );
}
