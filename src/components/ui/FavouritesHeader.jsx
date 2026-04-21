import React from "react";
import {Search} from 'lucide-react'

function FavouritesHeader({ count, onBack }) {
  return (
    <>
      <div className="flex flex-col text-center justify-between">
        <div className="mb-6 flex item-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            My Favorites ({count})
          </h2>
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white cursor-pointer transition text-sm"
          >
            Back to Search
          </button>
        </div>

        <div className="flex justify-center flex-col items-center mt-40 ">
          <Search className="text-gray-700" size={35}/>
          <p className="text-gray-400 mt-2">No Favourites yet</p>
          <p className="text-gray-600 mt-1 text-[12px]">Start adding images to your favourites</p>
        </div>
      </div>
    </>
  );
}

export default FavouritesHeader;
