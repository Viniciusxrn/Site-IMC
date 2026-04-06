let buttonE = window.document.getElementById('buttonE')

buttonE.addEventListener('mouseenter',entrou)
buttonE.addEventListener('mouseout',saiu)
buttonE.addEventListener('click',consulta)


function entrou()
{
    buttonE.style.backgroundColor = 'yellow';
}
function saiu()
{
    buttonE.style.backgroundColor = 'white';
}
function consulta()
{
    let nome = window.document.getElementById('nome').value
    let idade = window.document.getElementById('idade').value
    let peso = window.document.getElementById('peso').value
    let altura = window.document.getElementById('altura').value
    let resultado = window.document.querySelector('.resultado');
    let mensagem = window.document.querySelector('.mensagem');
    let valor = peso / (altura * altura);
    let imc = Number.parseInt(valor);
    resultado.textContent = imc;
    if(imc >= 18 && imc < 25)
    {
        mensagem.textContent = `${nome}, VOCÊ ESTÁ COM PESO IDEAL`;
    }
    else if(imc < 18)
    {
        mensagem.textContent = `${nome}, VOCÊ ESTÁ COM PESO ABAIXO DO IDEAL `;
    }
    else
    {
        mensagem.textContent = `${nome}, VOCÊ ESTÁ COM SOBREPESO !`;
    }





    

}