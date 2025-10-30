import { app } from "./app";
import dotenv from "dotenv"
import { getPgVersion } from "./db";

dotenv.config()

getPgVersion()
.then(() => {
    app.listen(3001, () => {
    console.log(`server is running on port 3001`)
})
})
.catch((err: any) => {
    console.log("something went wrong while running server", err)
})
