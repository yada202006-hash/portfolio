const express=require("express");
const router=express.Router();
require('dotenv').config();

router.post("/",async(req,res)=>{
    try{
        const {question}=req.body;
        if(!question ||!question.trim()){
            return res.status(400).json({
                error: "please enter your question"
            })
        }
        // send the question to fastapi and genrate answer
        const response=await fetch(
            `${process.env.AI_API_URL}/chat`,
            {
                method:"POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: question.trim()
                })
            }
        );
        if(!response.ok){
            throw new Error(`AI returned status response ${response.status}`)
        }
        const data= await response.json();
        res.json({
            answer:data.answer
        });

    }catch(err){
        console.error("chat route error",err);
        res.status(502).json({
            error: "AI assistant is temporarily unavailable."
        });

    }
});
module.exports=router;