const express = require('express');
const app = express();
const port = 3000;
const itemRoutes = require('./routers/')
const sequelize = require('sequelize');
app.use(express.json);
 app.get('/', (req, res) => { 

 })

app.listen (3000, ()=> {
    console.log("o app está rodando na porta 3000")
});
