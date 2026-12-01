const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-"

function gerarSenha() {
    const tamanho = document.getElementById("tamanho").value

    // validação do mínimo de 8 caracteres
    if (tamanho < 8) {
        mostrarMensagem("A senha precisa ter no mínimo 8 caracteres", "erro")
        document.getElementById("senha").value = ""
        return
    }

    let senha = ""

    for (let i = 0; i < tamanho; i++) {
        const aleatorio = Math.floor(Math.random() * caracteres.length)
        senha = senha + caracteres.charAt(aleatorio)
    }

    document.getElementById("senha").value = senha
    mostrarMensagem("", "")
}

function copiar() {
    const valor = document.getElementById("senha").value

    if (valor) {
        navigator.clipboard.writeText(valor)
        mostrarMensagem("Senha Copiada", "sucesso")
    } else {
        mostrarMensagem("Nenhuma senha foi gerada", "erro")
    }
}

function mostrarMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem")
    mensagem.innerHTML = texto
    mensagem.className = tipo
}
