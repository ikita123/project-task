const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



exports.createUsers = async ({email , password , role}) => {
  const bcryptpassword  = await bcrypt.hash(password,20)
  const {rows} = await pool.query(
    'INSERT INTO users (email, password, role) VALUES ($1, $2, $3) RETURNING *',
    [email, password, role]
  )
  return rows[0]
};



exports.login = async ({email , password}) => {

  const {rows} = await pool.query(
    'SELECT * FROM  users WHERE email =$1',[email]
  )
  const user =rows[0]
   if (!user) {
    throw new Error('user is not there')
   }

   const compairePassword = await bcrypt.compare(password, user.password)
   if (!compairePassword) {
    throw new Error('password is not match')
   }

   const accessToken = jwt.sign({userId:user.id}, process.env.ACCESSTOKEN_KEY, {expiresIn:'15m'})
   const refreshToken = jwt.sign({userId:user.id}, process.env.REFRESHTOKEN_KEY, {expiresIn:'7d'})
  return {accessToken, refreshToken};

   await pool.query('UPDATE users SET refresh_token = $1 WHERE id =$2', [refreshToken, user.id])
  
};



