import React, { useEffect, useState } from "react";

export const Header = (props) => {
  const [username, setUsername] = useState();

  useEffect(() => {
    if (props.data) {
      setUsername(props.data.firstName);
    } else {
      setUsername("Admin");
    }
  }, [props.data]);

  const LogOut = () => {
    localStorage.removeItem("Current_User");
    props.changeUser("");
  };

  return (
    <div className="flex justify-between items-end gap-4">
      <div className="text-xl sm:text-2xl text-white">
        Hello , <br />
        <span className="text-2xl sm:text-4xl font-semibold">
          {username} 👋🏻
        </span>
      </div>
      <button
        type="button"
        className="bg-red-600 hover:bg-red-700 px-3 py-1.5 sm:px-5 sm:py-2 rounded-md text-white text-base sm:text-lg font-semibold shrink-0"
        onClick={LogOut}
      >
        Log Out
      </button>
    </div>
  );
};