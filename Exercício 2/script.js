
function calcular() {
    const salario = Number(document.getElementById("salario").value);

    if (isNaN(salario) || salario <= 0) {
        alert("Digite um salário válido");
        return;
    }

    let percentual;
    let faixa;

    if (salario <= 1200) {
        percentual = 16;
        faixa = "até R$ 1.200,00";
    } else if (salario <= 2100) {
        percentual = 13;
        faixa = "de R$ 1.200,01 até R$ 2.100,00";
    } else if (salario <= 3000) {
        percentual = 10;
        faixa = "de R$ 2.100,01 até R$ 3.000,00";
    } else {
        percentual = 5;
        faixa = "acima de R$ 3.000,00";
    }

    const aumento = salario * percentual / 100;
    const novoSalario = salario + aumento;

    document.getElementById("resultado").innerHTML = `
                <p class="font-bold text-green-600">R$ ${novoSalario.toFixed(2)}</p>
                <p class="text-sm text-gray-600 mt-2">Aumento: ${percentual}% (R$ ${aumento.toFixed(2)})</p>
                <p class="text-xs text-gray-500 mt-1">Faixa: ${faixa}</p>
            `;
}
