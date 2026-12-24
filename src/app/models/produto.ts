
// Interface que define a estrutura de um produto do cardápio
export interface Produto {
    id: number;   // Identificador único do produto
    nome: string;
    preco: number;
    quantidade: number;
    categoria: string;
    link_imagem: string;
}