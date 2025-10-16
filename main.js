const apiKey = 'a33aa288c648bfdc20823967de4390d8';
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric`;

const searchInput = document.querySelector(".search-box input"); 
const searchButon = document.querySelector(".search-box button"); 

async function checkWeather(city) {
    try {

        const response = await fetch(`${apiUrl}&q=${city}&appid=${apiKey}`);
        

        if (!response.ok) {
            throw new Error('Город не найден');
        }
 
        const data = await response.json();
        console.log(data);


        if (data && data.main && data.name) {
            document.querySelector(".city").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + '°C';
        } else {
            throw new Error('Данные не получены');
        }
        
    } catch (error) {
        console.error('Ошибка:', error);
        alert('Город не найден.');
    }
}

searchButon.addEventListener('click', () => {
    const city = searchInput.value.trim();
    if (city) {
        checkWeather(city);
        searchInput.value = '';
    } else {
        alert('Введите название города');
    }
});
