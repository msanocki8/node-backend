import express, { response } from "express";
import { ServerLogger } from "./middleware/middleware";
import router from "./routes/test.routes";
import movieRoute from "./routes/movies.routes";
const app = express();
app.use(express.json());

app.use(ServerLogger);

app.use();

app.get("/", (req, res) => {
  res.send("Hello world");
});


app.use("/", testRouter)
app.use("/", movieRoute)

app.listen(3000, () => {
  console.log("Server run on http://localhost:3000");
});
