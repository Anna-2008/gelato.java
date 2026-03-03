const express = require('express');
const app = express();
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const routes = require('./routers');

app.use(logger); // Middleware para logs de requisições
app.use(express.json()); // Para fazer parsing de JSON nas requisições

// Definir rotas
app.use('/', routes); // Roteador principal

// Middleware de tratamento de erros
app.use(errorHandler);

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});