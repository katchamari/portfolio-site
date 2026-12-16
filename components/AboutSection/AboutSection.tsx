import styles from "./AboutSection.module.css";
import HighlightedPhrase from "../HighlightedPhrase/HighlightedPhrase";
import Image from "next/image";
import Hyperlink from "../Hyperlink/Hyperlink";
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
      <p>
        Contact me at{" "}
        <Hyperlink href="&#x6d;&#97;&#x69;&#108;&#x74;&#111;&#x3a;&#x6b;&#97;&#x74;&#99;&#x68;&#x61;&#109;&#x61;&#114;&#105;&#64;&#103;&#109;&#97;&#105;&#108;&#46;&#99;&#111;&#x6d;">
          &#107;&#x61;&#x74;&#x63;&#x68;&#x61;&#x6d;&#97;&#114;&#x69;&#64;&#103;&#x6d;&#x61;&#105;&#108;&#x2e;&#x63;&#x6f;&#109;
        </Hyperlink>
      </p>
      <Image
        src="/header.png"
        width={800}
        height={300}
        alt="Digitally illustrated picture of 3 anthropomorphic mice standing in a line, holding mail and stamps"
      />
    </section>
  );
}
