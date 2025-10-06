export type Destino = {
    slug: string;
    nome: string;
    descricao: string;
    imagem: string;
    turismo: string[];
};

export const destinos: Destino[] = [
    {
        slug: "rio-de-janeiro",
        nome: "Rio de Janeiro",
        descricao:
        "Conhecido por suas praias icônicas, o Cristo Redentor e o Pão de Açúcar. Perfeito para quem busca beleza natural e vida urbana vibrante.",
        imagem: "/images/rio.jpg",
        turismo: ["Cristo Redentor", "Praia de Copacabana", "Pão de Açúcar"],
    },
    {
        slug: "paris",
        nome: "Paris",
        descricao:
        "A Cidade Luz encanta com a Torre Eiffel, museus renomados e gastronomia incomparável.",
        imagem: "/images/paris.jpg",
        turismo: ["Torre Eiffel", "Museu do Louvre", "Catedral de NotreDame"],
    },
    {
        slug: "tokyo",
        nome: "Tóquio",
        descricao:
        "Fusão de tradição e tecnologia de ponta: templos, bairros futuristas e culinária excepcional.",
        imagem: "/images/tokyo.jpg",
        turismo: ["Shibuya Crossing", "Sensō-ji", "Mercado de Peixes"],
    },
    {
        slug: "cairo",
        nome: "Cairo",
        descricao:
        "Porta de entrada para a história do Egito Antigo, com as Pirâmides de Gizé e o Rio Nilo.",
        imagem: "/images/cairo.jpg",
        turismo: ["Pirâmides de Gizé", "Esfinge", "Museu Egípcio"],
    },
];
export function getDestinoBySlug(slug: string) {
    return destinos.find((d) => d.slug === slug);
}