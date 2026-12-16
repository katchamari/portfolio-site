"use client";
import styles from "./Button.module.css";
import React from "react";
import Link from "next/link";
import { ComponentProps } from "@/types/ComponentProps";
import { playClick } from "@/functions/sounds";
import isHexColorLight from "@/functions/isHexColorLight";
interface ButtonProps extends ComponentProps {
  disabled?: boolean;
  style?: "fill" | "outline";
  color?: string;
  action?: (_e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  href?: string;
  // technically used for max-width property in css but is used to specify width in practice
  width?: string;
  target?: "_self" | "_blank";
  value?: string;
}
export default function Button({
  style = "fill",
  color = "green",
  action = (e) => {
    return e;
  },
  href,
  className = "",
  children,
  width = "fit-content",
  value = "on",
  target = "_self",
  disabled = false,
}: ButtonProps) {
  const padding = color === "transparent" ? { padding: 0 } : {};
  const fillLuminosity = isHexColorLight(color) ? "light" : "dark";
  if (href) {
    return (
      <Link
        onClick={playClick}
        target={target}
        href={href}
        className={`${styles.button} ${styles[`${style}-${fillLuminosity}`]} ${className}`}
        style={{
          maxWidth: width,
          borderColor: color,
          ...padding,
        }}
      >
        <span className={styles.text}>{children}</span>
        <span className={styles.background} style={{ background: color }} />
      </Link>
    );
  }
  return (
    <button
      disabled={disabled}
      value={value}
      className={`${styles.button} ${styles[`${style}-${fillLuminosity}`]} ${className}`}
      onClick={(e) => {
        playClick();
        action(e);
      }}
      style={{
        maxWidth: width,
        background: color,
        borderColor: color,
        ...padding,
      }}
    >
      <span className={styles.text}>{children}</span>
      <span className={styles.background} style={{ background: color }} />
    </button>
  );
}
