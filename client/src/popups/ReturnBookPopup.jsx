import React from 'react';
import { useDispatch } from 'react-redux';
import { returnBook } from '../store/slices/borrowSlice';
import { toggleReturnBookPopup } from '../store/slices/popUpSlice';

export default function ReturnBookPopup({bookId, email}) {
  const dispatch = useDispatch();
  const handeleReturnBook = (e) =>{
    e.preventDefault();
    dispatch(returnBook(email,bookId));
    dispatch(toggleReturnBookPopup())
  }
  return (

 <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center text-white z-50">
  <div className="w-full bg-white rounded-lg shadow-lg lg:w-1/3">
    <div className="p-6">
      <h3 className="text-xl font-bold mb-4 text-black">Return Book</h3>
      <form onSubmit={handeleReturnBook}>
        <div className="mb-4">
          <label className="block text-gray-900 font-medium">User Email</label>
          <input
            type="email"
            defaultValue={email}
            placeholder="Borrower Email"
            className="w-full px-4 py-2 border border-black rounded-md text-black"
            required
            disabled
          />
        </div>
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-500"
            onClick={() => dispatch(toggleReturnBookPopup())}
          >
            Close
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
          >
           Return
          </button>
        </div>
      </form>
    </div>
  </div>
</div>
 


 
  )
}
