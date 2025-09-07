const connection = require("../libs/mysql");
const Post = require("../models/posts");
const {models} =  require("./../libs/sequelize");

class PostRepository {
   
    #posts = [];
    #connection =null;

    constructor(){
        this.#posts=[];
        this.getConnection();
    }

    async getConnection(){
            this.#connection = await connection();
        
    }

    // async get(){
    //     const query = "SELECT * FROM posts";
    //     const [rows] = await this.#connection.execute(query);
    //     return rows.map((row) => new post(row.id, row.title, row.content));
    // }
    
   async get(){
        const posts = await models.Post.findAll();
        return posts.map((pst) => new Post(pst.id, pst.title, pst.content));
    }

    // async  create(post){
    //   const query = "INSERT INTO posts (title, content) VALUES (?, ?)";
    //   const values = [post.getTitle(), post.getContent()];
    //   const [result] = await this.#connection.execute(query, values);
    //   post.setID(result.insertId);
      
    //   return post;
    // }

async create(post){
  const newPost = await models.Post.create({
    title: post.getTitle(),
    content: post.getContent()
  });
  post.setID(newPost.id);
  const creado = new Post(newPost.id, newPost.title, newPost.content);
  return creado;
}

    // async getById(id) {
    //     const query = "SELECT * FROM posts WHERE id = ?";
    //     const [rows] = await this.#connection.execute(query, [id]);

    //     if(rows.length === 0) {
    //         return null;
    //     }
    //    const row = rows[0];
    //    return new Post(row.id, row.title, row.content);
    // }

    async getById(id) {
        const post = await models.Post.findByPk(id);
        return new Post(post.id, post.title, post.content);
    }

// async update(post) {
//     const query = "UPDATE posts SET title = ?, content = ? WHERE id = ?";
//     const values = [post.getTitle(), post.getContent(), post.getID()];
//     await this.#connection.execute(query, values);
//     return post;
// }
async update(post) {
    await models.Post.update(
        {
            title: post.getTitle(),
            content: post.getContent()
        },
        {
            where: {
                id: post.getID()
            }
        }
    );
    return post;
}

// async delete(post) {
//     const query = "DELETE FROM posts WHERE id = ?";
//     await this.#connection.execute(query, [post.getID()]);
// }

async delete(post) {
    await models.Post.destroy({
        where: {
            id: post.getID()
        }
    });

}
}


module.exports = PostRepository;