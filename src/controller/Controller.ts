import { Principal } from "../model/Principal";

export class Controller {

    private lista: Array<Principal> = [];
    private codigo: number = 0;

    public gerarCodigo(): number {
        return ++this.codigo;
    }

    public cadastrar(produto: Principal): void {
        this.lista.push(produto);
        console.log("\nProduto cadastrado com sucesso!");
    }

    public listarTodos(): void {
        if (this.lista.length === 0) {
            console.log("\nNenhum produto encontrado.");
            return;
        }

        this.lista.forEach(p => {
            console.log("--------------------------");
            p.visualizar();
        });
    }

    public procurarPorCodigo(codigo: number): void {
        let produto = this.buscarNoArray(codigo);

        if (produto) {
            produto.visualizar();
        } else {
            console.log(`\nProduto código ${codigo} não encontrado!`);
        }
    }

    public atualizar(produtoAtualizado: Principal): void {
        let index = this.lista.findIndex(p => p.codigo === produtoAtualizado.codigo);

        if (index !== -1) {
            this.lista[index] = produtoAtualizado;
            console.log("\nProduto atualizado com sucesso!");
        } else {
            console.log("\nProduto não encontrado para atualização!");
        }
    }

    public deletar(codigo: number): void {
        let index = this.lista.findIndex(p => p.codigo === codigo);

        if (index !== -1) {
            this.lista.splice(index, 1);
            console.log("\nProduto removido com sucesso!");
        } else {
            console.log("\nProduto não encontrado!");
        }
    }

    public buscarNoArray(codigo: number): Principal | null {
        return this.lista.find(p => p.codigo === codigo) ?? null;
    }
}
