import React, { useState } from 'react';
import { useDispatch } from "react-redux";
import { recordBorrowedBook } from "../store/slices/borrowSlice";
import { toggleRecordBookPopup } from "../store/slices/popUpSlice";

const RecordBookPopup = ({ bookId }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const handleRecordBook = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter an email.");
      return;
    }

    dispatch(recordBorrowedBook(email, bookId));
    dispatch(toggleRecordBookPopup()); // Close popup after recording
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center text-white z-50">
      <div className="w-full bg-white rounded-lg shadow-lg lg:w-1/3">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4 text-black">Record Book</h3>
          <form onSubmit={handleRecordBook}>
            <div className="mb-4">
              <label className="block text-gray-900 font-medium">User Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Borrower Email"
                className="w-full px-4 py-2 border border-black rounded-md text-black"
                required
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-500"
                onClick={() => dispatch(toggleRecordBookPopup())}
              >
                Close
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
              >
                Record
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecordBookPopup;
