


const request = require("request")

const geocode = (address, callback) => {
    const geocodeUrl = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${process.env.MAPBOX_TOKEN}`;

    request({url: geocodeUrl, json: true} ,(error, response) =>{
        if (error){
            callback("unable to connect service geocode", undefined)
        } else if(response.body.error){
            callback(response.body.error.message, undefined)
        } else if(!response.body.features || response.body.features.length === 0){
            callback("not found location", undefined)
        } else{
            callback(undefined, {
                 longtitude : response.body.features[0].center[0],
                latitude : response.body.features[0].center[1]
            })
        }
    })

}
module.exports = geocode