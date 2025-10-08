
const pool  = require('../config/db')


const contactTable = async () => {
    const query =`CREATE TABLE IF NOT EXISTS lists (E
    id SERIAL PRIMMARY KEY ,
    EMAIL VARCHAR(50) NOT NULL,
    name VARCHAR(50) NOT NULL,
    phone INT ,
    country VARCHAR(50) NOT NULL
    tags JSONB
    )`;
    await pool.query(query)
}

contactTable()
module.exports =pool