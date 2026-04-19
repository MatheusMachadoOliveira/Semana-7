// 1. Dados iniciais
let nome = prompt("Qual é o seu nome?");

// Função auxiliar para validar se a entrada é um número válido
function lerNumero(mensagem) {
    let valor = prompt(mensagem);
    // 2. Validação com while (requisito obrigatório)
    while (isNaN(Number(valor)) || valor === "" || valor === null) {
        valor = prompt("Entrada inválida! Por favor, digite apenas números para: " + mensagem);
    }
    return Number(valor);
}

let renda = lerNumero("Informe sua renda mensal:");

let qtdDespesas = lerNumero("Quantas despesas você quer informar? (Entre 1 e 5)");

// Regra de limite para qtdDespesas (1 a 5)
if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}

// 3. Lançamento de despesas com for
let totalDespesas = 0;
for (let i = 1; i <= qtdDespesas; i++) {
    let valorDespesa = lerNumero("Digite o valor da Despesa " + i + ":");
    totalDespesas += valorDespesa;
}

// 4. Análise com if / else
let classificacao = "";
let sobra = renda - totalDespesas;

if (totalDespesas > renda) {
    classificacao = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    // Cálculo da margem (30% da renda)
    if (sobra >= (renda * 0.3)) {
        classificacao = "✅ Ótimo: boa margem de sobra.";
    } else {
        classificacao = "🙂 Ok: dá para melhorar a sobra.";
    }
}

// 5. Saída final formatada
let resultadoFinal = `
--- RELATÓRIO DE ORÇAMENTO ---
Usuário: ${nome}
Renda Mensal: R$ ${renda.toFixed(2)}
Total de Despesas: R$ ${totalDespesas.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}
------------------------------
Status: ${classificacao}
`;

// Exibição
alert(resultadoFinal);
console.log(resultadoFinal);