var atual = new Date() // cria um objeto data com a data e horario atual
var hora = atual.getHours() // pega a hora atual do sistema
var minutos = atual.getMinutes() // pega os minutos atuais do sistema
var segundos = atual.getSeconds() // pega os segundos atuais do sistema
var horario = `${hora} horas : ${minutos} minutos : ${segundos} segundos` // cria uma string com a hora atual
var diaSemana = atual.getDay() // pega o dia da semana atual do sistema
switch (diaSemana ) {
    case 0:
        console.log(`Hoje é domingo e são exatamente ${horario}.`)
        break
    case 1:
        console.log(`Hoje é segunda e são exatamente ${horario}.`)
        break
    case 2:
        console.log(`Hoje é terça e são exatamente ${horario}.`)
        break
    case 3:
        console.log(`Hoje é Quarta e são exatamente ${horario}.`)
        break
    case 4:
        console.log(`Hoje é quinta e são exatamente ${horario}.`)
        break
    case 5:
        console.log(`Hoje é sexta e são exatamente ${horario}.`)
        break
    case 6:
        console.log(`Hoje é sábado e são exatamente ${horario}.` )
        break
    default:
        consdole.log("[ERRO] Dia da semana inválido!")
}
if (hora >= 6 && hora <= 12) {
    console.log("Bom dia")
} else if ( hora <= 18) {
    console.log("Boa tarde")
} else if (hora > 18 && hora <= 24){
    console.log("Boa noite")
} else {
    console.log("Boa madrugada")
}