function parimp(n) {
    if (n%2==0) {
        return 'par'
    } else {
        return 'impar' // irá ir para dentro de res
    }
}
//let res = parimp(11) // Chamada, com o parâmetro 11
console.log(parimp(11))