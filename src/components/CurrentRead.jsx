import bookCover from "../assets/images/bookCover.svg";

function CurrentRead() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-lg font-semibold text-gray-800">Current Read</p>

        <button className="px-3 py-1 text-xs font-medium rounded-full bg-red-100 text-red-600">
          In Progress
        </button>
      </div>

      {/* Book */}
      <div className="flex gap-4">
        <img
          src={bookCover}
          alt="Book Cover"
          className="w-20 h-28 rounded-lg object-cover"
        />

        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-xl">
            Braiding
            <br />
            Sweetgrass
          </h3>

          <p className="text-sm text-gray-500 mt-1">Robin Wall Kimmerer</p>

          {/* Progress */}
          <div className="mt-4">
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-[45%] bg-orange-500 rounded-full"></div>
            </div>

            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <span>175 pages</span>
              <span>45%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentRead;
