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
        whatsappNumero: '', // Ex: '5534999999999' (somente dígitos)
        whatsappMensagem: 'Olá! Vim pelo site da Flor de Mel e gostaria de fazer uma encomenda de docinhos.',
        instagram: 'https://www.instagram.com/flor_de_mel/',
        instagramHandle: '@flor_de_mel',
    },
    docinhos: [
        {
            id: 'brigadeiro-tradicional',
            nome: 'Brigadeiro Tradicional',
            descricao: 'Cremoso, ponto macio e envolvido em granulado selecionado.',
            fotoUrl: '/images/docinhos/brigadeiro.jpg',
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
            fotoUrl: '/images/docinhos/olho-de-sogra.jpg',
        },
        {
            id: 'ninho',
            nome: 'Brigadeiro de Leite Ninho',
            descricao: 'Sabor delicado e textura aveludada, finalizado no leite em pó.',
            fotoUrl: '/images/docinhos/ninho.jpg',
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
            fotoUrl: '/images/docinhos/bicho-de-pe.jpg',
            destaque: 'Especial',
        },
    ] as Docinho[],
    emBreve: [
        {
            id: 'bolos',
            titulo: 'Bolos Caseiros & Festivos',
            resumo: 'Massas fofinhas e recheios artesanais para comemorações.',
            previsao: 'Em breve',
        },
        {
            id: 'tortas-taca',
            titulo: 'Sobremesas na Taça',
            resumo: 'Camadas cremosas pensadas para compartilhar em família.',
            previsao: 'Em breve',
        },
        {
            id: 'kits-presente',
            titulo: 'Caixas Presenteáveis',
            resumo: 'Kits sazonais e lembrancinhas delicadas para datas especiais.',
            previsao: 'Em breve',
        },
        {
            id: 'doces-finos',
            titulo: 'Linha de Doces Finos',
            resumo: 'Novos formatos e recheios especiais para mesas de eventos.',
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
