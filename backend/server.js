import express from "express";
import cors from "cors";

const app = express();
const PORT = 8888;

app.use(cors());
app.use(express.json());

const books = [
    {
        id: 1,
        title: "Shaxmatdagi qobiliyatliringizga qayta baxo bering",
        image: "/book2.png",
        price: 55000,
        oldPrice: 160000,
        level: "Boshlang‘ich",
        author: "Jeremy Silman",
        pagesCount: 231,
        publishedYear: 2002,
        description:
            "Shaxmatni qanday qayta baholash kerak, uzoq vaqtdan beri zamonaviy klassika hisoblangan. Ushbu 4-nashr Silmanning nomutanosiblik haqidagi innovatsion kontseptsiyasini butunlay yangi darajaga olib chiqadi.",
        recommended: [
            {id: 2, image: "/book1.svg", title: "Bobbi Fisher shaxmatni o‘ynashni o‘rgataning", author: "J.Silman"},
            {id: 3, image: "/book.png", title: "Mening tizimim", author: "J.Silman"},
            {id: 4, image: "/book3.png", title: "Zurixdagi shaxmat musobaqasi", author: "J.Silman"},
            {id: 5, image: "/book4.png", title: "Mening esdaqolarlik o‘yinlarim", author: "J.Silman"},
        ],
    },
    {
        id: 2,
        title: "Bobbi Fisher shaxmatni o‘ynashni o‘rgataning",
        image: "/book1.svg",
        price: 48000,
        oldPrice: 120000,
        level: "Boshlang‘ich",
        author: "J.Silman",
        pagesCount: 198,
        publishedYear: 2005,
        description: "Bobbi Fisher uslubida shaxmat asoslari va taktik kombinatsiyalar.",
        recommended: [],
    },
    {
        id: 3,
        title: "Mening tizimim",
        image: "/book.png",
        price: 62000,
        oldPrice: 150000,
        level: "O‘rta",
        author: "J.Silman",
        pagesCount: 280,
        publishedYear: 2001,
        description: "Pozitsion o‘yin va markazni nazorat qilish bo‘yicha klassik qo‘llanma.",
        recommended: [],
    },
    {
        id: 4,
        title: "Zurixdagi shaxmat musobaqasi",
        image: "/book3.png",
        price: 59000,
        oldPrice: 140000,
        level: "Yuqori",
        author: "J.Silman",
        pagesCount: 312,
        publishedYear: 2004,
        description: "Mashhur turnir partiyalari va chuqur tahlillar to‘plami.",
        recommended: [],
    },
    {
        id: 5,
        title: "Mening esdaqolarlik o‘yinlarim",
        image: "/book4.png",
        price: 52000,
        oldPrice: 130000,
        level: "O‘rta",
        author: "J.Silman",
        pagesCount: 244,
        publishedYear: 2003,
        description: "Eng muhim o‘yinlar tahlili va strategik xulosalar.",
        recommended: [],
    },
];

app.get("/public/books", (_req, res) => {
    res.json({
        totalCount: books.length,
        totalPages: 1,
        previousPage: null,
        currentPage: 1,
        nextPage: null,
        data: books,
    });
});

app.get("/public/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((item) => item.id === id);
    if (!book) return res.status(404).json({message: "Kitob topilmadi"});
    res.json(book);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));