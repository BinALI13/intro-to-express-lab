const express = require('express')
const app = express()
app.listen(3000,()=>{

    console.log('Application Running')
})


app.use(express.static('public')); 

app.get('/test',(request,response)=>{

    response.send(' <p> Success ! </p>')
})

/* app.get('/', (request,response) => {
    response.send('<h1> Welcome to my application Mohammed ali </h1> ')
})

app.get('/about',(request,response)=>{
    response.send('<p> hello, My name is Mohammed ali and im curruntly studying software Engineer in GA </p>')
}) */


app.get('/', (request,response) => {
    response.sendFile(__dirname + '/views/index.html')
})

app.get('/about',(request,response)=>{
    response.sendFile(__dirname + '/views/about.html')
})