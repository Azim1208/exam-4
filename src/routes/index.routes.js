import moviesRouter from './movies.routes.js'
import { Router } from 'express'


const router = Router();


router
    .use('/movies', moviesRouter)

export default router