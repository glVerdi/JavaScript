let num = window.document.getElementById('txtnumero')
let lista = window.document.getElementById('lista')
let res = window.document.getElementById('res')
let valores = []
function isNumero(n) {
    if(Number(n) >= 1 && Number(n) <= 100) {
        return true
    } else {
        return false
    }
}
function inLista(n, l) {
    if(l.indexOf(Number(n)) != -1) {
        return true
    } else {
        return false
    }
}
function adicionar() {
    if (isNumero(num.value) && !inLista(num.value, valores)) {
        valores.push(Number(num.value))
        let item = document.createElement('option')
        item.text = `valor ${num.value} adicionado`
        lista.appendChild(item)
        res.innerHTML = ''
    } else {
        window.alert('Valor inválido ou já encontrado na lista')
    }
    num.value = ''
    num.focus()
}
function finalizar() {
  if (valores.length == 0) {
    window.alert("Adicione valores antes de finalizar")
  } else {
    let totalElementos = valores.length
    let maiorElemento = valores[0]
    let menorElemento = valores[0]
    let soma = 0
    let media = 0
    for (let pos in valores) {
      let valorAtual = Number(valores[pos])
      soma += valorAtual

      if (valorAtual > maiorElemento) maiorElemento = valorAtual
      if (valorAtual < menorElemento) menorElemento = valorAtual
    }
    media = soma / totalElementos
    res.innerHTML = "";
    res.innerHTML += `<p>Ao todo, temos ${totalElementos} números cadastrados.</p>`
    res.innerHTML += `<p>O maior valor informado foi ${maiorElemento}.</p>`
    res.innerHTML += `<p>O menor valor informado foi ${menorElemento}.</p>`
    res.innerHTML += `<p>Somando todos os valores, temos ${soma}.</p>`
    res.innerHTML += `<p>A média dos valores digitados é ${media}.</p>`
  }
}
