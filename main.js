const formContato = document.getElementById("form-contato")
let nome = document.getElementById("nome")
let telefone = document.getElementById("fone")
const corpoTabela = document.getElementById("corpo-tabela")

let linhas = ""

function inserirLinha(campoNome,campoTelefone){
    let linha = `<tr> <td>${campoNome}</td> <td>${campoTelefone}</td> </tr>`
    linhas += linha

}

function atualizaTabela(){
    corpoTabela.innerHTML = linhas
}

formContato.addEventListener("submit", function(evento) {
    evento.preventDefault()
    let campoNome = nome.value
    let campoTelefone = telefone.value
    inserirLinha(campoNome,campoTelefone)
    atualizaTabela()
    nome.value = ""
    telefone.value = ""
})
