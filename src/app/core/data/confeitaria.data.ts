export interface Docinho {
    id: string;
    nome: string;
    descricao: string;
    fotoUrl: string;
    destaque?: string;
}

export interface ProdutoEmBreve {
    id: string;
    titulo: string;
    resumo: string;
    fotoUrl: string;
    previsao: string;
}


export const CONFEITARIA_INFO = {
    nome: 'Flor de Mel',
    slogan: 'Docinhos artesanais feitos com carinho para adoçar seus momentos.',
    subtitulo:
        'Produção artesanal sob encomenda em pequenos lotes, com ingredientes selecionados e entrega combinada pelo WhatsApp.',
    antecedenciaMinimaDias: 7,
    fundadora: {
        nome: 'Michele Rosa Prado',
        cargo: 'Confeiteira & Fundadora',
        fotoUrl: '/images/michele-prado.jpg',
        bioCurta:
            'Apaixonada pela confeitaria artesanal, Michele iniciou a Flor de Mel com o propósito de levar docinhos clássicos feitos com calma, ingredientes de qualidade e aquele sabor de afeto para cada celebração.',
    },
    contato: {
        whatsappNumero: '5534997407116', // Ex: '5534999999999' (somente dígitos)
        whatsappMensagem: 'Olá! Vim pelo site da Flor de Mel e gostaria de fazer uma encomenda de docinhos.',
        instagram: 'https://www.instagram.com/flor_de_mel_artesanal',
        instagramHandle: '@flor_de_mel_artesanal',
    },
    docinhos: [
        {
            id: 'brigadeiro-tradicional',
            nome: 'Brigadeiro Tradicional',
            descricao: 'Cremoso, ponto macio e envolvido em granulado selecionado.',
            fotoUrl: '/images/docinhos/Brigadeiro chocolate branco e preto.jpg',
            destaque: 'Clássico',
        },
        {
            id: 'beijinho',
            nome: 'Beijinho',
            descricao: 'Massa suave de leite condensado com coco ralado delicado.',
            fotoUrl: '/images/docinhos/beijinho.jpg',
            destaque: 'Favorito',
        },
        {
            id: 'olho-de-sogra',
            nome: 'Olho de Sogra',
            descricao: 'O equilíbrio doce entre o beijinho macio e a ameixa seca.',
            fotoUrl: '/images/docinhos/olho de sogra.jpg',
        },
        {
            id: 'ninho',
            nome: 'Brigadeiro de Leite Ninho',
            descricao: 'Sabor delicado e textura aveludada, finalizado no leite em pó.',
            fotoUrl: '/images/docinhos/brigadeiro de ninho.jpg',
        },
        {
            id: 'casadinho',
            nome: 'Casadinho',
            descricao: 'Meio chocolate, meio leite condensado branco na mesma mordida.',
            fotoUrl: '/images/docinhos/casadinho.jpg',
        },
        {
            id: 'bicho-de-pe',
            nome: 'Bicho de Pé',
            descricao: 'Docinho rosa pastel com gostinho nostálgico de morango.',
            fotoUrl: '/images/docinhos/bicho de pe.jpg',
            destaque: 'Especial',
        },
    ] as Docinho[],
    emBreve: [
        {
            id: 'bolo-brigadeiro-coco',
            titulo: 'Bolo Brigadeiro com Coco',
            resumo: 'Massa fofinha combinando a cremosidade do brigadeiro com a leveza do coco.',
            fotoUrl: '/images/em-breve/Bolo Brigadeiro com Coco.jpg',
            previsao: 'Em breve',
        },
        {
            id: 'bolos-tematicos',
            titulo: 'Bolos Temáticos',
            resumo: 'Bolos personalizados com acabamento artesanal para deixar sua festa inesquecível.',
            fotoUrl: '/images/em-breve/Bolo de Churrasco.jpg',
            previsao: 'Em breve',
        },
        {
            id: 'bolo-merengue',
            titulo: 'Bolo Merengue',
            resumo: 'Massa leve com creme aveludado e cobertura delicada de merengue artesanal.',
            fotoUrl: '/images/em-breve/Bolo Merengue.jpg',
            previsao: 'Em breve',
        },
        {
            id: 'pudim',
            titulo: 'Pudim',
            resumo: 'Textura lisa e cremosa, banhada em calda de caramelo dourada feita no ponto certo.',
            fotoUrl: '/images/em-breve/Pudim.jpg',
            previsao: 'Em breve',
        },
        {
            id: 'torta-de-limao',
            titulo: 'Torta de Limão',
            resumo: 'Base crocante, recheio cítrico bem cremoso e cobertura leve para qualquer ocasião.',
            fotoUrl: '/images/em-breve/Torta de Limao.jpg',
            previsao: 'Em breve',
        },
        {
            id: 'copo-felicidade',
            titulo: 'Copo da Felicidade',
            resumo: 'Camadas generosas de cremes, chocolates e complementos para saborear de colher.',
            fotoUrl: '/images/em-breve/falta.jpg',
            previsao: 'Em breve',
        },
        {
            id: 'doces-finos',
            titulo: 'Linha de Doces Finos',
            resumo: 'Sabores sofisticados e acabamento delicado para encantar mesas de eventos.',
            fotoUrl: '/images/em-breve/falta.jpg',
            previsao: 'Em breve',
        },
    ] as ProdutoEmBreve[],
} as const;

export function getWhatsAppUrl(mensagemCustomizada?: string): string | null {
    const { whatsappNumero, whatsappMensagem } = CONFEITARIA_INFO.contato;
    if (!whatsappNumero.trim()) return null;

    const texto = mensagemCustomizada?.trim() || whatsappMensagem;
    return `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(texto)}`;
}
