require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q15_placement_portal')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/drives',async(req,res)=>res.json(await Record.find({kind:{$ne:'application'}})));
app.post('/api/drives',async(req,res)=>res.json(await Record.create(req.body)));
app.post('/api/apply',async(req,res)=>res.json(await Record.create({...req.body,kind:'application',status:'Applied'})));
app.get('/api/applicants',async(req,res)=>res.json(await Record.find({kind:'application'})));
app.patch('/api/applicants/:id',async(req,res)=>res.json(await Record.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true})));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
