import Image from "next/image";
import styles from "@/styles/DetalheDestino.module.css";
import { destinos, getDestinoBySlug } from "@/data/destinos";
import { notFound } from "next/navigation";

export function generateStaticParams() {

    return destinos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata ({ params }: { params: { slug: string} }) {
    const destino = getDestinoBySlug(params.slug);
    return {
        title: destino ? `${destino.nome} | Portal de Viagens` : "Destino | Portal de Viagens",
    };
}

export default function DestinoDetalhePage({ params }: { params: { slug: string } }) {
    const destino = getDestinoBySlug(params.slug);
    if (!destino) return notFound();

    return (
        <article className={styles.wrapper}>
            <header className={styles.header}>
                <div className={styles.cover}>
                    <Image src={destino.imagem} alt={destino.nome} fill priority sizes="100vw" />
                </div>
                <h1 className={styles.title}>{destino.nome}</h1>
                <p className={styles.desc}>{destino.descricao}</p>
            </header>

            <section className={styles.section}>
                <h2 className={styles.h2}>Destaques</h2>
                <ul className={styles.list}>
                    {destino.turismo.map((h) => (<li key={h}>{h}</li>))}
                </ul>
            </section>
        </article>
    );
}
