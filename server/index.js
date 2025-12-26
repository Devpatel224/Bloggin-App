const express = require("express");
const  DatabaseConnect = require("./config/db");
const app = express();
require('dotenv').config();
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.route");
const categoryRouter = require("./routes/category.route");
const blogRouter = require("./routes/blog.route");
const cors = require('cors');



var corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true, 
  optionsSuccessStatus: 200
}


app.use(cors(corsOptions));

app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

DatabaseConnect();


app.use('/admin',authRouter);
app.use('/admin',categoryRouter);
app.use('/admin',blogRouter);


port = process.env.PORT 

app.listen(port)




