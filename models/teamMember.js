const pool  = require('../config/db')


`CREATE TYPE teamMemberRole: AS ENUM ('owner','member')`

const teamMemberTable = async () => {
    const query =`CREATE TABLE IF NOT EXISTS teammember (E
    id SERIAL PRIMMARY KEY 
    teamId INT 
    userId, INT
    role userRole DEFAULT member
    )`;
    await pool.query(query)
}

teamMemberTable()
module.exports =pool
