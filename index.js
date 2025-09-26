const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login',(req,res)=>{
    res.send('this is login page')
})
app.get('/home',(req,res)=>{
    res.send('this homepage')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
