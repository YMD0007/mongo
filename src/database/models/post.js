const { Model, DataTypes } = require('sequelize');
const { all } = require('../../router/posts.router');
const PostTable = "posts";

const PostSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.TEXT('long'),
        allowNull: false
    }
}
class Post extends Model {
    static associate(models) {
        //relaciones 
       
    }
//enlazar el contexto
    static config (sequelize){
        return{
            sequelize,
            tableName: PostTable,
            modelName: 'Post',
            timestamps: false
        }
    }
}

module.exports = {PostTable, PostSchema, Post};


// solo cambie el archivo mysql.js por mongo.js y el sequelize por mongoose,
// instale el mongoose e instale la extension de mongodb en vs code
//no he hecho nada mas, tambien esta es la rama yeison, git checkout Yeison