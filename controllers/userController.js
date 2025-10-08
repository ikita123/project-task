const userService = require('../services/userService')


exports.register = async (req, res) => {
 try {
 const user  =  await userService.register(req.body)
 res.status(200).json(user)
 } catch (error) {
 res.status(400).json({error:error.message})
 }
}