require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q10_hostel_allocation')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/rooms',async(req,res)=>res.json(await Record.find()));
app.post('/api/rooms',async(req,res)=>res.json(await Record.create({...req.body,students:[]})));
app.post('/api/allocate/:id',async(req,res)=>{let r=await Record.findById(req.params.id);if(!r)return res.status(404).json({message:'Room not found'});let students=r.students||[];if(students.length>=Number(r.capacity))return res.status(400).json({message:'Room is full'});students.push(req.body.student);r.students=students;await r.save();res.json(r);});
app.get('/api/occupancy',async(req,res)=>{let rooms=await Record.find();res.json(rooms.map(r=>({roomNo:r.roomNo,capacity:r.capacity,occupied:(r.students||[]).length,vacant:Number(r.capacity)-(r.students||[]).length})));});

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
