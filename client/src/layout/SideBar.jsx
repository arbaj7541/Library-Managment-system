import React, { useEffect } from "react";
import logo_with_title from "../assets/logo-with-title.png";
import logoutIcon from "../assets/logout.png";
import closeIcon from "../assets/white-close-icon.png";
import dashboardIcon from "../assets/element.png";
import bookIcon from "../assets/book.png";
import catalogIcon from "../assets/catalog.png";
import settingIcon from "../assets/setting-white.png";
import usersIcon from "../assets/people.png";
import subhartilogo from "../assets/subhartilogo.png";
import { RiAdminFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { logout, resetAuthSlice } from "../store/slices/authSlice";
import { toast } from "react-toastify";
import { toggleAddNewAdminPopup, toggleSettingPopup } from "../store/slices/popUpSlice";
import AddNewAdmin from "../popups/AddNewAdmin";
import SettingPopup from "../popups/SettingPopup";


const SideBar = ({ isSideBarOpen, setIsSideBarOpen, setSelectedComponent }) => {
  const dispatch = useDispatch();
  const { addNewAdminPopup , settingPopup} = useSelector((state) => state.popup);
  const { loading, error, message, user, isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, error, message]);

  return (
    <>
      <aside
        className={`${
          isSideBarOpen ? "left-0" : "-left-full"
        } z-10 transition-all duration-700 md:relative md:left-0 flex w-64 bg-black text-white flex-col h-full`}
        style={{ position: "fixed" }}
      >
        {/* Logo */}
        <div className="px-6 py-4 my-8">
          <img src={subhartilogo} alt="logo" />
        </div>

        {/* Nav Buttons */}
        <nav className="flex-1 px-6 space-y-2">
          <button
            onClick={() => setSelectedComponent("Dashboard")}
            className="w-full py-2 font-medium flex items-center space-x-2 hover:bg-gray-700 rounded-md"
          >
            <img src={dashboardIcon} alt="dashboard" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setSelectedComponent("Books")}
            className="w-full py-2 font-medium flex items-center space-x-2 hover:bg-gray-700 rounded-md"
          >
            <img src={bookIcon} alt="books" />
            <span>Books</span>
          </button>

          {isAuthenticated && user?.role === "Admin" && (
            <>
              <button
                onClick={() => setSelectedComponent("Catalog")}
                className="w-full py-2 font-medium flex items-center space-x-2 hover:bg-gray-700 rounded-md"
              >
                <img src={catalogIcon} alt="catalog" />
                <span>Catalog</span>
              </button>

              <button
                onClick={() => setSelectedComponent("Users")}
                className="w-full py-2 font-medium flex items-center space-x-2 hover:bg-gray-700 rounded-md"
              >
                <img src={usersIcon} alt="users" />
                <span>Users</span>
              </button>

              <button
                onClick={() => dispatch(toggleAddNewAdminPopup())}
                className="w-full py-2 font-medium flex items-center space-x-2 hover:bg-gray-700 rounded-md"
              >
                <RiAdminFill className="w-6 h-6" />
                <span>Add New Admin</span>
              </button>
            </>
          )}

          {isAuthenticated && user?.role === "user" && (
            <button
              onClick={() => setSelectedComponent("My Borrowed Books")}
              className="w-full py-2 font-medium flex items-center space-x-2 hover:bg-gray-700 rounded-md"
            >
              <img src={catalogIcon} alt="borrowed" />
              <span>My Borrowed Book</span>
            </button>
          )}

          <button
            onClick={() => dispatch(toggleSettingPopup())}
            className="w-full py-2 font-medium flex items-center space-x-2 hover:bg-gray-700 rounded-md"
          >
            <img src={settingIcon} alt="settings" />
            <span>Update Credentials</span>
          </button>
        </nav>

        {/* Logout Button */}
        <div className="py-4 px-6">
          <button
            onClick={handleLogout}
            className="py-2 font-medium w-full flex items-center justify-center space-x-2 hover:bg-red-600 rounded-md"
          >
            <img src={logoutIcon} alt="logout" />
            <span>Logout</span>
          </button>
        </div>

        {/* Mobile Close Icon */}
        <img
          src={closeIcon}
          alt="close"
          onClick={() => setIsSideBarOpen(false)}
          className="h-6 w-6 absolute top-4 right-4 cursor-pointer block md:hidden"
        />
      </aside>

      {/* Admin Popup */}
      {addNewAdminPopup && <AddNewAdmin />}
      {settingPopup && <SettingPopup />}

    </>
  );
};

export default SideBar;
