const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());

let serverUsers = [];

app.post('/register', (req,res)=>{
  const user = req.body;
  if(!user || !user.email) return res.status(400).json({ error:'Invalid' });
  serverUsers.push(user);
  res.json({ status:'ok', received:user });
});
app.get('/users',(req,res)=> res.json(serverUsers));

app.listen(3000, ()=> console.log('Server: http://localhost:3000'));
