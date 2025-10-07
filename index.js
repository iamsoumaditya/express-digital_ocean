import "dotenv/config"
import express from "express"

const app = express()
const port = process.env.PORT||3000

app.use(express.json())

let teaData = []
let nextID = 1


app.post("/teas", (req,res) => {
    const { name, price } = req.body
    const newTea = { id: nextID++, name, price }
    teaData.push(newTea)
    res.status(201).send(newTea)
})

app.get("/teas", (req,res) => {
    res.status(200).send(teaData)
})


app.get("/teas/:id", (req, res) => {
    const tea = teaData.find(t=>t.id===parseInt(req.params.id))

    if (!tea) {
        return res.status(404).send("Tea Not found")
    }
    return res.status(200).send(tea);
})

app.put("/teas/:id", (req, res) => {
    const teaId = req.params.id
    const tea = teaData.find(t => t.id === parseInt(teaId))

    if (!tea) {
        return res.status(404).send("Tea not found")
    }
    const { name, price } = req.body;
    tea.name = name
    tea.price = price
    res.status(200).send(tea)
})

app.delete("/teas/:id", (req,res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id))
    if (index === -1) {
        return res.status(404).send("Tea not found")
    }
    teaData.splice(index, 1)
    return res.status(204).send("Deleted")
})


// app.get("/", (req, res) => {
//     res.send("Hello from Soumaditya")
// })

// app.get("/ice-tea", (req, res) => {
//   res.send("What ice tea would you prefer?");
// });

// app.get("/twitter", (req, res) => {
//   res.send("@iamsoumaditya");
// });

app.listen(port, () => {
    console.log(`Server is running at port: ${port}...`);
})