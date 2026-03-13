const form = document.getElementById("loginForm")
const resultado = document.getElementById("resultado")

form.addEventListener("submit", async function(event){

event.preventDefault()

const usuario = document.getElementById("usuario").value
const senha = document.getElementById("senha").value

try{

const resposta = await fetch("http://localhost:3000/login",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
usuario:usuario,
senha:senha
})

})

if(resposta.status === 200){

resultado.innerText = "Login correto!"

}
else if(resposta.status === 401){

resultado.innerText = "Usuário ou senha incorreto."

}
else{

resultado.innerText = "Erro na requisição."

}

}catch(erro){

resultado.innerText = "Não foi possível conectar ao servidor."

}

})