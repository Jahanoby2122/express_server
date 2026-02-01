import express, { Request, Response } from 'express'
import {Pool} from 'pg'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config()

const app = express({path: path.join(process.cwd(), ".env")})
const port = 5000
// parser
app.use(express.json())
app.use(express.urlencoded())


// database connection
const  pool = new Pool({
  connectionString:`${process.env.CONNECTION_STRING}`
})

const initDb = async () => {
  // Users table
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL UNIQUE,
      age INT NOT NULL,
      phone VARCHAR(20) NOT NULL UNIQUE,
      address TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

  // Todos table
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      due_date DATE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);

  console.log("Tables created successfully!");
};



initDb()


app.get('/', (req:Request, res: Response) => {
  res.send('Hello next level developer!')
})

app.post('/users', (req:Request, res: Response)=>{
  res.status(201).send({
    message: "api working",
    status: "success"
  })
  console.log(req.body)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
