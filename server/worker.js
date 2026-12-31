// Worker: alag program jo server se kaam leta hai (distributed computing)
import express from 'express'
import { check } from './score.js'

const PORT = process.env.PORT || 4001
const app = express()
app.use(express.json())

app.post('/check', async (req, res) => {
  const { criterion, question, answer } = req.body
  console.log(`Worker ${PORT}: ${criterion} check kar raha hai`)
  res.json(await check(criterion, question, answer))
})

app.listen(PORT, () => console.log(`Worker chal raha hai: ${PORT}`))
