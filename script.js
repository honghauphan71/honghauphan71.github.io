const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const welcomeMessage = document.getElementById("welcomeMessage");
const lastVisitMessage = document.getElementById("lastVisitMessage");

//Function to get and format the current date and time 
function getCurrentDateTime() {
    const now = new Date();
    //get the time(Detroit-EST)
    const time = now.toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        hour12: true
    });
    //get the date
    const date = now.toLocaleDateString('en-US', {
        timeZone: 'America/New_York'
    });

    return { time, date };
}

//Function to get Weather Information
function mapWeatherCodeToDescription(code) {
    //object to map weather codes to descriptive strings
    const weatherDescriptions = {
        0: "clear sky",
        1: "mainly clear",
        2: "partly cloudy",
        3: "overcast",
        45: "fog",
        48: "depositing rime fog",
        51: "light drizzle",
        53: "moderate drizzle",
        55: "dense drizzle",
        56: "light freezing drizzle",
        57: "dense freezing drizzle",
        61: "slight rain",
        63: "moderate rain",
        65: "heavy rain",
        66: "light freezing rain",
        67: "heavy freezing rain",
        71: "slight snow fall",
        73: "moderate snow fall",
        75: "heavy snow fall",
        77: "snow grains",
        80: "slight rain showers",
        81: "moderate rain showers",
        82: "violent rain showers",
        85: "slight snow showers",
        86: "heavy snow showers",
        95: "thunderstorm",
        96: "thunderstorm with slight hail",
        99: "thunderstorm with heavy hail"
    };

    return weatherDescriptions[code] || 'unknown';
}

async function fetchWeather( ) {
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=42.3314&longitude=-83.0458&current_weather=true');
        const data = await response.json();
        const weatherDescriptions = mapWeatherCodeToDescription(data.current_weather.weathercode);
        return weatherDescriptions;
} catch (error) {
    return "weather unavailable";
}

}

function getGreeting(timeString) {
    const hourPart = parseInt(timeString.split(":")[0]);
    const isPM = timeString.includes("PM");

    let hour24 = hourPart;

    if (isPM && hourPart !== 12) {
        hour24 = hourPart + 12;
    }

    if (!isPM && hourPart === 12) {
        hour24 = 0;
    }

    if (hour24 < 12) {
        return "Good morning";
    } else if (hour24 < 18) {
        return "Good afternoon";
    } else {
        return "Good evening";
    }
}
async function updateWelcomeMessage() {
    const savedName = localStorage.getItem("userName") || "Guest";
    const {time, date} =getCurrentDateTime();
    const greeting = getGreeting (time);
    const weather = await fetchWeather();
    welcomeMessage.textContent =
        `${greeting} ${savedName}! It's ${time} EST on ${date}, and it's ${weather} right now.`;   
}

document.getElementById('nameForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const nameInput = document.getElementById('nameInput');
    const userName = nameInput.value.trim();

    if (userName !== "") {
        localStorage.setItem('userName', userName);
        updateWelcomeMessage();
        nameInput.value = "";
    }
});

const oldLastVisit = localStorage.getItem("lastVisit");
    if (oldLastVisit) {
        lastVisitMessage.textContent = `By the way, you last visited on ${oldLastVisit}.`;
    } else {
        lastVisitMessage.textContent = "This is your first visit.";
    }

updateWelcomeMessage();
setInterval(updateWelcomeMessage, 1000);

const {time,date} = getCurrentDateTime();
localStorage.setItem("lastVisit", `${date} at ${time} EST`);
