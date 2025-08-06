import React from "react";
import { useSelector } from "react-redux";
import Header from "../layout/Header";
import { fetchAllUsers } from "../store/slices/userSlice";

const Users = () => {
  const { users } = useSelector(state => state.user); 

  const formDate = (timeStamp) => {
    const date = new Date(timeStamp);
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
    const formattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
    return `${formattedDate} ${formattedTime}`;
  };

  const filteredUsers = users?.filter(u => u.role === "user") || [];

  return (
    <main className="relative flex-1 p-6 pt-28">
      <Header />
      <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
        <h2 className="text-xl font-medium md:text-2xl md:font-semibold">Registered Users</h2>
      </header>

      {filteredUsers.length > 0 ? (
        <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">No .of Books Borrowed</th>
                <th className="px-4 py-2">Registered On</th>

              </tr>
            </thead>
          <tbody>
              {filteredUsers.map((u, index) => (
                <tr key={u._id || index} className={(index + 1) % 2 === 0 ? "bg-gray-500":""}>
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{u.name}</td>
                  <td className="px-4 py-2">{u.email}</td>
                  <td className="px-4 py-2 capitalize">{u.role}</td>
                  <td className="px-4 py-2">{u?.borrowedBooks.length}</td>
                  <td className="px-4 py-2 capitalize">{formDate(u.createdAt)}</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-6 text-center text-gray-500">No registered users found.</p>
      )}
    </main>
  );
};

export default Users;
