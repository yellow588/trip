import HYRequest from "../request/index.js"

export function getDetailInfos(houseId){
    return HYRequest.get({
        url: "/detail/infos",
        params: {
            houseId
        }
    })
}