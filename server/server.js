const express = require('express') // we require this package for the ease setup of the server

const app = express() // we initialize this express server by calling this function

const PORT = 7500 // as we have seen a server is just a listener so we need an address in the computer network to focus listening

const DATA = ['Kunal']

//Middleware
app.use(express.json())

// HTTP Verbs && routes(or paths or endpoints like .../dashboard/auth for further...)

// We need to configure the server

app.get('/', (req, res) => { // this is for '/' meaning home

  // this is endponint no. 1
  console.log("You successfully reached home endpoint!", req.method)
  res.send('<h1>Home</h1>')

})

app.get('/dashboard', (req, res) => {

  console.log("You have reached /dashboard endpoint!")
  res.send('<h1>Dashboard</h1>')
})

app.get('/api/data', (req, res) => {
  res.send(`<body>
  <h1>Data</h1>
    <p>${JSON.stringify(DATA)}<p>
    </body>`)
})

app.post('/api/data', (req, res) => {
  const newEntry = req.body

  res.sendStatus(201)
  console.log(`the newEntry: ${newEntry}`)
  DATA.push(newEntry.name)
})

// Delete an element in an array
app.delete('/api/data', (req, res) => {
  const newDel = req.body
  res.sendStatus(301)
  DATA.pop([`${newDel.name}`])
})

app.listen(PORT, () => console.log(`Server has Started at: ${PORT}`)) //this is for final check , it typically goes in the end of the application
