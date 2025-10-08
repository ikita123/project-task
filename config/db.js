const {Poll} = require('pg')
require('dotenv').config();

const pool = new Poll({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    db:process.env.DB_NAME,
    post:process.env.DB_PORT

})

pool.connect().then(() =>(
    console.log("db is connected")
)).catch((error) =>{
    console.error("error it getting while connecting db")
})

module.exports = pool;