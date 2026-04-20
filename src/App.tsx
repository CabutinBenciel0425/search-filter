import { useState } from "react";
import CountryInfo from "./components/CountryInfo";
import Searchbar from "./components/Searchbar";
import "./styles.css";
import type { Country } from "./sharedTypes/types";

function App() {
  const [searchResultsOpen, setSearchResultsOpen] = useState(false);
  const [countryInfo, setCountryInfo] = useState<Country[] | null>(null);
  return (
    <div
      className="w-[70%] h-[50%] border border-black shadow-lg flex flex-col justify-start items-center py-5 px-10 min-w-lg min-h-160 max-w-lg max-h-160"
      onClick={() => setSearchResultsOpen(false)}
    >
      <Searchbar
        searchResultsOpen={searchResultsOpen}
        setSearchResultsOpen={setSearchResultsOpen}
        setCountryInfo={setCountryInfo}
      />
      <CountryInfo countryInfo={countryInfo} />
    </div>
  );
}

export default App;
