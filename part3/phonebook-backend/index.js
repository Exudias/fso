const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(express.json())
app.use(express.static("dist"))
app.use(morgan(function (tokens, req, res) {
  return [
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    tokens.res(req, res, 'content-length'), '-',
    tokens['response-time'](req, res), 'ms',
    JSON.stringify(req.body)
  ].join(' ')
}))

let persons = [
  { 
    "id": "1",
    "name": "Arto Hellas", 
    "number": "040-123456"
  },
  { 
    "id": "2",
    "name": "Ada Lovelace", 
    "number": "39-44-5323523"
  },
  { 
    "id": "3",
    "name": "Dan Abramov", 
    "number": "12-43-234345"
  },
  { 
    "id": "4",
    "name": "Mary Poppendieck", 
    "number": "39-23-6423122"
  }
]

const generateId = () => {
  return Math.floor(Math.random() * 1000000000).toString()
}

app.get("/info", (req, res) => {
  res.send(`
    <p>Phonebook has info for ${persons.length} people</p>
    <p>${new Date().toString()}</p>
  `)
});

app.get("/api/persons", (req, res) => {
  res.json(persons)
});

app.get("/api/persons/:id", (req, res) => {
  const id = req.params.id

  const matchedPerson = persons.find(p => p.id === id)

  if (matchedPerson) {
    res.json(matchedPerson)
  } else {
    res.status(404).end()
  }
});

app.post("/api/persons", (req, res) => {
  let newPerson = req.body

  if (newPerson.name === undefined || newPerson.number === undefined) {
    return res.status(400).json({ error: 'name and number must be present' })
  }

  if (persons.find(p => p.name === newPerson.name)) {
    return res.status(400).json({ error: 'name must be unique' })
  }

  newPerson = {...newPerson, id: generateId()}

  persons = persons.concat(newPerson)

  res.json(newPerson)
})

app.delete("/api/persons/:id", (req, res) => {
  const id = req.params.id

  persons = persons.filter(p => p.id !== id)

  res.status(204).end()
});

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})