
function calcular() {
    const qtd = Number(document.getElementById("quantidade").value);
    const dias = Number(document.getElementById("dias").value);

    if (isNaN(qtd) || qtd <= 0) {
        alert("Digite uma quantidade válida de funcionários");
        return;
    }

    if (isNaN(dias) || dias <= 0) {
        alert("Digite uma quantidade válida de dias");
        return;
    }

    let valorPorPessoa;
    let faixa;

    if (qtd <= 49) {
        valorPorPessoa = 4.50;
        faixa = "1 a 49 pessoas";
    } else if (qtd <= 99) {
        valorPorPessoa = 4.10;
        faixa = "50 a 99 pessoas";
    } else if (qtd <= 149) {
        valorPorPessoa = 3.80;
        faixa = "100 a 149 pessoas";
    } else {
        valorPorPessoa = 3.60;
        faixa = "150 ou mais pessoas";
    }

    const custoPorDia = qtd * valorPorPessoa;
    const custoMensal = custoPorDia * dias;

    document.getElementById("resultado").innerHTML = `
                <p class="font-bold text-green-600 text-lg">R$ ${custoMensal.toFixed(2)}</p>
                <p class="text-sm text-gray-600 mt-2">R$ ${valorPorPessoa.toFixed(2)} por pessoa/dia</p>
                <p class="text-xs text-gray-500 mt-1">Faixa: ${faixa}</p>
            `;
}
