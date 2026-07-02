import books from "../data/db.js";

const getBooks = (req, res) => {
    res.json(books);
};

export {
    getBooks
}