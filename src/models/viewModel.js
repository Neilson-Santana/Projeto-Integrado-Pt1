const pool = require('../config/database');

const viewModel = {
    findAllDoacoesDetalhadas: async () => {
        const text = 'SELECT * FROM vw_doacoes_detalhadas';
        const result = await pool.query(text);
        return result.rows;
    },

    findAllTurmasResponsaveis: async () => {
        const text = 'SELECT * FROM vw_turmas_responsaveis';
        const result = await pool.query(text);
        return result.rows;
    },

    findAllProgressoMetas: async () => {
        const text = 'SELECT * FROM vw_progresso_metas';
        const result = await pool.query(text);
        return result.rows;
    }
};

module.exports = viewModel;