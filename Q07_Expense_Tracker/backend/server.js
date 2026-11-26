require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q07_expense_tracker')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/entries', async(req,res)=>res.json(await Record.find(req.query.category?{category:req.query.category}:{})));
app.post('/api/entries', async(req,res)=>res.json(await Record.create(req.body)));
app.put('/api/entries/:id', async(req,res)=>res.json(await Record.findByIdAndUpdate(req.params.id,req.body,{new:true})));
app.delete('/api/entries/:id', async(req,res)=>res.json(await Record.findByIdAndDelete(req.params.id)));
app.get('/api/summary', async(req,res)=>{let rows=await Record.find();let income=rows.filter(x=>x.kind==='Income').reduce((s,x)=>s+Number(x.amount),0);let expense=rows.filter(x=>x.kind==='Expense').reduce((s,x)=>s+Number(x.amount),0);res.json({income,expense,balance:income-expense});});

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
