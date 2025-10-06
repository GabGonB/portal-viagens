import Image from "next/image";
import Link from "next/link";
import styles from "./CardDestino.module.css";
import type { Destino } from "@/data/destinos";

export default function CardDestino({ destino }: { destino: Destino }) {
    return (
        <Link href={`/destinos/${destino.slug}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image src={destino.imagem} alt={destino.nome} fill priority sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
        </Link>
    );
}