const express = require('express')
const bodyParser = require('body-parser')
const course = require('./course')
const app = express()
const port = 3000;

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
/* นำเข้า course.js */
app.use('/course', course)
/* กำหนดให้ user เข้าถึง Folder */
app.use('/public', express.static('public'))

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})