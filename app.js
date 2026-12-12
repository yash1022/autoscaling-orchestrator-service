import express from "express";


const app = express();

const map = new Map();
const instanceMap = new Map();


app.get("/assign:id",(req,res)=>{

    const user_id = req.params.id;

    if(map.has(user_id)){
       retu4rn res.status(200).json({ec2_ip:map.get(user_id)});
    }

    
    
     checkAndConfigure(res,map);
     assignEC2Instance(user_id,map,instanceMap);

     return res.status(200).json({ec2_ip:map.get(user_id)});






        
    
    

})

app.get("/release:id",(req,res)=>{
    const user_id = req.params.id;

    if(map.has(user_id))
    {
        releaseEC2Instance(map.get(user_id));
        map.delete(user_id);
        res.status(200).json({message:"Released EC2 instance for user "+user_id});
    }

    else
    {
        res.status(404).json({message:"No EC2 instance assigned for user "+user_id});
    }
})



export default app;