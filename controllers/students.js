
const STUDENTS=[{
    id:1,
    name:"krushna",
    city:"Kolhar"
 },
{
    id:2,
    name:"Pratik",
    city:"Loni"
}];

const getHealth=(req,res)=>{
    res.json({
        success:true,
        message:"server is running"
    })
}


const getStudent=(req,res)=>{
    res.json  ({
        success:true,
        data: STUDENTS,
        messge:"Data feteched successfully"
    })
}

const createStudent=(req,res)=>{


    const{id,name,city}=req.body;

    for(const student of STUDENTS){
        if(id===student.id){
            return res.json({
                success:false,
                message:"ID already exsist"

            })
        }
    }

    if(!id){
        return res.json({
            success:false,
            message:"Please Enter the id"
        })
    }

    if(!name){
        return res.json({
            success:false,
            message:"please Enter Name"
        })
    }
   
    if(!city){
        return res.json({
            success:false,
            message:"Please Enter City"
        })
    }

    const studentObj={
        id,
        name,
        city
    }

    STUDENTS.push(studentObj);

    res.json({
        success:true,
        data:studentObj,
        message:"Data created successfully"
    })
 }

 const deleteStudent=(req,res)=>{
    const id= Number(req.params.id);
    let studentindex=-1
 STUDENTS.forEach((stu,i)=>{
    if(stu.id===id){
        studentindex=i;

    }
 })
 if(studentindex===-1){
    return res.json({
        success:false,
        message:"ID is not found"
    })
 }
else{
 STUDENTS.splice(studentindex,1)
 return res.json({
    success:true,
     message:"element is deleted" 
 })
}
 }

const updateStudent=(req,res)=>{
    const id=Number(req.params.id);
    const{name,city}=req.body;
    if(!name){
    res.json({
    success:false,
    message:"Please Add Name "
    })
}
if(!city){
     res.json({
        success:false,
        message:"Please Add city"
    })
}
    let studentindex=-1;
    STUDENTS.forEach((student,index)=>{
        if(student.id==id){
            studentindex=index;
        }
    })
    if(studentindex==-1){
        return res.json({
            success:false,
            message:"ID is not found"
        })
    }

     STUDENTS[studentindex]={
        id:id,
        name:name,
        city:city
     }
   res.json({
    success:true,
    data:STUDENTS[studentindex],
    message:`This ${id} update successfully`
   })
    
}
const partiallyUpdate=(req,res)=>{
    const id=Number(req.params.id);
    const {city}=req.body;
    if(!city){
        res.json({
            success:false,
            message:"added city firstly "
        })
    }
    let studentindex=-1;
    STUDENTS.forEach((student,index)=>{
       if(student.id==id){
        studentindex=index
       }
    })
    if(studentindex==-1){
        return res.json({
            success:false,
            message:"This ID is not found "
        })
    }

 const existingstudent=STUDENTS[studentindex];

 const updatestudent={
    ...existingstudent,city
 }
    
    STUDENTS[studentindex]=updatestudent;
   res.json({
        success:true,
        data:updatestudent,
        message:`City ${id} updated successfully`
    })

}

const getStudentId=(req,res)=>{
const id=Number(req.params.id)
let studentindex=-1
STUDENTS.forEach((stud,i)=>{
    if(stud.id==id){
        studentindex=i
    }
   
    })
    if(studentindex==-1){
        return res.json({
            success:false,
            message:`student with this ${id} does not exist`
        })
    }
    else{
        return res.json({
            success:true,
            data:STUDENTS[studentindex],
            message:`student with this ${id} fetch successfully`
        })
    }
    
}


export {
    getHealth,getStudent,createStudent,deleteStudent,updateStudent,partiallyUpdate,getStudentId
}