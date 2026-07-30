function BookCard({ image, title, author }) {
  return (
    <div className="min-w-[250px] lg:min-w-0 bg-white rounded-2xl shadow p-4 snap-center flex-shrink-0">
      <img
        src={image}
        alt={title}
        className="w-full h-60 object-cover rounded-xl"
      />

      <h3 className="mt-6 font-semibold text-gray-800">{title}</h3>

      <p className="text-sm text-gray-500 mt-1">{author}</p>
    </div>
  );
}

export default BookCard;
