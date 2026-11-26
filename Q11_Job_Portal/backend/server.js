require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q11_job_portal')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/jobs',async(req,res)=>{let q=req.query.search||'';res.json(await Record.find({$or:[{title:{$regex:q,$options:'i'}},{location:{$regex:q,$options:'i'}}]}));});
app.post('/api/jobs',async(req,res)=>res.json(await Record.create(req.body)));
app.post('/api/apply',async(req,res)=>res.json(await Record.create({...req.body,kind:'application'})));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
