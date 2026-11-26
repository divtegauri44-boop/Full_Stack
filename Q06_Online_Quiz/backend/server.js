require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Record = require('../database/models/Record');
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/q06_online_quiz')
 .then(()=>console.log('MongoDB connected')).catch(err=>console.log(err.message));

const questions=[{q:'HTML stands for?',o:['Hyper Text Markup Language','High Text Machine Language','Home Tool Markup Language','None'],a:0},{q:'CSS is used for?',o:['Database','Styling','Server','Networking'],a:1},{q:'JS runs in?',o:['Browser','Only DB','Printer','None'],a:0},{q:'HTTP means?',o:['HyperText Transfer Protocol','High Transfer Text Program','None','Both'],a:0},{q:'MongoDB is?',o:['SQL DB','Document DB','OS','Language'],a:1},{q:'Node.js uses?',o:['JavaScript','Java','C','PHP'],a:0},{q:'Express is?',o:['Node framework','Database','Browser','OS'],a:0},{q:'JSON is?',o:['Data format','Language','DB','Protocol'],a:0},{q:'GET request?',o:['Reads data','Deletes','Updates','Creates'],a:0},{q:'POST request?',o:['Creates/sends data','Only reads','Deletes','None'],a:0}];
app.get('/api/quiz', (req,res)=>res.json(questions.map(({a,...q})=>q)));
app.post('/api/submit', async(req,res)=>{let score=0; req.body.answers.forEach((a,i)=>{if(Number(a)===questions[i].a)score++;}); let result=await Record.create({student:req.body.student||'Student',score,total:10,answers:req.body.answers}); res.json({score,total:10,result});});

app.listen(process.env.PORT||5000,()=>console.log('API running on http://localhost:5000'));
