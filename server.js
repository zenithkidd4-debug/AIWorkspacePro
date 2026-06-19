const express=require('express');const path=require('path');
const app=express();app.use(express.json());app.use(express.static(path.join(__dirname,'public')));
app.use('/api/notes',require('./routes/notes'));
app.use('/api/tasks',require('./routes/tasks'));
app.listen(3000,()=>console.log('AI Workspace Pro running at http://localhost:3000'));