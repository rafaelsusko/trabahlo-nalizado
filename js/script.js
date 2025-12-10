document.getElementById("formcadastro").addEventListener("submit",function(event){
    //submete a dados sem que outra pag seja carregada
    event.preventDefault()
    //Declara as variaveis e pega os valores
    var salario = document.getElementById("pagamento").value

    localStorage.setItem("pagamento", salario);
    var data = document.getElementById("data").value
    var nome = document.getElementById("nome").value
    var gasto = document.getElementById("despesa").value
    //coloca os valores  para  pagamento,data,nome e despesa e atribui os dados que estão 
    // nas variáveis acima  data,nome,despesa
    var despeza={data:data ,nome:nome ,gasto:parseFloat(gasto)}
    //Ele cria um objeto chamado despeza, que é como uma “caixinha” com 3 informações:
    var lista_gasto =JSON.parse(localStorage.getItem('listagem')) || []
    //Inserir as despezas na lista
    lista_gasto.push(despeza)
    //adicionar as despezas no arquivo do local Storage
    localStorage.setItem('listagem',JSON.stringify(lista_gasto))
    document.getElementById('formcadastro').reset()//limpa os campos do formulario

    exibir_gastos()
    saldo_final();
})

function exibir_gastos(){
var lista_gasto = JSON.parse(localStorage.getItem('listagem'))||[]
//pega um texto salvo no navegador e transforma esse texto em um array.
var output=document.getElementById('output')
output.innerHTML=''
//Isso garante que a lista comece vazia antes de mostrar tudo de novo.
for(let i=0;i<lista_gasto.length;i++)
{
let li=document.createElement('li')
li.textContent=' Data: '+lista_gasto[i].data+' Nome: '+lista_gasto[i].nome+' Valor: '+lista_gasto[i].gasto
output.appendChild(li)
}}

function saldo_final() {
var salariofn = parseFloat(localStorage.getItem("pagamento")) || 0
var salario = parseFloat(localStorage.getItem("pagamento")) || 0
var lista_gasto = JSON.parse(localStorage.getItem("listagem")) || []
var total_gasto = 0
    
    for (let i = 0; i < lista_gasto.length; i++) {
        total_gasto += parseFloat(lista_gasto[i].gasto)
    }
   var resto = salario - total_gasto
    // mostra no HTML
    document.getElementById("total").textContent = "Saldo final: R$ " + resto
    document.getElementById("mstSalario").textContent = "Salário: R$ " + salariofn
    
    var lista_saldos = JSON.parse(localStorage.getItem("saldos")) || []
    lista_saldos.push(resto)
    localStorage.setItem("saldos", JSON.stringify(lista_saldos))

    // --- EXIBIR HISTÓRICO ---
    exibir_saldos()
}
     
    
saldo_final()
salariofn()

function exibir_saldos() {
    var lista_saldos = JSON.parse(localStorage.getItem("saldos")) || []
    var outputSaldos = document.getElementById("outputSaldos")
    outputSaldos.innerHTML = ""
  

    for (let i = 0; i < lista_saldos.length; i++) {
        let li = document.createElement("li")
     
   if (lista_saldos[i] !== undefined) {
    li.textContent = "Saldo nº " + (i + 1 ) + ": R$ " + lista_saldos[i]
    outputSaldos.appendChild(li)
}
        
    }
}