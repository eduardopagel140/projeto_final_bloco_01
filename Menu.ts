import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Controller } from "./src/controller/Controller";
import { Principal } from "./src/model/Principal";
import { Estendida } from "./src/model/Estendida";

export function main() {

    let controller: Controller = new Controller();

    let opcao, codigo, quantidade, valor: number;
    let nome, tamanho: string;
    const tipos = ['Principal', 'Estendida'];

    while (true) {

        try {

            console.log(colors.bg.black, colors.fg.yellow,
                "*****************************************************");
            console.log("                    LOJA ESCOTEIRA                   ");
            console.log("*****************************************************");
            console.log("                                                     ");
            console.log("   1 - Adicionar Produto                             ");
            console.log("   2 - Listar todos os Produtos                      ");
            console.log("   3 - Consultar Produto por Código                  ");
            console.log("   4 - Atualizar Produto                             ");
            console.log("   5 - Excluir Produto                               ");
            console.log("   6 - Sair                                          ");
            console.log("                                                     ");
            console.log("*****************************************************");
            console.log(colors.reset);

            console.log("Entre com a opção desejada:");
            opcao = readlinesync.questionInt("");

            if (opcao === 6) {
                console.log(colors.fg.greenstrong, "\nLoja Escoteira - Sempre Aletra!");
                sobre();
                console.log(colors.reset);
                process.exit(0);
            }

            switch (opcao) {
                case 1:
                    console.log(colors.fg.whitestrong, "\nAdicionar Produto\n", colors.reset);

                    nome = readlinesync.question("Nome do Produto: ");
                    quantidade = readlinesync.questionInt("Quantidade: ");
                    valor = readlinesync.questionFloat("Valor (R$): ");

                    let tipo = readlinesync.keyInSelect(tipos, "\nEscolha o tipo:", { cancel: false });

                    if (tipo === 0) {
                        controller.cadastrar(
                            new Estendida(controller.gerarCodigo(), nome, quantidade, valor, "Único")
                        );
                    } else {
                        tamanho = readlinesync.question("Tamanho: ");
                        controller.cadastrar(
                            new Estendida(controller.gerarCodigo(), nome, quantidade, valor, tamanho)
                        );
                    }

                    keyPress();
                    break;

                case 2:
                    console.log(colors.fg.whitestrong, "\nListar Produtos\n", colors.reset);
                    controller.listarTodos();
                    keyPress();
                    break;

                case 3:
                    console.log(colors.fg.whitestrong, "\nConsultar Produto\n", colors.reset);
                    codigo = readlinesync.questionInt("Código: ");
                    controller.procurarPorCodigo(codigo);
                    keyPress();
                    break;

                case 4:
                    console.log(colors.fg.whitestrong, "\nAtualizar Produto\n", colors.reset);

                    codigo = readlinesync.questionInt("Código: ");
                    let p = controller.buscarNoArray(codigo);

                    if (p != null) {
                        nome = readlinesync.question("Novo nome: ");
                        quantidade = readlinesync.questionInt("Nova quantidade: ");
                        valor = readlinesync.questionFloat("Novo valor (R$): ");

                        if (p instanceof Estendida) {
                            tamanho = readlinesync.question("Novo tamanho: ");
                            controller.atualizar(
                                new Estendida(codigo, nome, quantidade, valor, tamanho)
                            );
                        } else {
                            controller.atualizar(
                                new Estendida(codigo, nome, quantidade, valor, "Único")
                            );
                        }
                    } else {
                        console.log(colors.fg.red, "Produto não encontrado!", colors.reset);
                    }

                    keyPress();
                    break;

                case 5:
                    console.log(colors.fg.whitestrong, "\nExcluir Produto\n", colors.reset);
                    codigo = readlinesync.questionInt("Código: ");
                    controller.deletar(codigo);
                    keyPress();
                    break;

                default:
                    console.log(colors.fg.red, "\nOpção inválida!", colors.reset);
                    keyPress();
                    break;
            }

        } catch (error) {
            console.log(colors.fg.red, "\nErro inesperado:", error, colors.reset);
        }
    }
}

function sobre() {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Eduardo Pagel");
    console.log("github.com/eduardopagel140");
    console.log("*****************************************************");
}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione ENTER para continuar...");
    readlinesync.prompt();
}

main();
