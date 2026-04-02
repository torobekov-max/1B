import express from "express"
import mongoose from "mongoose"
import router from "./router/router.js"
import cors from "cors"


const app = express();

app.use(express.json())
app.use("/api", router)
app.use(cors());


const URLDB = "mongodb+srv://torobbekova_db_user:BXY10knUXoDwQFGf@less1.51i09sa.mongodb.net/?appName=less1"


const PORT = 4000


async function startProject(){
    try{
        await mongoose.connect(URLDB)
        app.listen(PORT, ()=>{
            console.log(`Server work on http://localhost:${PORT}`)
        
        })
    }catch(error){
        throw new Error(error)
    }
}

startProject()

