import React from "react";
import filters from "../components/filters";

function Products() {
  return (
    <div>
      <nav className="container bg-blue-50 mt-[100px] p-8 rounded-lg">
        <form className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="flex flex-col gap-2">
            <label htmlFor="search" className="text-sm ">
              Search Product
            </label>
            <input
              id="search"
              type="text"
              className="border border-gray-300 bg-white rounded-md p-2 h-10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="category" className="text-sm ">
              Select Category
            </label>
            <select
              id="category"
              className="border border-gray-300 bg-white rounded-md p-2 h-10"
            >
              <option>all</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="category" className="text-sm ">
              Select Country
            </label>
            <select
              id="category"
              className="border border-gray-300 bg-white rounded-md p-2 h-10"
            >
              <option>all</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="category" className="text-sm ">
              Sort by
            </label>
            <select
              id="category"
              className="border border-gray-300 bg-white rounded-md p-2 h-10"
            >
              <option>a-z </option>
            </select>
          </div>
        </form>
        <div className="mt-[20px] flex gap-[20px] justify-end">
          <button className="btn btn-primary bg-blue-600 text-white rounded-md h-10 uppercase w-[200px]">
            Search
          </button>
          <button className="btn btn-primary bg-pink-400 text-white rounded-md h-10 uppercase w-[200px]">
            Reset
          </button>
        </div>
      </nav>
    </div>
  );
}

export default Products;
