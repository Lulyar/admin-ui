import React from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";

function MainLayout(props) {
  const { children } = props;

  return (
    <div className="flex bg-special-mainBg min-h-screen">
      {/* sidebar / aside */}
      <aside className="bg-defaultBlack text-special-bg2 w-28 sm:w-64 min-h-screen flex flex-col justify-between px-7 py-8">
        <div>
          <div className="mb-10">
            <Logo variant="secondary" />
          </div>
          <nav>
            <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
              <div className="mx-auto sm:mx-0">O</div>
              <div className="ms-3 hidden sm:block">Overview</div>
            </div>
            <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
              <div className="mx-auto sm:mx-0">B</div>
              <div className="ms-3 hidden sm:block">Balances</div>
            </div>
            <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
              <div className="mx-auto sm:mx-0">T</div>
              <div className="ms-3 hidden sm:block">Transactions</div>
            </div>
          </nav>
        </div>
        <div>
          <div className="flex bg-special-bg3 text-white px-4 py-3 rounded-md">
            <div className="mx-auto sm:mx-0">L</div>
            <div className="ms-3 hidden sm:block">Logout</div>
          </div>
          <div className="border my-10 border-b-special-bg"></div>
          <div className="flex justify-between items-center">
            <div>Avatar</div>
            <div className="hidden sm:block">
              Username
              <br />
              View Profile
            </div>
            <div className="hidden sm:block">icon</div>
          </div>
        </div>
      </aside>

      {/* right content (header + main) */}
      <div className="flex-1 flex flex-col">
        {/* header */}
        <header className="border-b border-gray-05 px-6 py-4 flex justify-between items-center bg-white">
          <div className="flex items-center">
            <div className="font-bold text-lg mr-6 text-defaultBlack">Username</div>
            <div className="text-sm text-gray-03">May 19, 2023</div>
          </div>
          <div className="flex items-center">
            <div className="mr-6 text-gray-03">Icon</div>
            <div>
              <Input
                backgroundColor="bg-white"
                border="border-white"
                placeholder="Search..."
              />
            </div>
          </div>
        </header>

        {/* main content */}
        <main className="flex-1 px-6 py-4">{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;
