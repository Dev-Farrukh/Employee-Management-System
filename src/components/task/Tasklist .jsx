import React, { useContext } from "react";
import { Accepted_task } from "./Accepted_task ";
import { New_task } from "./New_task ";
import { FailedTask } from "./FailedTask ";
import { Completed_task } from "./Completed_task ";
import { AuthContext } from "../context/Authprovider";

export const Tasklist = ({ data }) => {
  const [FullData, setFulldata] = useContext(AuthContext);

  const handleCompletion = (taskId) => {
    setFulldata((prevData) => {
      const updatedEmployees = prevData.employees.map((employee) => {
        if (employee.firstName === data.firstName) {
          return {
            ...employee,
            taskCount: {
              ...employee.taskCount,
              completed: Math.max(0, employee.taskCount.completed + 1),
              active: Math.max(0, employee.taskCount.active - 1),
            },
            tasks: employee.tasks.map((task, idx) =>
              idx === taskId
                ? { ...task, active: false, completed: true }
                : task
            ),
          };
        }
        return employee;
      });

      return {
        ...prevData,
        employees: updatedEmployees,
      };
    });
  };

  const handleFailingTask = (taskId) => {
    setFulldata((prevData) => {
      const updatedEmployees = prevData.employees.map((employee) => {
        if (employee.firstName === data.firstName) {
          return {
            ...employee,
            taskCount: {
              ...employee.taskCount,
              failed: Math.max(0, employee.taskCount.failed + 1),
              active: Math.max(0, employee.taskCount.active - 1),
            },
            tasks: employee.tasks.map((task, idx) =>
              idx === taskId
                ? { ...task, active: false, failed: true }
                : task
            ),
          };
        }
        return employee;
      });

      return {
        ...prevData,
        employees: updatedEmployees,
      };
    });
  };

  const handleAcceptance = (taskId) => {
    setFulldata((prevData) => {
      const updatedEmployees = prevData.employees.map((employee) => {
        if (employee.firstName === data.firstName) {
          return {
            ...employee,
            taskCount: {
              ...employee.taskCount,
              active: Math.max(0, employee.taskCount.active + 1),
              newTask: Math.max(0, employee.taskCount.newTask - 1),
            },
            tasks: employee.tasks.map((task, idx) =>
              idx === taskId
                ? { ...task, active: true, newTask: false }
                : task
            ),
          };
        }
        return employee;
      });

      return {
        ...prevData,
        employees: updatedEmployees,
      };
    });
  };

  return (
    <div className="flex gap-5 tasklist overflow-x-auto min-h-[300px] h-auto sm:h-[55%] mt-8 sm:mt-16 py-5 w-full items-center">
      {FullData.employees
        .filter((employee) => employee.firstName === data.firstName)
        .flatMap((employee) =>
          employee.tasks.map((task, idx) => {
            let TaskComponent = null;

            if (task.active) {
              TaskComponent = (
                <Accepted_task
                  data={task}
                  onComplete={() => handleCompletion(idx)}
                  onFail={() => handleFailingTask(idx)}
                />
              );
            } else if (task.newTask) {
              TaskComponent = (
                <New_task
                  data={task}
                  onAccept={() => handleAcceptance(idx)}
                />
              );
            } else if (task.completed) {
              TaskComponent = <Completed_task data={task} />;
            } else if (task.failed) {
              TaskComponent = <FailedTask data={task} />;
            }

            if (!TaskComponent) return null;

            return (
              <div
                key={`${employee.firstName}-task-${idx}`}
                className="shrink-0 w-[300px] sm:w-[350px] h-[300px] w-full"
              >
                {TaskComponent}
              </div>
            );
          })
        )}
    </div>
  );
};