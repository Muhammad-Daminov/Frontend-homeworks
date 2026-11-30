import { create } from "axios";
import BookDetailPage from "./BookDetailPage";

export const axiosClient = create({
    baseURL: "http://localhost:8888",
});

export interface RecommendedBook {
    id: number;
    image: string;
    title: string;
    author: string;
}

export interface BookDetail {
    id: number;
    title: string;
    image: string;
    price: number;
    oldPrice: number;
    level: string;
    author: string;
    pagesCount: number;
    publishedYear: number;
    description: string;
    recommended: RecommendedBook[];
}

export default function App() {
    return <BookDetailPage />;
}