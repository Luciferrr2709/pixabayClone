import React, { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Categories from "./components/layout/Categories";
import ImageGrid from "./components/images/ImageGrid";
import useImageFetch from "./hooks/useImageFetch";
import { CATEGORIES } from "./config/env";
import { useInfiniteScroll } from "./hooks/useInfiniteScroll";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import useFavourites from "./hooks/useFavourites";
import FavouritesHeader from "./components/ui/FavouritesHeader";

function App() {
  const [query, setQuery] = useState("london");
  const [page, setPage] = useState(1);
  const [showFavourite, setShowFavourite] = useState(false);

  const {favourites, toggleFavourite, isFavourite} = useFavourites()

  const { images, loading, loadingMore, error, hasMore, fetchImages } =
    useImageFetch();

  useEffect(() => {
    fetchImages(query, 1, false);
  }, []);

  useEffect(() => {
    if (page > 1) {
      fetchImages(query, page, true);
    }
  }, [page]);

  useInfiniteScroll(() => {
    if (!loadingMore && hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  }, [loading, hasMore, loadingMore]);

  const handleSearch = () => {
    if (query.trim()) {
      setPage(1);
      resetImages();
      fetchImages(query, 1, false);
      setShowFavourite(false)
    }
  };

  const handleCategoryClick = (cat) => {
    const searchTerm = cat === "Trending" ? "nature" : cat;
    setQuery(searchTerm);
    setPage(1);
    setShowFavourite(false);
    fetchImages(searchTerm, 1, false);
  };

  const displayImages = showFavourite ? favourites : images;

  console.log("images: ", images);

  return (
    <>
      <div className="min-h-screen bg-zinc-900">
        <Navbar onSearch={handleSearch} query={query} setQuery={setQuery}  favourites={favourites} showFavourite={showFavourite} setShowFavourite={setShowFavourite}/>
        <Categories handleCategoryClick={handleCategoryClick} />
        <main className="max-w-7xl mx-auto px-1 py-8">
          
          {showFavourite && favourites.length==0 && (
            <FavouritesHeader count={favourites.length} onBack={()=>setShowFavourite(false)}/>
          )}
          
          
          
          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              <ImageGrid images={displayImages} onToggleFavourite={toggleFavourite} isFavourite={isFavourite} />
              {loadingMore && !showFavourite && (
                <div className="flex flex-col items-center justify-center p-12">
                  <div className="w-10 h-10 border-3 border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>
                  <p className="mt-3 text-gray-500 text-sm">Loading more...</p>
                </div>
              )}

              {!hasMore && images.length >0 && !showFavourite && (
                <>
                <div className="text-center py-12">
                  <p className="text-gray-600 text-sm ">Thats all for now</p>
                </div>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}

export default App;
