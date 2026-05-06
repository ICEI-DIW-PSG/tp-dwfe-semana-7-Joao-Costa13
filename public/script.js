var nome = prompt ('Digite seu nome')
var renda = Number(prompt ('Digite sua renda mensal'))
var qtddespesas = Number(prompt ('Digite a quantidade de despesas (se for menor que 1, usar 1; se for maior que 5, usar 5)'))

while (qtddespesas < 1 || qtddespesas > 5 || isNaN(renda) ) {
    renda = alert ('Entrada invalida!')
    renda = Number(prompt('Digite sua renda mensal novamente:'));
    qtddespesas = Number(prompt('Digite a quantidade de despesas (1 a 5):'))
}

var despesasTotal = 0

for (var i = 1; i <= qtddespesas; i++){
    var Entrada = Number (prompt ('Qual o valor da despesa ' + i))
    despesasTotal += Entrada
}

var sobra = 0
if (despesasTotal > renda){
    var classificacao = 'Atenção: você gastou mais do que ganhou.'
}
else {
    sobra = renda - despesasTotal
    if (sobra >= (renda * 0.3)){
        classificacao = 'Ótimo: boa margem de sobra.'
    }
    else 
        classificacao = 'Ok: dá para melhorar a sobra.'
}

var relatorio = `Nome: ${nome}
Renda: R$ ${Number(renda).toFixed(2)}
Despesas: R$ ${Number(despesasTotal).toFixed(2)}
Sobra: R$ ${Number(sobra).toFixed(2)}
Classificacao: ${classificacao}`

alert (`${relatorio}`)
console.log (`${relatorio}`)