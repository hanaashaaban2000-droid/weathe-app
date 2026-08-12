const dotenv= require("dotenv")
const  request = require ("request")
const express =require ("express")
const path= require("path")
const hbs = require ("hbs")

const app = express()
const port = process.env.PORT || 3000


const viewsDirectory = path.join(__dirname, "./temp1/views")
console.log(viewsDirectory)
app.set("views", viewsDirectory)
app.set("view engine", "hbs")

const publicDirectory = path.join(__dirname,"../public")
app.use (express.static(publicDirectory))




// ////////////////////////////////////////////////////
// علشان اشغل الهيدر

const partialsPath = path.join(__dirname, "./temp1/partials")
hbs.registerPartials(partialsPath)


app.get("/", (req, res) => {
    res.render("index", {
        title: "Home",
        desc: "this is home page"
    })
})
const geocode= require("./tools/geocode")
const forecast= require ("./tools/forecast")

app.get("/weather",(req,res)=>{
    if(!req.query.address){
        return res.send({
            error: "you must provide an address"
        })
    }
    geocode(req.query.address,(error,data)=>{
        if(error){
          return  res.send({error})
        }
        forecast(data.latitude, data.longtitude, (error,forecastData)=>{
            if(error){
                return res.send({error})
            }
           return res.send({
                forecast: forecastData.weather,
                location: req.query.address,
                condition: forecastData.condition
            })
        })
    })
})
const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})

server.on("error", (error) => {
    console.log("SERVER ERROR:", error)
})

server.on("close", () => {
    console.log("SERVER CLOSED")
})

process.on("exit", (code) => {
    console.log("PROCESS EXIT:", code)
})