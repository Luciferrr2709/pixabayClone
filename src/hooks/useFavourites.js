import React from "react";
import { useState } from "react";
import { StorageService } from "../services/storage.service";
import { STORAGE_KEY } from "../config/env";

function useFavourites() {
  const [favourites, setFavourites] = useState(() => {
    return StorageService.get(STORAGE_KEY) || [];
  });

  const toggleFavourite = (img) => {
    setFavourites((prev) => {
      const ifFavourite = prev.some((fav) => fav.id === img.id);

      const newFavourite = ifFavourite
        ? prev.filter((fav) => fav.id !== img.id)
        : [...prev, img];

      console.log('New favourites:', newFavourite);
      StorageService.set(STORAGE_KEY, newFavourite)
      return newFavourite
    });
  };

  const isFavourite = (imgId) => favourites.some(fav => fav.id === imgId)
  return {favourites, toggleFavourite, isFavourite}
}

export default useFavourites;
