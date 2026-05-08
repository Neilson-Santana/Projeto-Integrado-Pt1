const viewModel = require('../models/viewModel');

exports.getResumoDoacoes = async (req, res) => {
    try {
        const dados = await viewModel.findAllDoacoesDetalhadas();
        res.json(dados);
    } catch (err) {
        console.error('Erro na View Doações:', err);
        res.status(500).json({ error: 'Erro ao buscar resumo detalhado de doações' });
    }
};

exports.getResumoTurmas = async (req, res) => {
    try {
        const dados = await viewModel.findAllTurmasResponsaveis();
        res.json(dados);
    } catch (err) {
        console.error('Erro na View Turmas:', err);
        res.status(500).json({ error: 'Erro ao buscar resumo de turmas e responsáveis' });
    }
};

exports.getResumoMetas = async (req, res) => {
    try {
        const dados = await viewModel.findAllProgressoMetas();
        res.json(dados);
    } catch (err) {
        console.error('Erro na View Metas:', err);
        res.status(500).json({ error: 'Erro ao buscar progresso das metas' });
    }
};