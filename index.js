require("dotenv").config();
const express = require("express")
const app = express()
const PORT = process.env.PORT || 5000;
const products_routes = require("./routes/products");
const ConnectDB = require("./db/connect");
app.get("/",(req,res) => {
    res.send("Hello world");
});
app.use("/api/products",products_routes);
const start = async () => {
    try{
        await ConnectDB(process.env.MONGODB_URL);
        app.listen(PORT,() => {
            console.log(`${PORT} this is the port`);
        });
    }
    catch(error){
        console.error("MongoDB connection failed:", error.message);
    }
}
start();