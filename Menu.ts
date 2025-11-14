import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                   LOJA ESCOTEIRA                    ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Adicionar Produto                    ");
        console.log("            2 - Listar todos Produtos                ");
        console.log("            3 - Buscar Produto por código            ");
        console.log("            4 - Atualizar Dados do Produto           ");
        console.log("            5 - Excluir Produto                      ");
        console.log("            6 - Sair do Sistema                      ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 9) {
            console.log("\nLoja Escoteira - Sempre Alerta!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nAdicionar Produto\n\n");

                break;
            case 2:
                console.log("\n\nListar todos Produtos\n\n");

                break;
            case 3:
                console.log("\n\nConsultar dados do Produto - por número\n\n");

                break;
            case 4:
                console.log("\n\nAtualizar dados do Produto\n\n");

                break;
            case 5:
                console.log("\n\nExcluir um Produto\n\n");

                break;
            default:
                console.log("\nOpção Inválida!\n");

                break;
        }
    }

}

/* Função com os dados da pessoa desenvolvedora */
export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Eduardo Pagel - eduardo_pagel@hotmail.com");
    console.log("github.com/eduardopagel140");
    console.log("*****************************************************");
}

main();