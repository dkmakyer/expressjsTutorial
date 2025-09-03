import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import postsRouter from "./routes/posts.js";
import logger from "./middleware/logger.js"
import errorHandler from "./middleware/error.js";
import notFound from "./notFound.js";

const port = process.env.PORT || 8000;

const app = express();

//get directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));


//Body parser middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(logger);//logging middleware

app.use("/api/posts", postsRouter);

app.use(notFound);
app.use(errorHandler);//errorHandling middleware

//setup static folder



//serve files through routes
// app.get("/", (req, res) => {
//     res.sendFile(path.join(__dirname, "public", "index.html"));
// });

// app.get("/about", (req, res) => {
//     res.sendFile(path.join(__dirname, "public", "about.html"));

// });

app.listen(port, () => console.log(`server is running on port ${port}`));
