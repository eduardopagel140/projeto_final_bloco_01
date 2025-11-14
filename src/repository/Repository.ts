import { Principal } from "../model/Principal";

export interface ProdutoRepository {

    adicionar(produto: Principal): void;
    listarTodos(): void;
    buscarPorCodigo(codigo: number): Principal | null;
    atualizar(produto: Principal): void;
    deletar(codigo: number): void;
}