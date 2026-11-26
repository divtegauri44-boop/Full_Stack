require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q08_event_registration')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/registrations', async(req,res)=>res.json(await Record.find()));
app.post('/api/register', async(req,res)=>{if(await Record.findOne({email:req.body.email}))return res.status(409).json({message:'Email already registered'});res.json(await Record.create(req.body));});

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
