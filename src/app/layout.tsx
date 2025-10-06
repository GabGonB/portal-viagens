import type { Metadata } from "next";
import "./global.css";
import Layout from "@/components/Layout";

export const metadata: Metadata = {
  title: "Portal de Viagens",
  description: "Explore destinos turísticos pelo mundo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
