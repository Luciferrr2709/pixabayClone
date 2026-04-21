export const ENV = {
    Pixabay_api_key: import.meta.env.VITE_Pixabay_api_key,
    Pixabay_base_url: import.meta.env.VITE_Pixabay_base_url,
    Per_page_initial: parseInt(import.meta.env.VITE_Per_page_initial),
    Per_page_load_mode: parseInt(import.meta.env.VITE_Per_page_load_mode),
    Scroll_threshold: parseInt(import.meta.env.VITE_Scroll_threshold),
    Load_more_delay: parseInt(import.meta.env.VITE_Load_more_delay),
}

export const CATEGORIES = [
    'Trending',
    'Nature',
    'Technology',
    "People",
    'Animals',
    'Architecture',
    'Travel',
    'Food',
    'Indian',
    'Anime'
]

export const STORAGE_KEY = 'pixabay_favourites'