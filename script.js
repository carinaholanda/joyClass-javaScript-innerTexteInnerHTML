// No arquivo script.js capture os quatro elementos criados, e use a propriedade .innerText para adicionar conteúdo textual aos elementos 'h1' e 'a', e a propriedade .innerHTML para adicionar três itens simples na lista não ordenada, e três itens com links para outros sites na lista ordenada.   

let tituloH1 = document.getElementById("titulo");
console.log(tituloH1);
tituloH1.innerText = "Titulo adicionado no JS"


let linkA = document.querySelector("a");
console.log(linkA);
linkA.innerText = "Site da PROZ"

let elementOl = document.getElementById("lista-ordenada");
console.log(elementOl);
elementOl.innerHTML = `
<a href=""><li>Teste</li></a>
<a href=""><li>Teste</li></a>
<a href=""><li>Teste</li></a>
`

let elementUl = document.querySelector("ul");
console.log(elementUl);
elementUl.innerHTML = 
`
<li>Teste</li>
<li>Teste</li>
<li>Teste</li>
`