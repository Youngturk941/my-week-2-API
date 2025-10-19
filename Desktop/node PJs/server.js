require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("My Week 2 API!");
});

app.post('/user', (req, res) => {
  const {name, email} = req.body;

  
  if(!name || !email) {
 return res.status(400).json({ error:"missing data"});
  }

  res.json({ 
    message: `Hello, ${name}!`,
  });
});



app.get("/user/:id", (req, res) => {
    const id = req.params.id
    res.json({
        id, 
        message: ('user ${id} Profile')
});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

