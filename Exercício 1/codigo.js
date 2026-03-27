
function calcular() {
    const salario = Number(document.getElementById("salario").value);
    const horasNormais = Number(document.getElementById("horasNormais").value);
    const horasFinalSemana = Number(document.getElementById("horasFinalSemana").value);

    if (isNaN(salario) || salario <= 0) {
        alert("Digite um salário válido");
        return;
    }

    if (isNaN(horasNormais) || horasNormais < 0) {
        alert("Digite horas normais válidas");
        return;
    }

    if (isNaN(horasFinalSemana) || horasFinalSemana < 0) {
        alert("Digite horas de fim de semana válidas");
        return;
    }

    const valorHora = salario / 200;
    const extraNormal = valorHora * horasNormais;
    const extraFimSemana = (valorHora * 1.5) * horasFinalSemana;
    const total = extraNormal + extraFimSemana;

    document.getElementById("resultado").innerHTML = `R$ ${total.toFixed(2)}`;
}
