require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q02_online_bookstore')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

app.get('/api/books', async(req,res)=>res.json(await Record.find(req.query.category?{category:req.query.category}:{})));
app.post('/api/cart', async(req,res)=>res.json(await Record.create({...req.body,kind:'order'})));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
