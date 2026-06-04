import HYRequest from "@/services/request/index.js";

export function getHomeSuggests(){
    return HYRequest.get({
        url: "/home/hotSuggests"
    })
}

export function getHomeCategories(){
    return HYRequest.get({
        url: "/home/categories"
    })
}

export function getHomeHouseList(currentPage){
    return HYRequest.get({
        url: "/home/houselist",
        params: {
            page: currentPage
        }
    })
}