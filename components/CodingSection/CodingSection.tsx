import { fetchDatabase } from "@/functions/fetchDatabase";
import CodingSectionItem from "./CodingSectionItem/CodingSectionItem";
import styles from "./CodingSection.module.css";
import React from "react";
import Divider from "../Divider/Divider";

export default function CodingSection() {
  const response = fetchDatabase("code");
  const data = response.data;
  if (!data || !data.length) return <p>No items found.</p>;
  const codingProjects = data.toReversed();
  return (
    <section className={styles.section}>
      {codingProjects.map((item, i) => (
        <React.Fragment key={item.title}>
          <CodingSectionItem viewType="preview" project={item} />
          {i !== codingProjects.length - 1 && <Divider />}
        </React.Fragment>
      ))}
    </section>
  );
}
