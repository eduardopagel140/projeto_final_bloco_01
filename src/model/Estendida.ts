import { Principal } from "./Principal";

export class Estendida extends Principal {

    private _tamanho: string;

    constructor(codigo: number, nome: string, quantidade: number, valor: number, tamanho: string) {
        super(codigo, nome, quantidade, valor);
        this._tamanho = tamanho;
    }

    public get tamanho(): string {
        return this._tamanho;
    }

    public set tamanho(t: string) {
        this._tamanho = t;
    }

    public override visualizar(): void {
        super.visualizar();
        console.log(`Tamanho: ${this.tamanho}`);
    }
}
