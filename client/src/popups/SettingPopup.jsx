import React, { useState } from 'react'
import {useDispatch, useSelector} from "react-redux";
import closeIcon from "../assets/close-square.png";
import {updatePassword} from "../store/slices/authSlice";
import  settingIcon from "../assets/setting.png";
import {toggleSettingPopup} from "../store/slices/popUpSlice"

const SettingPopup = () => {
  const [currentPassword, setCurrentPassword] =useState("");
  const [newPassword, setNewPassword] =useState("");
  const [confirmPassword, setConfirmPassword] =useState("");

  const dispatch = useDispatch();
  const {loading} = useSelector((state) => state.auth);

  const handleUpdatePassword = (e) =>{
    e.preventDefault();
    const data = new FormData();
    data.append("currentPassword", currentPassword);
    data.append("newPassword", newPassword);
    data.append("confirmPassword", confirmPassword);
    dispatch(updatePassword(data))
  }
  return (
      <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center text-white z-50">
        <div className="w-full bg-white rounded-lg shadow-lg md:w-1/2 2xl:w-1/3 sm:w-auto">
          <div className="p-6">
            <header className="flex justify-between items-center mb-7 pb-5 border-b-[1px] border-black">
              <div className="flex items-center gap-3">
                <img src={settingIcon} alt="setting-Icon" className="bg-gray-300 p-5 rounded-lg" />
                <h3 className="text-xl font-bold text-black">change Credentials</h3>
              </div>
              <img src={closeIcon} alt="close-icon" onClick={() => dispatch(toggleSettingPopup())} />
            </header>
  
            <form onSubmit={handleUpdatePassword}>
              
               
              <div className="mb-4 sm:flex gap-4 items-center">
                <label className="block text-gray-900 font-medium w-full"> Enter currentPassword</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Current Password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black text-black"
                />
              </div>
  
              <div className="mb-4 sm:flex gap-4 items-center">
                <label className="block text-gray-900 font-medium w-full">Enter new Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter New PAssword"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black text-black"
                />
              </div>
  
              <div className="mb-4 sm:flex gap-4 items-center">
                <label className="block text-gray-900 font-medium w-full">Confirm your Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your new Password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black text-black"
                />
              </div>
  
             {/* <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => dispatch(toggleAddNewAdminPopup())}
                  className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 hover:text-red text-black"
                >
                  Close
                </button>
  
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-300 hover:text-black"
                >
                  {loading ? "Adding..." : "Add"}
                </button>
              </div>*/}

              <div className='flex gap-4 mt-10'>
                   <button
                    type="button"
                    onClick={() => dispatch(toggleSettingPopup())}
                    className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 hover:text-red text-black"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-300 hover:text-black"
                  >
                   CONFRIM
                  </button>
              </div>
            </form>
          </div>
        </div>
      </div>
  
  
  
  )
}

export default SettingPopup
