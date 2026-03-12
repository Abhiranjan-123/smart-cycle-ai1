const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())

// ================= DATABASE CONNECTION =================

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))


// ================= USER SCHEMA =================

const userSchema = new mongoose.Schema({

name:String,
email:{
type:String,
unique:true
},
password:String,

history:[
{
action:String,
time:{
type:Date,
default:Date.now
}
}
]

})

const User = mongoose.model("User",userSchema)



// ================= SIGNUP =================

app.post("/signup", async(req,res)=>{

try{

const {name,email,password} = req.body

// check if already exists
const userExist = await User.findOne({email})

if(userExist){

return res.json({
success:false,
message:"You already signed up"
})

}

// create user
const newUser = new User({

name,
email,
password,
history:[
{action:"Account Created"}
]

})

await newUser.save()

res.json({

success:true,
message:"Signup successful"

})

}catch(err){

console.log(err)

res.json({
success:false,
message:"Server error"
})

}

})



// ================= LOGIN =================

app.post("/login", async(req,res)=>{

try{

const {email,password} = req.body

const user = await User.findOne({email,password})

// user not found
if(!user){

return res.json({

success:false,
message:"User not found, signup first"

})

}

// store login history
user.history.push({

action:"User Logged In"

})

await user.save()

res.json({

success:true,
message:`Welcome ${user.name}`,
name:user.name,
email:user.email

})

}catch(err){

console.log(err)

res.json({
success:false,
message:"Server error"
})

}

})



// ================= STORE ACTIVITY =================

app.post("/activity", async(req,res)=>{

try{

const {email,action} = req.body

const user = await User.findOne({email})

if(!user){

return res.json({
message:"User not found"
})

}

user.history.push({

action:action

})

await user.save()

res.json({

message:"Activity stored"

})

}catch(err){

res.json({
message:"Server error"
})

}

})



// ================= GET USER HISTORY =================

app.get("/history/:email", async(req,res)=>{

try{

const user = await User.findOne({

email:req.params.email

})

if(!user){

return res.json({
message:"User not found"
})

}

res.json({

name:user.name,
email:user.email,
history:user.history

})

}catch(err){

res.json({
message:"Server error"
})

}

})



// ================= SERVER START =================

app.listen(5000,()=>{

console.log("Server running on port 5000")

})