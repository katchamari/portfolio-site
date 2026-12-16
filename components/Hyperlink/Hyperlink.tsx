import { ComponentProps } from "@/types/ComponentProps";
import styles from "./Hyperlink.module.css";
import Link from "next/link";
interface Props extends ComponentProps {
  href: string;
}
export default function Hyperlink({ children, href, className = "" }: Props) {
  const classes = `${styles.link} ${className}`;
  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
