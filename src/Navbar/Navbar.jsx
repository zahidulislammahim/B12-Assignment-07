import React from "react";

const Navbar = () => {
  return (
    <div className="nav-div bg-white">
      <div className="navbar py-5 max-w-7xl mx-auto">
        <div className="flex-1">
          <a className=" text-2xl font-bold">CS ━━ Ticket System</a>
        </div>
        <div className="dropdown md:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h7"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li className="flex space-x-4 list-none font-medium ">
              <a className="cursor-pointer">Home</a>
              <a className="cursor-pointer">FAQ</a>
              <a className="cursor-pointer">Changelog</a>
              <a className="cursor-pointer">Blog</a>
              <a className="cursor-pointer">Download</a>
              <a className="cursor-pointer">Contact</a>
            </li>
          </ul>
        </div>
        <li className="space-x-4 list-none font-medium hidden md:block">
          <a className="cursor-pointer">Home</a>
          <a className="cursor-pointer">FAQ</a>
          <a className="cursor-pointer">Changelog</a>
          <a className="cursor-pointer">Blog</a>
          <a className="cursor-pointer">Download</a>
          <a className="cursor-pointer">Contact</a>
        </li>
        <button className="btn ml-5 ticket-btn text-white hover:opacity-90">+ New Ticket</button>
      </div>
    </div>
  );
};

export default Navbar;
