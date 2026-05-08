
let btnEl = document.getElementById("btn-el")
let inputEl = document.getElementById("input-el")
let userInput = document.getElementById("user-input")
let emojiEl = document.getElementById("emoji-El")
let displayTemp = document.getElementById("disp-temp")

let feelLike = document.getElementById("FL")
let wind = document.getElementById("wind")



btnEl.addEventListener("click", function(){
    getWeather()
})

inputEl.addEventListener("keydown", function(event){
    if (event.key === "Enter") {
        getWeather()
    } 

})



function getWeather(){
    let apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=" 
        + inputEl.value + "&appid=" 
        +  "cdff7a399d5555ff8e9b61b15120ef8c"

        inputEl.value = ""

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                console.log(data)

                let tempK = data.main.temp
                let tempF = ((tempK - 273.15) * 9/5 + 32)
                tempF = Math.round(tempF)

                let tempk2 = data.main.feels_like
                let tempF2 = ((tempk2 - 273.15) * 9/5 + 32)
                tempF2 = Math.round(tempF2)


                let condition = data.weather[0].main
                let emoji = ""


                if(condition === "Clouds"){
                     emoji = "☁️"
                } else if(condition === "Clear"){
                     emoji = "☀️"
                } else if(condition === "Rain"){
                     emoji = "🌧️"
                }else if(condition === "Mist"){
                     emoji = "🌫️"
                }else if(condition === "Snow"){
                     emoji = "❄️"
                }else{
                     emoji = ""
                }

                userInput.textContent = data.name 
                emojiEl.textContent = emoji
                displayTemp.textContent = tempF + "°F" 
                feelLike.textContent =  + tempF2 + "°F" 
                wind.textContent = data.wind.speed + " mph"

                document.getElementById("display").style.display = "block"



            
    })


}





//userInput.textContent = data.name + " - " +tempF + "°F" + " - "+ emoji + " "+ data.weather[0].main

