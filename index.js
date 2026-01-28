const https = require("https");

// Get city name from command-line arguments
const city = process.argv.slice(2).join(" ");

if (!city) {
  console.error("❌ Please provide a city name.\nExample: node index.js \"New York\"");
  process.exit(1);
}

// wttr.in API URL (no API key required)
const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

// Fetch weather data
function getWeather(cityName) {
  https
    .get(url, (res) => {
      let data = "";

      if (res.statusCode !== 200) {
        console.error("❌ Failed to fetch weather data.");
        return;
      }

      res.on("data", (chunk) => {
        data += chunk;
      });

      res.on("end", () => {
        try {
          const weatherData = JSON.parse(data);

          if (!weatherData.current_condition) {
            console.error("❌ City not found.");
            return;
          }

          const current = weatherData.current_condition[0];

          const temperature = current.temp_C;
          const description = current.weatherDesc[0].value;
          const humidity = current.humidity;

          console.log(`🌤️ Weather in ${cityName}`);
          console.log(`Temperature: ${temperature}°C`);
          console.log(`Condition: ${description}`);
          console.log(`Humidity: ${humidity}%`);
        } catch (error) {
          console.error("❌ Error parsing weather data.");
        }
      });
    })
    .on("error", () => {
      console.error("❌ Network error. Please try again later.");
    });
}

getWeather(city);
