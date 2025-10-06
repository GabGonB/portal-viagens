import Link from "next/link";
import styles from "./Layout.module.css";
import { ReactNode } from "react";

export default function Layout ({ children }: { children: ReactNode }) {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.brand}>Portal de Viagens</div>
                <nav className={styles.nav}>
                    <Link className={styles.link} href="/">Início</Link>
                    <Link className={styles.link} href="/destinos">Destinos</Link>
                </nav>
            </header>

            <main className={styles.main}>{children}</main>

            <footer className={styles.footer}>© {new Date().getFullYear()} Portal de Viagens. Todos os direitos reservados.
            </footer>
        </div>
    );
}