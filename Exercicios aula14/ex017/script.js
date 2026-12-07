function tabuada() {
    var numero = window.document.getElementById('txtnumero')
    var tabuada = window.document.getElementById('seltab')
    if (numero.value.length == 0){
        window.alert("Por favor,digite um número!")
    } else {
        var n = Number(numero.value)
        tabuada.innerHTML =''
        for (var c = 1; c <= 10; c++) {
            var item = document.createElement('option')
            item.text = `${n} x ${c} = ${n*c}`
            item.value = `tab{c}`
            tabuada.appendChild(item)
        }
    }
}