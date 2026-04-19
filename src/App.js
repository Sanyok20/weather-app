import { useState } from "react";
import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [weather, setWeather] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const getWeather = async (city) => {
    const API_KEY = "f843b8b6e72d1d7b0991f6ebf7a95ef1";

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    const data = await res.json();
    setWeather(data);
  };

  const addFavorite = () => {
    if (weather) {
      setFavorites([...favorites, weather.name]);
    }
  };

  return (
    <div>
      <h1>Weather App</h1>
      <Search onSearch={getWeather} />
      <WeatherCard weather={weather} />

      <button onClick={addFavorite}>Add to favorites</button>

      <ul>
        {favorites.map((city, i) => (
          <li key={i}>{city}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;