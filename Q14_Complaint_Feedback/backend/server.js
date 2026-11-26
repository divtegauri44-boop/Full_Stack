require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q14_complaint_feedback')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/complaints',async(req,res)=>res.json(await Record.find(req.query.status?{status:req.query.status}:{})));
app.post('/api/complaints',async(req,res)=>res.json(await Record.create({...req.body,status:'Open'})));
app.patch('/api/complaints/:id',async(req,res)=>res.json(await Record.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true})));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
