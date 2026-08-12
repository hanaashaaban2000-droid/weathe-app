

let form = document.getElementById("form1")
form.addEventListener("submit",async (e)=>{
    e.preventDefault()
    await weatherFun()
    form.reset()

})

const locationF= document.getElementById("location")
const forecastF= document.getElementById("forecast")
const errorF = document.getElementById("error")
const country=document.getElementById("address")

// const weatherFun = async ()=>{
//     const address= country.value
// const res = await fetch(`/weather?address=${address}`)
// const data= await res.json()
//  errorF.style.display ="none"
//  locationF.style.display ="none"
//   forecastF.style.display ="none"
// if(data.error){
    
//     errorF.innerText= data.error
//    errorF.style.display ="block"
//     locationF.innerText = ""
    
//     forecastF.innerText = ""
    
// }else{
//     locationF.innerText = data.location
//      locationF.style.display ="block"

//     forecastF.innerText = data.forecast
//     forecastF.style.display ="block"
//     errorF.innerText= ""
//      errorF.style.display ="none"
//     const condition = data.condition

//     if(condition.includes("Sunny") || condition.includes("Clear")){
//     document.body.style.backgroundImage="url('/images/sunny.jpg')";
// }
// else if(condition.includes("Cloud")){
//     document.body.style.backgroundImage="url('/images/cloudy.jpg')";
// }
// else if(condition.includes("Rain")){
//     document.body.style.backgroundImage="url('/images/rainy.jpg')";
// }

//     errorF.innerText = ""
// }
// }

const weatherFun = async () => {
    const address = country.value;

    const res = await fetch(`/weather?address=${encodeURIComponent(address)}`);
    const data = await res.json();

    // نخفي كل النتائج في البداية
    errorF.style.display = "none";
    locationF.style.display = "none";
    forecastF.style.display = "none";

    if (data.error) {

        // لو فيه error يظهر error فقط
        errorF.innerText = data.error;
        errorF.style.display = "block";

    } else {

        // لو البيانات صحيحة يظهر location و forecast
        locationF.innerText = data.location;
        locationF.style.display = "block";

        forecastF.innerText = data.forecast;
        forecastF.style.display = "block";
    }
};