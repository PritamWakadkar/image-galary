const express = require("express")
const mongoose = require("mongoose")
const postModel = require("./models/post.model")
const multer = require("multer")
const uploadFile = require("./services/storage.service")
const cors = require("cors")

const app=express()
app.use(cors())
app.use(express.json())

const upload = multer({storage: multer.memoryStorage()})


app.post("/create-post",upload.single("image"),async (req,res)=>{
    console.log(req.body);
    console.log(req.file)

    const result = await uploadFile(req.file.buffer)
    
    const post = await postModel.create({
        image:result.url,
        caption:req.body.caption,
    })
    
    return res.status(201).json({
        message:"post created succesfully!!",
        post
    })
})

app.get("/post",async (req,res)=>{
    const post = await postModel.find()

    return res.status(201).json({
        message:"post fetched succesfully !!",
        post
    })
})




module.exports=app