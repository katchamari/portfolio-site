import styles from "./AboutSection.module.css";
import HighlightedPhrase from "../HighlightedPhrase/HighlightedPhrase";
import Image from "next/image";
export default function AboutSection() {
  // const currentYear = parseInt(
  //   new Date().toLocaleDateString("en-US", {
  //     timeZone: "America/Los_Angeles",
  //     year: "numeric",
  //   }),
  // );
  // const yearsOfExperience = currentYear - 2019;
  return (
    <section className={styles.aboutSection}>
      <h1>
        Hello! I&apos;m
        <HighlightedPhrase color="yellow">Momo</HighlightedPhrase> - a
        <HighlightedPhrase color="blue">UX designer</HighlightedPhrase>,
        <HighlightedPhrase color="red">front-end developer</HighlightedPhrase>,
        and
        <HighlightedPhrase color="green">illustrator</HighlightedPhrase>.
      </h1>
      <Image
        src="/header.png"
        width={800}
        height={300}
        alt="Digitally illustrated picture of 3 anthropomorphic mice standing in a line, holding mail and stamps"
      />
    </section>
  );
}
