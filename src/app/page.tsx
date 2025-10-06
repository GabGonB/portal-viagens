import styles from "@/styles/Home.module.css";
import Link from "next/link";

export default function HomePage() {
    return (
        <section className={styles.hero}>
            <h1 className={styles.title}> Bem-vindo ao Portal de Viagens</h1>
            <p className="lead">
                Descubra destinos incríveis pelo mundo, veja destaques e planeje sua proxima aventura.
            </p>
            <div className={styles.ctaArea}>
                <Link href="/destinos" className={styles.ctaButton}>Ver Destinos</Link>
            </div>
        </section>
    );
}