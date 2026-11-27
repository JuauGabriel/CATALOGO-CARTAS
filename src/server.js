
import express from "express";

import cardRoutes from "./routes/card.routes.js";
import rarityRoutes from "./routes/rarity.routes.js";
import expansionRoutes from "./routes/expansion.routes.js";
import collectionRoutes from "./routes/collection.routes.js";
import priceRoutes from "./routes/price.routes.js";
import errorHandler from "./middleware/errorHandler.js";
import collectionItemRoutes from "./routes/collectionItem.routes.js";

const app = express();

app.use(express.json());

app.use("/cards", cardRoutes);
app.use("/rarities", rarityRoutes);
app.use("/expansions", expansionRoutes);
app.use("/collection", collectionRoutes);
app.use("/prices", priceRoutes);
app.use("/collection-items", collectionItemRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

app.use(errorHandler);