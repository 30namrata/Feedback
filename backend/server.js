const express = require("express");
const cors = require("cors");

const app = express();

//Middleware
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());

//Test Api

app.get("/", (req, res) => {
    res.send("Backend run succesfully");
})

//Post APi
app.post("/api/contact", (req, res) => {
    console.log(req.body);
    console.log("API hi")
    const { name, message } = req.body;

    console.log("APIbhbj hi")

    res.json(
        {
            success: true,
            message: " Date fetched successfully",
            data: {
                name,
                message
            }
        }
    )

})


app.listen(8000, () => {
    console.log("Server is running on port 3000");
})