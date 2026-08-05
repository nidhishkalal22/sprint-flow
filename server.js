const app = require("./app")
const connectDB = require("./src/config/db.js")

connectDB()
app.listen(process.env.PORT , (req,res) =>{
    console.log("App is listening ")
})

