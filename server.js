const express = require("express");
const app = express();

app.get('/', (req, res)=>{
    res.send("Servidor Shopee local ativo")
}) 
app.listen(3000,  '0.0.0.0',() => {
    console.log("Servidor rodando em:")
    console.log('Servidor rodando em http://localhost:3000');
});

