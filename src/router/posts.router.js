const { Router } = require('express');
const PostsService = require('../services/posts.service.js');

const router = Router();
const postsService = new PostsService();

// GET /api/posts
router.get('/', async (req, res) => {
    const posts = await postsService.get();

    return res.status(200).json(posts);
});

// GET /api/posts/:id
router.get("/:id", async (req, res) => {
    const { id } = req.params;
    const post = await postsService.getById(id);
    if (post === null) {
        return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json(post);
});

// POST /api/posts
router.post('/', async (req, res) => {
    const { title, content } = req.body;
    const post = await postsService.create(title, content);
    res.status(201).json(post);
});

// PUT /api/posts/:id
router.put('/:id',async (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    const post = await postsService.update(id, title, content);

    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json(post);
});

// DELETE /api/posts/:id
router.delete('/:id', async(req, res) => {
   const { id } = req.params;
   const deleted = await postsService.delete(id);
   if (!deleted) {
       return res.status(404).json({ message: "Post not found" });
   }

   res.status(200).json(deleted); // Devuelve mensaje de confirmación desde el servicio
});

module.exports = router;
