import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/Authprovider";

export const TaskBox = ({ data }) => {
  const [Data] = useContext(AuthContext);
  const employee = Data?.employees?.find((emp) => emp.firstName === data.firstName);
  const taskCount = employee?.taskCount || data.taskCount;
  
  const [newtask, setNewtask] = useState(taskCount.newTask);
  const [active, setActive] = useState(taskCount.active);
  const [completed, setCompleted] = useState(taskCount.completed);
  const [failed, setFailed] = useState(taskCount.failed);

  useEffect(() => {
    if (taskCount) {
      setNewtask(Math.max(0, taskCount.newTask));
      setActive(Math.max(0, taskCount.active));
      setCompleted(Math.max(0, taskCount.completed));
      setFailed(Math.max(0, taskCount.failed));
    }
  }, [taskCount]);

  return (
    <div className="flex flex-wrap md:flex-nowrap justify-between gap-4 sm:gap-5 mt-6 sm:mt-10 overflow-x-auto tasklist">
      <div className="rounded-xl py-4 sm:py-6 px-6 sm:px-9 w-[47%] md:w-[45%] bg-blue-400 p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-[650]">{newtask}</h2>
        <h3 className="text-lg sm:text-xl font-[550]">New Task</h3>
      </div>
      <div className="rounded-xl py-4 sm:py-6 px-6 sm:px-9 w-[47%] md:w-[45%] bg-orange-400 p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-[650]">{active}</h2>
        <h3 className="text-lg sm:text-xl font-[550]">Accepted Task</h3>
      </div>
      <div className="rounded-xl py-4 sm:py-6 px-6 sm:px-9 w-[47%] md:w-[45%] bg-green-400 p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-[650]">{completed}</h2>
        <h3 className="text-lg sm:text-xl font-[550]">Completed Task</h3>
      </div>
      <div className="rounded-xl py-4 sm:py-6 px-6 sm:px-9 w-[47%] md:w-[45%] bg-red-400 p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-[650]">{failed}</h2>
        <h3 className="text-lg sm:text-xl font-[550]">Failed Task</h3>
      </div>
    </div>
  );
};