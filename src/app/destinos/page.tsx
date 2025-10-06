import { destinos } from "@/data/destinos";
import CardDestino from "@/components/CardDestino";
import styles from "@/styles/Destino.module.css";

export const metadata = {
    title: "Destinos | Portal de Viagens",
};

export default function DestinosPage() {
    return (
        <section>
            <h2 className={styles.title}>Destinos</h2>
            <p className={styles.subtitle}>Escolha um destino para ver mais detalhes.</p>
            <div className={`grid gridCols ${styles.gridFix}`}>
                {destinos.map((d) => (
                    <CardDestino key={d.slug} destino={d} />
                ))}
            </div>
        </section>
    )
}