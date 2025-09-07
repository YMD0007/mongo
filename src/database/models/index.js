const  {Post,  PostSchema} = require("./post");


function setUpModels(sequelize) {
    //inicializacion
    Post.init(PostSchema, Post.config(sequelize));
    //relaciones
    Post.associate(sequelize.models);
}

module.exports = setUpModels ;
// tiene todas las rutas bajo el esquema de orm