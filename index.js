// Package imports
const express = require('express')

const app = express()

app.get('/', (req, res) => {
    res.send('Hello, this is my CJ_SYSTEM_INTEGRATION server!') 
})

app.listen(1234, () => {
    console.log('Server is running on http://localhost:1234')
})