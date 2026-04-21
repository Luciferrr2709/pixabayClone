import React from "react";
import ImageCard from "./ImageCard";

function ImageGrid({ images, onToggleFavourite, isFavourite }) {
  // let onToggleFavourite = () => console.log("Hi");
  // let isFavouriteCheck = () => console.log("Hello");
  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {images.map((img, idx) => (
          <ImageCard
            key={idx}
            img={img}
            onToggleFavourite={onToggleFavourite}
            isFavourite={isFavourite(img.id)}
          />
        ))}
      </div>
    </>
  );
}

export default ImageGrid;
