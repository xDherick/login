const express = require("express")
const app = express()

app.use(express.json())
app.use((req,res,next)=>{
res.setHeader("Access-Control-Allow-Origin","*")
res.setHeader("Access-Control-Allow-Headers","Content-Type")
next()
})
const USUARIO = "admin"
const SENHA = "123"

app.post("/login", (req, res) => {

    const { usuario, senha } = req.body

    if(!usuario || !senha){
        return res.status(400).json({
            mensagem: "Requisição inválida"
        })
    }

    if(usuario === USUARIO && senha === SENHA){
        return res.status(200).json({
            mensagem: "Login realizado com sucesso"
        })
    }

    return res.status(401).json({
        mensagem: "Credenciais inválidas"
    })

})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})