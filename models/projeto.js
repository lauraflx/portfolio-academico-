const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Projeto = sequelize.define("Projeto", {
  titulo: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT },
  link: { type: DataTypes.STRING },
  concluido: { type: DataTypes.BOOLEAN, defaultValue: false }
});

module.exports = Projeto;
