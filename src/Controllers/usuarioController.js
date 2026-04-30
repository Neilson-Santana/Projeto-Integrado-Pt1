const usuarioModel = require('../models/usuarioModel');

exports.getUsuarios = async (req, res) => {
    try {
        const usuarios = await usuarioModel.findAll();
        res.json(usuarios);
    } catch (err) {
        console.error('Erro ao buscar usuários: ', err);
        res.status(500).json({ error: 'Erro interno ao buscar usuários' });
    }
};

exports.getUsuarioById = async (req, res) => {
    const { id } = req.params;
    try {
        const usuario = await usuarioModel.findById(id);
        if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' });
        res.json(usuario);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao buscar usuário' });
    }
};

exports.createUsuario = async (req, res) => {
    const { nome, email } = req.body;
    if (!nome || !email) {
        return res.status(400).json({ error: "Nome e email são obrigatórios" });
    }
    try {
        const newUsuario = await usuarioModel.create(nome, email);
        res.status(201).json(newUsuario);
    } catch (err) {
        console.error('Erro ao criar usuário', err);
        res.status(500).json({ error: "Erro interno ao criar usuário" });
    }
};

exports.updateUsuario = async (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;
    if (!nome || !email) {
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' });
    }
    try {
        const updated = await usuarioModel.update(id, nome, email);
        if (!updated) return res.status(404).json({ error: 'Usuário não encontrado.' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao atualizar usuário' });
    }
};

exports.deleteUsuario = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await usuarioModel.delete(id);
        if (!deleted) return res.status(404).json({ error: "Usuário não encontrado" });
        res.json({ message: "Usuário removido com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "Erro interno ao deletar usuário" });
    }
};