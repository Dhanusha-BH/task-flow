import { useEffect, useState } from "react"
import { signOut } from "firebase/auth"
import { auth, db } from "../firebase/firebase"
import {
  ref,
  push,
  onValue,
  remove,
  update,
} from "firebase/database"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const navigate = useNavigate()

  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("Medium")
  const [dueDate, setDueDate] = useState("")

  // FETCH TASKS
  useEffect(() => {
    const tasksRef = ref(db, "tasks")

    const unsubscribe = onValue(tasksRef, (snapshot) => {
      const data = snapshot.val()

      if (!data) {
        setTasks([])
        return
      }

      const loadedTasks = Object.entries(data).map(
        ([id, task]) => ({
          id,
          title: task.title || "",
          description: task.description || "",
          priority: task.priority || "Medium",
          dueDate: task.dueDate || "",
          stage: task.stage || "Todo",
        })
      )

      setTasks(loadedTasks)
    })

    return () => unsubscribe()
  }, [])

  // ADD TASK
  const handleAddTask = async () => {
    if (!title.trim() || !description.trim()) return

    const tasksRef = ref(db, "tasks")

    await push(tasksRef, {
      title,
      description,
      priority,
      dueDate,
      stage: "Todo",
    })

    setTitle("")
    setDescription("")
    setPriority("Medium")
    setDueDate("")
  }

  // DELETE TASK
  const handleDelete = async (id) => {
    await remove(ref(db, `tasks/${id}`))
  }

  // MOVE TASK
  const moveTask = async (id, currentStage) => {
    let newStage = "Todo"

    if (currentStage === "Todo") {
      newStage = "In Progress"
    } else if (currentStage === "In Progress") {
      newStage = "Done"
    }

    await update(ref(db, `tasks/${id}`), {
      stage: newStage,
    })
  }

  // LOGOUT
  const handleLogout = async () => {
    await signOut(auth)
    navigate("/")
  }

  // COUNTERS
  const todoCount = tasks.filter(
    (task) => task.stage === "Todo"
  ).length

  const progressCount = tasks.filter(
    (task) => task.stage === "In Progress"
  ).length

  const doneCount = tasks.filter(
    (task) => task.stage === "Done"
  ).length

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-6">

      {/* HEADER */}
      <div className="flex items-center mb-8">

        <div className="flex-1 text-center">

          <h1 className="text-5xl font-extrabold text-gray-800 tracking-wide">
            TaskFlow
          </h1>

          <p className="text-gray-600 mt-2 text-lg">
            Welcome back, {auth.currentUser?.displayName} 👋
          </p>

        </div>

        <button
          onClick={handleLogout}
          className="ml-auto bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md"
        >
          Logout
        </button>

      </div>

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

        {/* CREATE TASK */}
        <div className="bg-white p-6 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold mb-5 text-gray-800">
            Create Task
          </h2>

          <input
            type="text"
            placeholder="Task Title"
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Task Description"
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High Priority</option>
            <option>Medium Priority</option>
            <option>Low Priority</option>
          </select>

          <input
            type="date"
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button
            onClick={handleAddTask}
            className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition"
          >
            Add Task
          </button>

        </div>

        {/* TASK STATISTICS */}
        <div className="bg-white p-6 rounded-2xl shadow-xl">

          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Task Statistics
          </h2>

          <div className="space-y-5">

            <div className="bg-blue-100 p-5 rounded-xl flex justify-between items-center shadow-sm">
              <h3 className="text-lg font-semibold text-blue-700">
                Todo Tasks
              </h3>

              <span className="text-3xl font-bold text-blue-700">
                {todoCount}
              </span>
            </div>

            <div className="bg-yellow-100 p-5 rounded-xl flex justify-between items-center shadow-sm">
              <h3 className="text-lg font-semibold text-yellow-700">
                In Progress
              </h3>

              <span className="text-3xl font-bold text-yellow-700">
                {progressCount}
              </span>
            </div>

            <div className="bg-green-100 p-5 rounded-xl flex justify-between items-center shadow-sm">
              <h3 className="text-lg font-semibold text-green-700">
                Completed
              </h3>

              <span className="text-3xl font-bold text-green-700">
                {doneCount}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* TASK COLUMNS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {["Todo", "In Progress", "Done"].map((stage) => (
          <div
            key={stage}
            className="bg-white p-5 rounded-2xl shadow-xl"
          >

            <h2 className="text-2xl font-bold text-center mb-5 text-gray-800">
              {stage}
            </h2>

            <div className="space-y-4">

              {tasks.filter(
                (task) => task.stage === stage
              ).length === 0 && (
                <p className="text-center text-gray-500">
                  No tasks available
                </p>
              )}

              {tasks
                .filter((task) => task.stage === stage)
                .map((task) => (
                  <div
                    key={task.id}
                    className="bg-gray-50 border border-gray-200 p-4 rounded-xl hover:shadow-md transition"
                  >

                    <div className="flex justify-between items-center mb-2">

                      <h3 className="text-lg font-bold text-gray-800">
                        {task.title}
                      </h3>

                      <span
                        className={`px-3 py-1 rounded-full text-sm text-white ${
                          task.priority === "High Priority"
                            ? "bg-red-500"
                            : task.priority === "Medium Priority"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                      >
                        {task.priority}
                      </span>

                    </div>

                    <p className="text-gray-700">
                      {task.description}
                    </p>

                    <p className="text-sm text-gray-500 mt-2 mb-4">
                      Due: {task.dueDate || "No Date"}
                    </p>

                    <div className="flex gap-2 flex-wrap">

                      {task.stage !== "Done" && (
                        <button
                          onClick={() =>
                            moveTask(task.id, task.stage)
                          }
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition"
                        >
                          {task.stage === "Todo"
                            ? "Start Progress"
                            : "Mark Done"}
                        </button>
                      )}

                      {task.stage === "Done" && (
                        <span className="bg-green-500 text-white px-3 py-2 rounded-lg">
                          Completed
                        </span>
                      )}

                      <button
                        onClick={() =>
                          handleDelete(task.id)
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                ))}

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Dashboard