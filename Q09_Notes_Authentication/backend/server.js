require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q09_notes_authentication')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

const bcrypt=require('bcryptjs'), jwt=require('jsonwebtoken');
const User=mongoose.model('User',new mongoose.Schema({name:String,email:{type:String,unique:true},password:String}));
function auth(req,res,next){try{req.user=jwt.verify((req.headers.authorization||'').replace('Bearer ',''),process.env.JWT_SECRET||'exam_secret');next();}catch(e){res.status(401).json({message:'Please login'});}}
app.post('/api/signup',async(req,res)=>{let password=await bcrypt.hash(req.body.password,10);try{res.json(await User.create({...req.body,password}));}catch(e){res.status(400).json({message:'Email already used'});}});
app.post('/api/login',async(req,res)=>{let u=await User.findOne({email:req.body.email});if(!u||!await bcrypt.compare(req.body.password,u.password))return res.status(401).json({message:'Invalid login'});res.json({token:jwt.sign({id:u._id},process.env.JWT_SECRET||'exam_secret')});});
app.get('/api/notes',auth,async(req,res)=>res.json(await Record.find({userId:req.user.id})));
app.post('/api/notes',auth,async(req,res)=>res.json(await Record.create({...req.body,userId:req.user.id})));
app.put('/api/notes/:id',auth,async(req,res)=>res.json(await Record.findOneAndUpdate({_id:req.params.id,userId:req.user.id},req.body,{new:true})));
app.delete('/api/notes/:id',auth,async(req,res)=>res.json(await Record.findOneAndDelete({_id:req.params.id,userId:req.user.id})));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
