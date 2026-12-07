var atual = new Date()
var diaSemana = atual.getDay() // pega o dia da semana atual do sistema

/*
    0 = Dimingo
    1 = Segunda
    2 = Terça
    3 = Quarta
    4 = Quinta
    5 = Sexta
    6 = Sábado

*/

// console.log(`Hoje é ${diaSemana}`)
switch (diaSemana ) {
    case 0:
        console.log("Hoje é domingo")
        break
    case 1:
        console.log("Hoje é segunda")
        break
    case 2:
        console.log("Hoje é terça")
        break
    case 3:
        console.log("Hoje é Quarta")
        break
    case 4:
        console.log("Hoje é quinta")
        break
    case 5:
        console.log("Hoje é sexta")
        break
    case 6:
        console.log("Hoje é sábado")
        break
    default:
        consdole.log("[ERRO] Dia da semana inválido!")
}