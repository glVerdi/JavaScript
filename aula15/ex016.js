let valores = [8, 1, 7, 4, 2, 9]
valores.sort()
/* for(let pos=0; pos<valores.length; pos++) {
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}
*/
for(let pos in valores) { // Funciona igual ao for anterior, mas só mais simplificado
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}