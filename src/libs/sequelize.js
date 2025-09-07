const  {Sequelize} = require("sequelize");
const setUpModels = require("../database/models/index");
const User = encodeURIComponent("root");
const Pass = encodeURIComponent("");
const Dialect = ("mysql");

const Uri = `${Dialect}://${User}:${Pass}@localhost:3306/backblog`;

const sequelize = new Sequelize(Uri,{
    dialect: Dialect,
    logging: false

});

setUpModels(sequelize);
module.exports = sequelize;
//axios administra las peticiones http
//npm install mongoose
//sequelize es un ORM (mapa de objetos relacionales) que permite interactuar con bases de datos SQL utilizando objetos de JavaScript en lugar de escribir consultas SQL directamente.