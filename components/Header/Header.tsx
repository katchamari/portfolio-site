import Link from "next/link";
import styles from "./Header.module.css";
import Container from "../Container/Container";
import Image from "next/image";
export default function Header() {
  return (
    <header className={styles.header}>
      <Image alt="logo" src="/logo.png" width={300} height={300} />
    </header>
  );
  return (
    <nav className={styles.navbar}>
      <Container>
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link href="/login">Login</Link>
          </li>
        </ul>
      </Container>
    </nav>
  );
}
