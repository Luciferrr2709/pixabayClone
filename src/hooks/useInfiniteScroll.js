import { useEffect } from "react";
import { ENV } from "../config/env";

export const useInfiniteScroll = (callback, dependencies) =>{

    useEffect(() => {
      const handleScroll = ()=>{
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop
        const scrollHeight = document.documentElement.scrollHeight
        const clientHeight = window.innerHeight

        if(scrollTop + clientHeight >=scrollHeight - ENV.Scroll_threshold){
            callback()
        }
      }

      window.addEventListener("scroll", handleScroll, {passive:true})

      return ()=> window.removeEventListener('scroll', handleScroll)

    },)
    
}