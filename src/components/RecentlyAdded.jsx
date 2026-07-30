import BookCard from "./BookCard";

import arrow from "../assets/images/arr.svg";

import quickAdd from "../assets/images/pplus.svg";

import book1 from "../assets/images/book1.svg";
import book2 from "../assets/images/book2.svg";
import book3 from "../assets/images/book3.svg";
import book4 from "../assets/images/book4.svg";

function RecentlyAdded() {
  const books = [
    {
      id: 1,
      image: book1,
      title: "The Hidden Life of Trees",
      author: "Peter Wohlleben",
    },
    {
      id: 2,
      image: book2,
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
    },
    {
      id: 3,
      image: book3,
      title: "Atomic Habits",
      author: "James Clear",
    },
    {
      id: 4,
      image: book4,
      title: "Dune",
      author: "Frank Herbert",
    },
  ];

  return (
    <div className="mt-10">
      {/* Heading */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Recently Added</h2>

        <button className="flex items-center gap-2 text-orange-500 font-medium hover:text-orange-600 transition">
          <span>View All</span>

          <img src={arrow} alt="View All" className="w-4 h-4" />
        </button>
      </div>

      {/* Cards */}
      <div className="flex lg:grid lg:grid-cols-5 gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 scrollbar-hide">
        {books.map((book) => (
          <BookCard
            key={book.id}
            image={book.image}
            title={book.title}
            author={book.author}
          />
        ))}

        {/* Quick Add Card */}

        <div className="min-w-[250px] lg:min-w-0 h-[392px] flex-shrink-0 snap-center border-2 border-dotted border-gray-300 rounded-2xl shadow p-4 flex flex-col items-center justify-center hover:border-orange-500 hover:bg-orange-50 transition cursor-pointer">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <img src={quickAdd} alt="Quick Add" className="w-7 h-7" />
          </div>

          <p className="font-medium text-gray-600 text-center">Quick Add</p>
        </div>
      </div>
    </div>
  );
}

export default RecentlyAdded;
