function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var formularioAno = window.document.getElementById('txtano')
    var res = window.document.getElementById('res')
    if (formularioAno.value.length == 0 || Number(formularioAno.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente')
    } else {
        var formularioSexo = window.document.getElementsByName('radsex')
        var idade = ano - Number(formularioAno.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if (formularioSexo[0].checked) {
            genero = 'Homem'
            if (idade >= 0 && idade < 12) {
                // Criança
                img.setAttribute('src', 'foto-bebe-m.png')
            } else if (idade < 18) {
                // Jovem
                img.setAttribute('src', 'foto-jovem-m.png')
            } else if(idade < 60) {
                // Adulto
                img.setAttribute('src', 'foto-adulto-m.png')
            } else {
                // Idoso
                img.setAttribute('src', 'foto-idoso-m.png')
            }
        } else {
            genero = 'Mulher'
             if (idade >= 0 && idade < 12) {
                // Criança
                img.setAttribute('src', 'foto-bebe-f.png')
            } else if (idade < 18) {
                // Jovem
                img.setAttribute('src', 'foto-jovem-f.png')
            } else if(idade < 50) {
                // Adulto
                img.setAttribute('src', 'foto-adulto-f.png')
            } else {
                // Idoso
                img.setAttribute('src', 'foto-idoso-f.png')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Você é um(a) ${genero} com ${idade} anos`
        //res.appendChild(img)
    }
}