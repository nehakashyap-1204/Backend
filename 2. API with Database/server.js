import app from "./src/app.js";
import connetDB from "./src/db/db.js";
import dotenv from "dotenv";
dotenv.config();

connetDB();
app.listen(3000, () => {
  console.log("server is runnig on port 3000");
});
