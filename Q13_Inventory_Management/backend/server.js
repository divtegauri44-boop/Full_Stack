require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q13_inventory_management')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/products',async(req,res)=>res.json(await Record.find()));
app.post('/api/products',async(req,res)=>res.json(await Record.create(req.body)));
app.put('/api/products/:id',async(req,res)=>res.json(await Record.findByIdAndUpdate(req.params.id,req.body,{new:true})));
app.delete('/api/products/:id',async(req,res)=>res.json(await Record.findByIdAndDelete(req.params.id)));
app.get('/api/value',async(req,res)=>{let rows=await Record.find();res.json({totalValue:rows.reduce((s,p)=>s+Number(p.quantity)*Number(p.price),0)});});

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
