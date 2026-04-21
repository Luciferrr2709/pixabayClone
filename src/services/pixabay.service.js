import {ENV} from '../config/env'

export class PixabayService {
    static async fetchImages(searchQuery, pageNum= 1, perPage = ENV.Per_page_initial){
        
        // https://pixabay.com/api/?key=55455855-553b44ecdcc2a648df33eacbb&q=yellow+flowers&image_type=photo

        const url  = `${ENV.Pixabay_base_url}?key=${ENV.Pixabay_api_key}&q=${encodeURIComponent(searchQuery)}&image_type=photo&per_page=${perPage}&page=${pageNum}&safesearch=true&pretty=true`

        const response = await fetch(url)

        if(!response.ok){
            throw new Error("Failed to fetch Images")
        }

        return await response.json()

    }
}