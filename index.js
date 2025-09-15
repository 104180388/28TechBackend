const express = require('express')
const router = require('./router/client/index.route')
const mongoose = require('mongoose');
const app = express()
const port = 3000

// mongoose.connect('mongodb://127.0.0.1:27017/products-test');

// const Product = mongoose.model('Product', { 
//   title: String,
//   description: String,
//   category: String,
//   price: Number
// });

app.use(express.static('public'))
app.set('views', './views')
app.set('view engine', 'pug')

router(app);

// app.get('/', (req, res) => {
//   res.render('client/pages/home/index')
// })

// app.get('/products',async (req, res) => {
//   res.render('client/pages/products/index')
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
