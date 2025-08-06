import React, { useState } from "react";
import {useDispatch, useSelector} from "react-redux";
import {addBook, fetchAllBooks} from "../store/slices/bookSlice"
import { toggleAddBookPopup } from "../store/slices/popUpSlice";

const AddBookPopup = () => {
  const dispatch = useDispatch();
const {message, loading, error} = useSelector((state)=>state.book)

  const [title,setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantiy] = useState("");
  const [description, setDescription] = useState("");

  const handleAddBook = (e) =>{
    e.preventDefault();
    const formData = new FormData();
    formData.append("title",title);
    formData.append("author",author);
    formData.append("price",price);
    formData.append("quantity",quantity);
    formData.append("description",description);
    dispatch(addBook(formData));
    dispatch(fetchAllBooks())

  }

  return <>
    <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center text-white z-50">
          <div className="w-full bg-white rounded-lg shadow-lg lg:w-1/3">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4 text-black">Record Book</h3>
              <form onSubmit={handleAddBook}>
                <div className="mb-4">
                  <label className="block text-gray-900 font-medium">Book Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Book Title"
                    className="w-full px-4 py-2 border border-black rounded-md text-black"
                    required
                  />
                </div>

                  <div className="mb-4">
    <label className="block text-gray-900 font-medium">Book Author</label>
    <input
      type="text"
      value={author}
      onChange={(e) => setAuthor(e.target.value)}
      placeholder="Book Author"
      className="w-full px-4 py-2 border border-black rounded-md text-black"
      required
    />
  </div>

    <div className="mb-4">
    <label className="block text-gray-900 font-medium">Book Tprice (Price for borroeing)</label>
    <input
      type="number"
      value={price}
      onChange={(e) => setPrice(e.target.value)}
      placeholder="Book price"
      className="w-full px-4 py-2 border border-black rounded-md text-black"
      required
    />
  </div>

    <div className="mb-4">
    <label className="block text-gray-900 font-medium">Book Quantity</label>
    <input
      type="number"
      value={quantity}
      onChange={(e) => setQuantiy(e.target.value)}
      placeholder="Book Quantity"
      className="w-full px-4 py-2 border border-black rounded-md text-black"
      required
    />
  </div>

    <div className="mb-4">
    <label className="block text-gray-900 font-medium">Description</label>
  <textarea 
  value={description}
  onChange={(e)=> setDescription(e.target.value)}
  placeholder="Book Description"
  rows={5}
  className="w-full px-4 py-2 border-2 border-black rounded-md text-black" />
</div>
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-500"
                    onClick={() => dispatch(toggleAddBookPopup())}
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
                  >
                    Add
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
</>
};

export default AddBookPopup;
