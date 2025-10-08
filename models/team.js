const pool  = require('../config/db')



const teamTable = async () => {
    const query =`CREATE TABLE IF NOT EXISTS teams (E
    id SERIAL PRIMMARY KEY 
    name VARCHAR(50) NOT NULL
    ownerId INT
    deletedAt TIMESTAMp DEFAULT NOW()
    )`;
    await pool.query(query)
}

teamTable()
module.exports =pool

