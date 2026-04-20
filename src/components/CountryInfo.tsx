import type { Country } from "../sharedTypes/types";

type CountryInfoPropsType = {
  countryInfo: Country[] | null;
};

function CountryInfo({ countryInfo }: CountryInfoPropsType) {
  if (countryInfo === null) {
    return (
      <div className="h-full w-full flex justify-center items-center text-2xl">
        <p>Search for a country to see details</p>
      </div>
    );
  }

  if (countryInfo.length === 0) {
    return (
      <div className="h-full w-full flex justify-center items-center text-2xl">
        <p>No data found!</p>
      </div>
    );
  }

  const country = countryInfo[0];

  return (
    <div className="flex flex-col flex-1 w-full text-md py-10 gap-10">
      <div className="flex flex-col gap-3">
        <div>
          <label>Country Name: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.name.common}
          </span>
        </div>

        <div>
          <label>Country Flag: </label>
          <span className="ml-2">
            <img
              src={country.flags.svg || country.flags.png}
              alt={country.flags.alt}
              className="w-20 inline-block"
            />
          </span>
        </div>

        <div>
          <label>Capital: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.capital?.[0]}
          </span>
        </div>

        <div>
          <label>Languages: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.languages && Object.values(country.languages).join(", ")}
          </span>
        </div>

        <div>
          <label>Region: </label>
          <span className="ml-2 font-semibold text-lg">{country.region}</span>
        </div>

        <div>
          <label>Sub Region: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.subregion}
          </span>
        </div>

        <div>
          <label>Time Zone: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.timezones.join(", ")}
          </span>
        </div>

        <div>
          <label>Denonym: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.demonyms?.eng?.m}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <label>Population: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.population.toLocaleString()}
          </span>
        </div>

        <div>
          <label>Total Area: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.area} sq. km
          </span>
        </div>

        <div>
          <label>Currency: </label>
          <span className="ml-2 font-semibold text-lg">
            {country.currencies &&
              Object.values(country.currencies)
                .map((c) => `${c.name} (${c.symbol})`)
                .join(", ")}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CountryInfo;
