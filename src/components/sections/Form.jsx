import React, { useContext, useState } from "react";
import { AuthContext } from "../context/Authprovider";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Form = () => {
  const [Data, setData] = useContext(AuthContext);
  const [taskTitle, setTaskTitle] = useState(""),
    [description, setDescription] = useState(""),
    [date, setDate] = useState(""),
    [Name, setName] = useState(""),
    [category, setCategory] = useState("");

  const FormHandler = (e) => {
    e.preventDefault();
    if (!taskTitle || !description || !date || !Name || !category)
      return toast.error(" Please fill all fields!");
    const tasks = {
      taskTitle,
      description,
      date,
      Name,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };
    let employeeExists = false;
    const updatedEmployees = Data.employees.map((emp) => {
      if (Name === emp.firstName) {
        employeeExists = true;
        return {
          ...emp,
          tasks: [...emp.tasks, tasks],
          taskCount: { ...emp.taskCount, newTask: emp.taskCount.newTask + 1 },
        };
      }
      return emp;
    });
    if (employeeExists) {
      setData({ ...Data, employees: updatedEmployees });
      toast.success(` Task assigned to ${Name} successfully!`);
    } else {
      toast.error(" Employee not found!");
      return;
    }
    setTaskTitle("");
    setDescription("");
    setDate("");
    setName("");
    setCategory("");
  };

  return (
    <div className="p-4 sm:p-5 mt-7 rounded bg-[#1C1C1C] h-auto">
      <form
        className="flex flex-col md:flex-row justify-between items-start w-full font-[550] gap-4 md:gap-0"
        onSubmit={FormHandler}
      >
        <div className="w-full md:w-1/2">
          <h1 className="text-sm text-gray-300 mb-1 mt-1">Task Title</h1>
          <input
            onChange={(e) => setTaskTitle(e.target.value)}
            value={taskTitle}
            type="text"
            placeholder="Make a UI design"
            className="border border-gray-600 w-full md:w-4/5 px-2 py-2 text-sm rounded bg-transparent outline-none"
          />
          <h1 className="text-sm text-gray-300 mt-2 md:mt-1 mb-1">Date</h1>
          <input
            onChange={(e) => setDate(e.target.value)}
            value={date}
            type="date"
            className="border border-gray-600 w-full md:w-4/5 px-2 py-2 text-sm rounded bg-transparent outline-none text-gray-300"
          />
          <h1 className="text-sm text-gray-300 mt-2 md:mt-1 mb-1">Assign To</h1>
          <input
            onChange={(e) => setName(e.target.value)}
            value={Name}
            type="text"
            placeholder="Employee name"
            className="border border-gray-600 w-full md:w-4/5 px-2 py-2 text-sm rounded bg-transparent outline-none"
          />
          <h1 className="text-sm text-gray-300 mt-2 md:mt-1 mb-1">Category</h1>
          <input
            onChange={(e) => setCategory(e.target.value)}
            value={category}
            type="text"
            placeholder="Design , Development , etc ..."
            className="border border-gray-600 w-full md:w-4/5 px-2 py-2 text-sm rounded bg-transparent outline-none"
          />
        </div>
        <div className="w-full md:w-2/5 flex flex-col justify-between">
          <div>
            <h1 className="text-sm text-gray-300 mt-1 mb-1">Task Description</h1>
            <textarea
              onChange={(e) => setDescription(e.target.value)}
              value={description}
              rows="10"
              cols="30"
              placeholder="Enter task description..."
              className="border border-gray-600 w-full h-36 md:h-44 px-2 py-2 text-sm rounded bg-transparent outline-none resize-none"
            />
          </div>
          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 py-3 px-5 rounded text-sm mt-4 w-full text-white font-medium"
          >
            Create Task
          </button>
        </div>
      </form>
      <ToastContainer theme="dark" />
    </div>
  );
};