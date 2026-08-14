import app from "./app.js";
import { PORT } from "./config/env.js";
import connectToDataBase from "./database/mongodb.js";

app.listen(PORT, async () => {
  await connectToDataBase();
  console.log(`Server is running on http://localhost:${PORT}`);
});
