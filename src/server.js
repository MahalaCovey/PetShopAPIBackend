import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { petShopDatabase } from "./models/index.js";


const app = createApp();


app.listen(env.PORT, async () => {
    await petShopDatabase();
    console.log(`Server runnning (${env.NODE_ENV}) at https:://localhost:${env.PORT}`);
})