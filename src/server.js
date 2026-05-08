const express = require('express');
const app = express();

app.use(express.json());

const usuarioRoutes = require('./routes/usuarioRoutes');
const turmaRoutes = require('./routes/turmaRoutes');
const doacaoRoutes = require('./routes/doacaoRoutes');
const configRoutes = require('./routes/configRoutes');
const viewRoutes = require('./routes/viewRoutes');

app.use('/usuarios', usuarioRoutes);
app.use('/turmas', turmaRoutes);
app.use('/doacoes', doacaoRoutes);
app.use('/config', configRoutes);
app.use('/views', viewRoutes);

app.listen(3000, () => {
    console.log(`🚀 Servidor rodando em http://localhost:3000`);
    console.log(`Rotas disponíveis: /usuarios, /turmas, /doacoes, /config, /views`);
});