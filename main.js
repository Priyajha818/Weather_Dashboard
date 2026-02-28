/**
 * SkyCast | Weather Dashboard Logic
 * Created by Priya Jha
 * 
 * NOTE: This app currently uses mock data for demonstration.
 * To integrate a real API (e.g. OpenWeatherMap):
 * 1. Get your API key from https://openweathermap.org/
 * 2. Replace the fetch call in getWeatherData() with a template literal.
 */

// Global State
const state = {
    city: 'London',
    isCelsius: true,
    data: null,
    weatherTypes: {
        Clear: { icon: 'fa-sun', class: 'weather-clear' },
        Clouds: { icon: 'fa-cloud', class: 'weather-cloudy' },
        Rain: { icon: 'fa-cloud-showers-heavy', class: 'weather-rainy' },
        Snow: { icon: 'fa-snowflake', class: 'weather-snowy' },
        Thunderstorm: { icon: 'fa-bolt', class: 'weather-stormy' },
        Mist: { icon: 'fa-smog', class: 'weather-cloudy' },
        Smoke: { icon: 'fa-smog', class: 'weather-cloudy' },
        Haze: { icon: 'fa-smog', class: 'weather-cloudy' },
        Dust: { icon: 'fa-smog', class: 'weather-cloudy' }
    }
};

// UI Elements
const ui = {
    citySearch: document.getElementById('citySearch'),
    searchBtn: document.getElementById('searchBtn'),
    cityName: document.getElementById('cityName'),
    currentDate: document.getElementById('currentDate'),
    currentTemp: document.getElementById('currentTemp'),
    weatherDesc: document.getElementById('weatherDesc'),
    mainIcon: document.getElementById('mainIcon'),
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('windSpeed'),
    visibility: document.getElementById('visibility'),
    pressure: document.getElementById('pressure'),
    forecastList: document.getElementById('forecastList'),
    uvVal: document.querySelector('.highlight-val'),
    uvFill: document.querySelector('.uv-fill')
};

// Mock Data Generator (Simulates an API fetch)
const getMockWeatherData = (city) => {
    const conditions = Object.keys(state.weatherTypes);
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    const tempBase = Math.floor(Math.random() * 30) + (randomCondition === 'Snow' ? -10 : 5);

    return {
        name: city.charAt(0).toUpperCase() + city.slice(1),
        main: {
            temp: tempBase,
            humidity: Math.floor(Math.random() * 60) + 30,
            pressure: 1010 + Math.floor(Math.random() * 10)
        },
        weather: [{ main: randomCondition, description: `${randomCondition} skies` }],
        wind: { speed: (Math.random() * 20).toFixed(1) },
        visibility: Math.floor(Math.random() * 5) + 5,
        uv: Math.floor(Math.random() * 11),
        forecast: Array.from({ length: 7 }, (_, i) => ({
            day: new Date(Date.now() + (i + 1) * 86400000).toLocaleDateString('en-US', { weekday: 'short' }),
            avgTemp: tempBase + Math.floor(Math.random() * 10) - 5,
            condition: conditions[Math.floor(Math.random() * conditions.length)]
        }))
    };
};

// Update Dashboard UI
const updateDashboard = (data) => {
    // 1. Text Info
    ui.cityName.innerText = data.name;
    ui.currentDate.innerText = new Date().toLocaleDateString('en-US', {
        weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
    });
    ui.currentTemp.innerText = `${data.main.temp}°C`;
    ui.weatherDesc.innerText = data.weather[0].description;
    ui.humidity.innerText = `${data.main.humidity}%`;
    ui.windSpeed.innerText = `${data.wind.speed} km/h`;
    ui.visibility.innerText = `${data.visibility} km`;
    ui.pressure.innerText = `${data.main.pressure} hPa`;

    // 2. Main Icon & Body Theme
    const weatherType = data.weather[0].main;
    const config = state.weatherTypes[weatherType] || state.weatherTypes.Clear;

    ui.mainIcon.className = `fa-solid ${config.icon}`;
    document.body.className = config.class;

    // 3. UV Index
    ui.uvVal.innerText = `${data.uv} ${data.uv > 6 ? 'High' : (data.uv > 3 ? 'Moderate' : 'Low')}`;
    ui.uvFill.style.width = `${(data.uv / 11) * 100}%`;

    // 4. Forecast
    renderForecast(data.forecast);
};

// Render 7-day Forecast
const renderForecast = (forecast) => {
    ui.forecastList.innerHTML = '';
    forecast.forEach(item => {
        const config = state.weatherTypes[item.condition] || state.weatherTypes.Clear;
        const forecastDay = document.createElement('div');
        forecastDay.className = 'forecast-day';
        forecastDay.innerHTML = `
            <span>${item.day}</span>
            <i class="fa-solid ${config.icon}"></i>
            <span class="temps">${item.avgTemp}°C</span>
        `;
        ui.forecastList.appendChild(forecastDay);
    });
};

// Event Listeners
const handleSearch = () => {
    const city = ui.citySearch.value.trim();
    if (city) {
        state.city = city;
        const freshData = getMockWeatherData(city);
        updateDashboard(freshData);
        ui.citySearch.value = '';
    }
};

ui.searchBtn.addEventListener('click', handleSearch);
ui.citySearch.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    const initialData = getMockWeatherData(state.city);
    updateDashboard(initialData);
});

// Subtle Parallax Effect on Cards
document.addEventListener('mousemove', (e) => {
    const panels = document.querySelectorAll('.glass-panel');
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    panels.forEach(panel => {
        panel.style.transform = `translate(${x * 10}px, ${y * 10}px) translateY(${panel.matches(':hover') ? -5 : 0}px)`;
    });
});
