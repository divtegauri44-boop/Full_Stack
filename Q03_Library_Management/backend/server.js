require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q03_library_management')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/books', async(req,res)=>res.json(await Record.find()));
app.post('/api/books', async(req,res)=>res.json(await Record.create({...req.body,status:'Available'})));
app.post('/api/issue/:id', async(req,res)=>{let b=await Record.findById(req.params.id); if(!b)return res.status(404).json({message:'Book not found'}); if(b.status==='Issued')return res.status(400).json({message:'Already issued'}); b.status='Issued'; b.member=req.body.member; await b.save(); res.json(b);});
app.post('/api/return/:id', async(req,res)=>{let b=await Record.findByIdAndUpdate(req.params.id,{status:'Available',member:''},{new:true}); res.json(b);});
app.get('/api/issued', async(req,res)=>res.json(await Record.find({status:'Issued'})));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
