import controller   from "../controllers/movies.controller.js";
import { Router } from 'express'

const router = Router();

router
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .post('/', controller.create)
    .patch('/:id', controller.update)
    .delete('/:id', controller.delete)


export default router