
const pool  = require('../config/db')



const listTable = async () => {
    const query =`CREATE TABLE IF NOT EXISTS lists (E
    id SERIAL PRIMMARY KEY 
    name VARCHAR(50) NOT NULL
    teamId INT
    deletedAt TIMESTAMp DEFAULT NOW()
    )`;
    await pool.query(query)
}

listTable()
module.exports =pool