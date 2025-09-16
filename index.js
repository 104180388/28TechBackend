const express = require('express')
require("dotenv").config();

const database = require("./config/database")
const systemConfig = require('./config/system')

const route = require('./router/client/index.route')
const routeAdmin = require('./router/admin/index.route')

database.connect();

const app = express()
const port = process.env.PORT

app.use(express.static('public'))
app.set('views', './views')
app.set('view engine', 'pug')

app.locals.prefixAdmin = systemConfig.prefixAdmin

routeAdmin(app)
route(app);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
