export abstract class Principal {

    private _codigo: number;
    private _nome: string;
    private _quantidade: number;
    private _valor: number;

    constructor(codigo: number, nome: string, quantidade: number, valor: number) {
        this._codigo = codigo;
        this._nome = nome;
        this._quantidade = quantidade;
        this._valor = valor;
    }

    public get codigo(): number {
        return this._codigo;
    }

    public get nome(): string {
        return this._nome;
    }

    public get quantidade(): number {
        return this._quantidade;
    }

    public get valor(): number {
        return this._valor;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public set quantidade(qtd: number) {
        this._quantidade = qtd;
    }

    public set valor(val: number) {
        this._valor = val;
    }

    public visualizar(): void {
        console.log(`Código: ${this.codigo}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Quantidade: ${this.quantidade}`);
        console.log(`Valor: R$ ${this.valor.toFixed(2)}`);
    }
}
