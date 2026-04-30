const pool = require('../config/database');

exports.findAll = async () => {
    const text = 'SELECT idu, nome, email FROM usuarios ORDER BY idu';
    const result = await pool.query(text);
    return result.rows;
};

exports.findById = async (id) => {
    const text = 'SELECT idu, nome, email FROM usuarios WHERE idu = $1';
    const result = await pool.query(text, [id]);
    return result.rows;
};

exports.create = async (nome, email) => {
    const text = `INSERT INTO usuarios (nome, email) VALUES ($1, $2) RETURNING *`;
    const values = [nome, email];
    const result = await pool.query(text, values);
    return result.rows;
};

exports.update = async (id, nome, email) => {
    const text = `UPDATE usuarios SET nome = $1, email = $2 WHERE idu = $3 RETURNING *`;
    const values = [nome, email, id];
    const result = await pool.query(text, values);
    return result.rows;
};

exports.delete = async (id) => {
    const text = 'DELETE FROM usuarios WHERE idu = $1 RETURNING *';
    const result = await pool.query(text, [id]);
    return result.rows;
};