import { useEffect, useState } from "react";
import { axiosClient, type BookDetail } from "./App";
import BookInfoCard from "./BookInfoCard";
import RecommendedBooks from "./RecommendedBooks";

export default function BookDetailPage() {
    const [bookId, setBookId] = useState<number>(1);
    const [book, setBook] = useState<BookDetail | null>(null);

    useEffect(() => {
        async function loadBook() {
            try {
                const res = await axiosClient.get<BookDetail>(`/public/books/${bookId}`);
                setBook(res.data);
            } catch (err) {
                console.error(err);
            }
        }
        void loadBook();
    }, [bookId]);

    if (!book) {
        return (
            <main className="w-full max-w-[1376px] mx-auto px-8 py-6 font-poppins">
                <p className="text-[#9DA1A3] text-[14px]">Yuklanmoqda...</p>
            </main>
        );
    }

    return (
        <main className="w-full max-w-[1376px] mx-auto px-8 py-6 flex flex-col gap-6 font-poppins">
            <div className="flex flex-row items-center gap-2 text-[13px] text-[#9DA1A3]">
                <img src="/home.svg" alt="home" className="w-4 h-4" />
                <p onClick={() => setBookId(1)} className="hover:text-white cursor-pointer">Asosiy</p>
                <p>›</p>
                <p onClick={() => setBookId(1)} className="hover:text-white cursor-pointer">Kutubxona</p>
                <p>›</p>
                <p className="text-white font-medium">{book.title}</p>
            </div>

            <div className="w-full flex flex-col lg:flex-row items-start gap-6">
                <div className="flex-1 min-w-0 flex flex-col gap-6">
                    <BookInfoCard book={book} />

                    <div className="w-full bg-[#14171A] border border-white/10 rounded-2xl p-6 flex flex-col gap-3">
                        <h2 className="text-white text-[20px] font-bold">Kitob haqida</h2>
                        <p className="text-[#9DA1A3] text-[14px] leading-relaxed">{book.description}</p>
                    </div>
                </div>

                <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-5">
                    <div className="w-full rounded-2xl overflow-hidden">
                        <img src="/Banners.png" alt="Banner" className="w-full h-auto block" />
                    </div>

                    <RecommendedBooks
                        books={book.recommended}
                        onSelectBook={(id) => {
                            setBookId(id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                    />
                </div>
            </div>
        </main>
    );
}