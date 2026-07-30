import BookForm from "./BookForm";
import CurrentRead from "./CurrentRead";
import ReadingTasks from "./ReadingTasks";
import RecentlyAdded from "./RecentlyAdded";

function MainContent() {
  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-gray-900">Book Entry & Tasks</h1>

      <p className="mt-2 text-gray-500 text-lg">
        Organize your reading journey and track your progress.
      </p>

      {/* Top Section */}
      <div className="mt-8 flex flex-col lg:flex-row gap-6">
        {/* Left */}
        <div className="w-full lg:w-3/4">
          <BookForm />
        </div>

        {/* Right */}
        <div className="w-full lg:w-1/4 space-y-6">
          <CurrentRead />
          <ReadingTasks />
        </div>
      </div>

      {/* Bottom */}
      <RecentlyAdded />
    </div>
  );
}

export default MainContent;
