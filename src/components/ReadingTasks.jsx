import { useState } from "react";
import taskIcon from "../assets/images/2tick.svg";
import plusIcon from "../assets/images/plus.svg";
import deleteIcon from "../assets/images/delete.svg"; // Change this if your delete icon has a different name

function ReadingTasks() {
  const [taskInput, setTaskInput] = useState("");

  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Read Chapter 4: Maple Sugar Moon",
      completed: false,
    },
    {
      id: 2,
      text: "Write summary notes for Part 1",
      completed: false,
    },
    {
      id: 3,
      text: "Buy highlighter pens",
      completed: false,
    },
  ]);

  const addTask = () => {
    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now(),
      text: taskInput.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col h-[290px]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <img src={taskIcon} alt="Tasks" className="w-5 h-5" />
        <h3 className="text-xl text-gray-800">Reading Tasks</h3>
      </div>

      {/* Add Task */}
      <div className="relative mb-5">
        <input
          type="text"
          placeholder="Add a new task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTask();
            }
          }}
          className="w-full px-4 py-3 pr-12 bg-gray-100 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          onClick={addTask}
          className="absolute right-3 top-1/2 -translate-y-1/2 hover:scale-110 transition"
        >
          <img src={plusIcon} alt="Add Task" className="w-5 h-5" />
        </button>
      </div>

      {/* Task List */}
      <ul className="space-y-4 overflow-y-auto flex-1 pr-2">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-5 h-5 shrink-0 accent-orange-500 cursor-pointer"
              />

              <span
                className={`break-words ${
                  task.completed
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {task.text}
              </span>
            </div>

            <button
              onClick={() => deleteTask(task.id)}
              className="ml-3 flex-shrink-0 hover:scale-110 transition"
            >
              <img src={deleteIcon} alt="Delete" className="w-5 h-5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReadingTasks;
