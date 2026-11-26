require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q12_food_ordering')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

const menu=[{name:'Pizza',price:180},{name:'Burger',price:100},{name:'Sandwich',price:80},{name:'Pasta',price:150}];
app.get('/api/menu',(req,res)=>res.json(menu));
app.post('/api/orders',async(req,res)=>{let total=menu.find(x=>x.name===req.body.item)?.price*Number(req.body.quantity||1)||0;res.json(await Record.create({...req.body,total}));});
app.get('/api/history',async(req,res)=>res.json(await Record.find()));

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
