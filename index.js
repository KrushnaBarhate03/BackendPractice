import express from 'express';
import cors from 'cors'
import { getHealth,getStudent,createStudent,deleteStudent,updateStudent,partiallyUpdate,getStudentId} from './controllers/students.js';
const app=express();
app.use(cors());
app.use(express.json());
const PORT=5001;
app.get("/",(req,res)=>{
    res.json({message:"Checking"});

})
app.get('/contact',(req,res)=>{
    res.json({message:"contact page"});
})

app.post("/about",(req,res)=>{
    res.json({message:"This is a about page"});
})
 



app.get("/health",getHealth)


 app.get("/students",getStudent)
 app.post("/students",createStudent)

 app.delete("/students/:id",deleteStudent)
 
app.put('/students/:id',updateStudent)

app.patch("/students/:id",partiallyUpdate)

app.get("/students/:id", getStudentId)

app.listen(PORT,()=>{
    console.log(`server is running from on PORT ${PORT}`);
})