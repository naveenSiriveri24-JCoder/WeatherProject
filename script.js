const checkWeather=async(name)=>{
    const apiId = "e1586995d17cee0ee3c45e0f981817d7"; // need api key here you can get it from https://openweathermap.org/api
    const apiUrl=`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${apiId}`;
    const res=await fetch(apiUrl);
    const data = await res.json();
    console.log(data);

  
    if(data.name){
    document.querySelector("#city").innerHTML= "Selected Location: "+data.name;
    document.querySelector("#temp").innerHTML=Math.round(data.main.temp-273.15) +" °C";
    document.querySelector("#des").innerHTML=data.weather[0].description;
    document.querySelector("#humidity").innerHTML=data.main.humidity + "%";
    document.querySelector("#wind").innerHTML=data.wind.speed+ " km/h";
} else{
    document.querySelector("#city").innerHTML= "Inavalied Location: Enter correct City Name/verify spelling ";
    document.querySelector("#temp").innerHTML="--";
    document.querySelector("#des").innerHTML="--";
    document.querySelector("#humidity").innerHTML="--";
    document.querySelector("#wind").innerHTML="--";
}
}
document.querySelector("#btn").addEventListener('click', ()=>{
    const location=document.querySelector(".inp input").value;
    checkWeather(location);

})

// The below code used to assign "enter key" for button action
    const input = document.querySelector('.inp input');

    input.addEventListener('keypress',(event)=>{
        if(event.key ==='Enter'){
            document.querySelector('#btn').click();
        }
    })

//checkWeather("Hyderabad");
