const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))

app.set('views', './views')
app.set('view engine', 'pug')

app.get('/', (req, res) => {
  res.render('index', { title: 'Hey', message: 'Hello there!' })
})

app.get('/products', (req, res) => {
  res.send(`<h1>Danh sach san pham</h1>`)
})

app.get('/blogs', (req, res) => {
  res.send(`<h1>Danh sach bai viet</h1>`)
})

app.get('/contacts', (req, res) => {
  res.render('contact')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
