require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q04_employee_leave')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/leaves', async(req,res)=>res.json(await Record.find()));
app.post('/api/leaves', async(req,res)=>{if(new Date(req.body.toDate)<new Date(req.body.fromDate))return res.status(400).json({message:'Invalid dates'}); res.json(await Record.create({...req.body,status:'Pending'}));});
app.patch('/api/leaves/:id', async(req,res)=>res.json(await Record.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true})));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
