const crypto = require('crypto');
const PostRepository = require('../repositories/post.repositorie');
const Post = require('../models/posts.js');

class PostsService {
    posts = [];
    #repository;

    constructor() {
        this.#repository = new PostRepository();
    }

    async get() {
        const posts = await this.#repository.get();
        return posts.map(post => post.getvalues());
    }
    
   async create(title, content) {
       const id = crypto.randomUUID();
       const post = new Post(id, title, content);
       const createPost = await this.#repository.create(post);
       return createPost.getvalues();
   }

   async update(id, title, content) {
       const post = await this.#repository.getById(id);
       if (!post) {
           return null; // Post no encontrado
       }
       post.setTitle(title);
       post.setContent(content);
       await this.#repository.update(post);
       return post.getvalues();
   }

   async delete(id) {
       const post = await this.#repository.getById(id);
       if (!post) {
           return null; // Post no encontrado
       }
       await this.#repository.delete(post);
       return { message: 'Post deleted successfully' };
   }

   async getById(id) {
       const post = await this.#repository.getById(id);

       if (!post) {
           return null;
       }
       return post.getvalues();
   }
}

module.exports = PostsService;
