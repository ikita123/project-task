const pool  = require('../config/db')


`CREATE TYPE listmemberRole AS ENUM ('editor','viewer');`

const listmemberTable = async () => {
    const query =`CREATE TABLE IF NOT EXISTS listmember (E
    id SERIAL PRIMMARY KEY 
    listId INT   
    userId INT 
    role userRole DEFAULT viewer
    )`;
    await pool.query(query)
}

listmemberTable()
module.exports =pool
