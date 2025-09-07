const  { Router } = require('express');
const postRouter = require('./posts.router.js');
const router = Router();


function setupRoutes(app) {

  app.use('/api', router, (req, res) => { return res.status(404).json({ message: 'Not Found' }) });

    router.use('/posts', postRouter);

}

module.exports = setupRoutes;
