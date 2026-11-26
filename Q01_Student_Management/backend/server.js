require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q01_student_management')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/students', async (req,res)=>{ const q=req.query.search||''; res.json(await Record.find({$or:[{name:{$regex:q,$options:'i'}},{rollNo:{$regex:q,$options:'i'}}]})); });
app.post('/api/students', async (req,res)=>res.json(await Record.create(req.body)));
app.put('/api/students/:id', async (req,res)=>res.json(await Record.findByIdAndUpdate(req.params.id,req.body,{new:true})));
app.delete('/api/students/:id', async (req,res)=>res.json(await Record.findByIdAndDelete(req.params.id)));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
