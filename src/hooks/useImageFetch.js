import React, { useState } from "react";
import { PixabayService } from "../services/pixabay.service";
import { ENV } from "../config/env";

function useImageFetch() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchImages = async (searchQuery, pageNum = 1, append = false) => {
    if (append) {
      setLoadingMore(true);
      await new Promise((resolve) =>
        // setTimeout(() => resolve, ENV.Load_more_delay)
        setTimeout(resolve, ENV.Load_more_delay)
      );
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const perPage = append ? ENV.Per_page_load_mode : ENV.Per_page_initial;
      const data = await PixabayService.fetchImages(
        searchQuery,
        pageNum,
        perPage,
      );
      console.log('Data from service:', data);

      if (data.hits && data.hits.length > 0) {
        if (append) {
          setImages((prev) => [...prev, ...data.hits]);
        } else {
          setImages(data.hits);
        }

        setHasMore(data.hits.length === perPage);
      } else {
        setError("No Images Found");
        setHasMore(false);
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setError(error.message);
      setHasMore(false);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const reserImages = () => {
    setImages([]);
    setHasMore(true);
  };

  return { images, loading, loadingMore, error, hasMore, fetchImages, reserImages };
}

export default useImageFetch
