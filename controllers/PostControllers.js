
import PostServis from "../servis/PostServis.js"

class PostControllers{
    async create(req, res){
        try{
            const post = await PostServis.create(req.body)
            res.json(post)
        }catch(error){
            throw new Error(error)
        }
    }
    async getAll(req, res) {
        try {
            const { sort } = req.query; 
            const posts = await PostServis.getAll(sort);
            res.json(posts);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getOne(req, res){
        try{
            const post = await PostServis.getOne(req.params.id)
            res.json(post)
        }catch{
            res.json({message: error})
        }
    }
    async update(req, res){
        try{

            const updatedPost = await PostServis.update(req.params.id,req.body,{new:true})
            res.json(updatedPost)
        }catch{
            res.json({message: error})
        }
    }
    async delete(req, res){
        try{
            const deletedPost = await PostServis.delete(req.params.id)
            res.json(deletedPost)
        }catch{
            res.json({message: error})
        }
    }
    async search(req, res) {
    try {
        const { q } = req.query;
        const posts = await PostServis.search(q);
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
}


export default new PostControllers()