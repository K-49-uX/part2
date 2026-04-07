import { useState, useEffect } from 'react'
import axios from 'axios'

const Country = ({ country }) => {
  const [weather, setWeather] = useState(null)
  const api_key = import.meta.env.VITE_SOME_KEY
  
  useEffect(() => {
    if (country.capital && country.capital.length > 0) {
      const capital = country.capital[0]
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${capital}&units=metric&appid=${api_key}`
        )
        .then(response => {
          setWeather(response.data)
        })
    }
  }, [country, api_key])

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital: {country.capital ? country.capital[0] : 'N/A'}</p>
      <p>Area: {country.area} km²</p>
      <h2>Languages:</h2>
      <ul>
        {country.languages
          ? Object.values(country.languages).map(lang => <li key={lang}>{lang}</li>)
          : 'N/A'}
      </ul>
      <img src={country.flags.png} alt={`Flag of ${country.name.common}`} width="150" />

      {weather && (
        <div>
          <h2>Weather in {country.capital[0]}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Wind: {weather.wind.speed} m/s</p>
          {weather.weather && weather.weather.length > 0 && (
            <div>
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
              />
              <p>{weather.weather[0].description}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Country