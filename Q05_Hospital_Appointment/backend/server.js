require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q05_hospital_appointment')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/appointments', async(req,res)=>res.json(await Record.find({date:{$gte:new Date().toISOString().slice(0,10)}})));
app.post('/api/appointments', async(req,res)=>{let exists=await Record.findOne({doctor:req.body.doctor,date:req.body.date,slot:req.body.slot}); if(exists)return res.status(409).json({message:'Doctor slot already booked'}); res.json(await Record.create(req.body));});

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
