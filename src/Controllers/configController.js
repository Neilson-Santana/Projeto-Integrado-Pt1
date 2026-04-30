const configModel = require('../models/configModel');

exports.getConfigs = async (req, res) => {
    try {
        const configs = await configModel.findAll();
        res.json(configs);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao buscar configurações' });
    }
};

exports.getConfigById = async (req, res) => {
    const { id } = req.params;
    try {
        const config = await configModel.findById(id);
        if (!config) return res.status(404).json({ error: 'Configuração não encontrada' });
        res.json(config);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao buscar configuração' });
    }
};

exports.createConfig = async (req, res) => {
    const { meta, id_doacoes } = req.body;
    if (!meta || !id_doacoes) {
        return res.status(400).json({ error: "Meta e ID da doação são obrigatórios" });
    }
    try {
        const newConfig = await configModel.create(meta, id_doacoes);
        res.status(201).json(newConfig);
    } catch (err) {
        res.status(500).json({ error: "Erro interno ao criar configuração" });
    }
};

exports.updateConfig = async (req, res) => {
    const { id } = req.params;
    const { meta, id_doacoes } = req.body;
    try {
        const updated = await configModel.update(id, meta, id_doacoes);
        if (!updated) return res.status(404).json({ error: 'Configuração não encontrada.' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao atualizar configuração' });
    }
};

exports.deleteConfig = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await configModel.delete(id);
        if (!deleted) return res.status(404).json({ error: "Configuração não encontrada" });
        res.json({ message: "Configuração removida com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "Erro interno ao deletar configuração" });
    }
};