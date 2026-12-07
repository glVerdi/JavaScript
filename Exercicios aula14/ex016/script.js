function contar() {
    var formularioInicio = window.document.getElementById('txtinicio')
    var formularioFim = window.document.getElementById('txtfim')
    var formularioPasso = window.document.getElementById('txtpasso')
    var res = window.document.getElementById('res')
    if (formularioInicio.value.length == 0 || formularioFim.value.length == 0 || formularioPasso.value.length == 0) {
        res.innerHTML = "Impossível contar"
        window.alert = ("[ERRO] Faltam dados")
    } else {
        res.innerHTML = "Contando: <br>"
        var inicio = Number(formularioInicio.value)
        var fim = Number(formularioFim.value)
        var passo = Number(formularioPasso.value)
        if (passo <= 0 ) {
            window.alert("Passo inválido! Considerando PASSO 1")
            passo = 1
        }
        if (inicio < fim) {
            // Contagem crescente
            for (var contador = inicio; contador <= fim; contador += passo) {
                res.innerHTML += `${contador} \u{1F449}`
            }
        } else {
            // Contagem regressiva
            for (var contador = inicio; contador >= fim; contador -= passo) {
                res.innerHTML += `${contador} \u{1F449}`
            }
        }
        res.innerHTML += `\u{1F3C1}`
    }
}