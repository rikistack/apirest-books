import express from 'express';
import cors from 'cors';
import booksRoutes from './routes/books.router.js';

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.json({
        message: "API REST Books running!"
    });
})
app.use("/api/books", booksRoutes);

export default app;

