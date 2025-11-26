
import { model , Schema } from  'mongoose'

const MoviesSchema = new Schema(
    {
        title : {type: String, unique: true},
        description :{type: String},
        language :{ type: String,enum : ['english', 'russian', 'uzbek']},
        genre : { type: String, enum: ['horror', 'thriller', 'comedy', 'action', 'animation', 'romance']}
} ,{
    versionKey :false,
    timestamps : true
}
) 

export default  model('Movies', MoviesSchema) 