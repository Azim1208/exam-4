import Movies from "../schemas/movies.schema.js";
import successRes from "../utils/success-response.js";
import errorRes from "../utils/error-response.js";


class Controller {
    async findAll(_req, res){
       try {
        const movies = await Movies.find()
        return successRes(res, movies)
       } catch (error) {
        return errorRes(res, error)
       }
    }

    async findOne(req,res){
       try {
        const movie = await Movies.findById(req.params?.id);
        if(!movie){
            return 'There is not such kind of movie'
        }
        return successRes(res, movie)
       } catch (error) {
           return errorRes(res, error)
       } 
    }

    async create(req, res){
        try {
            const newMovie = await Movies.create(req.body);
            return successRes(res, newMovie, 201)
        } catch (error) {
            return errorRes(res, error)
        }
    }

    async update(req, res){
        try {
            const movie = await Movies.findByIdAndUpdate(req.params?.id, req.body, {new:  true});
            if (!movie) {
                return res.json(error.message)
            }
            return successRes(res, movie)
        } catch (error) {
            return errorRes(res, error)
        }
    }

    async delete(req, res){
        try {
            const movie = await Movies.findByIdAndDelete(req.params?.id)
            if (!movie) {
                return res.json("Movie is not found")
            }
            return successRes(res, movie)
        } catch (error) {
            return errorRes(res, error)
        }
    }
}

export default new Controller