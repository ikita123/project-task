const pool  = require('../config/db')


`CREATE TYPE userRole AS ENUM ('admin','member');`

const userTable = async () => {
    const query =`CREATE TABLE IF NOT EXISTS users (E
    id SERIAL PRIMMARY KEY 
    email VARCHAR(50) NOT NULL
    password VARCHAR(100) NOT NULL
    role userRole DEFAULT member
    )`;
    await pool.query(query)
}

userTable()
module.exports =pool

