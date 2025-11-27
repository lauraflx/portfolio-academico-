const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Disciplina = sequelize.define("Disciplina", {
  nome: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: "Em andamento" }
});

module.exports = Disciplina;
