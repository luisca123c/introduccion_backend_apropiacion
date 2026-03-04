import express from 'express'
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.json({ bienvenida : 'Bienvenido al sistema'})
})

app.get('/aprendices', (req, res) => {
    res.json({
        mensaje : 'En este apartado se gestionan los aprendices'
    })
})
app.get('/programas', (req, res) => {
    res.json({
        mensaje : 'En este apartado se gestionan los programas'
    })
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
