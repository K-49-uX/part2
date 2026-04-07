const Countries = ({ countries, onShow }) => {
  if (countries.length === 0) return <p>No matches</p>
  if (countries.length > 10) return <p>Too many matches, specify another filter</p>

  return (
    <div>
      {countries.map(country => (
        <div key={country.name.common}>
          {country.name.common} <button onClick={() => onShow(country)}>show</button>
        </div>
      ))}
    </div>
  )
}

export default Countries