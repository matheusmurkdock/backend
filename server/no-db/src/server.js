import express from 'express'
import path, {dirname} from 'path'
import { fileURLToPath } from 'url'

const app = express()
const PORT = process.env.PORT || 4444


const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

//Middleware to make the index.html file accessable to the get request to fullfill and send the response
app.use(express.json()) // to handle json
app.use(express.static(path.join(__dirname, '../public')))

app.get('/', (req, res) => {
  console.log("connected to the web\n")
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})
app.listen(PORT, () => console.log(`server is listening: ${PORT}`))
