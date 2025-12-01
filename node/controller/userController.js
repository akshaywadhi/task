const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const db = require('../db/db')
const {register, login} = require('../validation/userValidation')


const registerUser = (req,res) => {

  const validate = register.validate(req.body)

  if(validate.error){
    return res.status(400).json({
      message : validate.error
    })
  }

  const {name, email, password} = validate.value;

  
  db.query('select * from users where email = ? ', [email], (err, result) => {

    if(err) return res.status(500).json({
      message : 'database error'
    })

    if(result.length > 0){
      return res.status(400).json({
        message : 'email already exist'
      })
    }

  
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        return res.status(500).json({
          message: 'error while hasing password'
        })
      }

      
      db.query(
        'insert into users (name, email, password) values (?,?,?)',
        [name, email, hashedPassword],
        (err, result) => {

          if(err) {
            return res.status(500).json({
              message : 'error when adding regestering user'
            })
          }

          const newUser = {id : result.insertId, name, email}


          return res.status(201).json({
            message : 'user created',
            user : newUser,
        
          })
        }
      )
    })
  })
}



const loginUser = (req, res) => {

    const validate = login.validate(req.body)

  if(validate.error){
    return res.status(400).json({
      message : validate.error
    })
  }

  const {email, password} = validate.value;


  db.query('select * from users where email = ?', [email], (err, result) => {
    if (err) return res.status(500).json({
      message : 'database error',
      err
      
    })

    if(result.length === 0){
      return res.status(400).json({
        message : 'invalid email or password'
      })
    }

    const user = result[0]

    bcrypt.compare(password, user.password, (err, decrypt) => {

      if(!decrypt){
        return res.status(400).json({
          message : 'invalid credentials'
        })
      }

          const token =  jwt.sign({
            id : user.id, 
            email : user.email
          },
          process.env.JWT_SECRET, {
            expiresIn : "7d"
          })

          res.json({
            message : 'user logged in',
            user : { id : user.id, name : user.name, email : user.email},
            token
          })
    })
  })

}

module.exports = { registerUser, loginUser }
