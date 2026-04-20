import React, { useEffect, useRef, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { apiCountries } from "../services/apiCountries";
import type { Country } from "../sharedTypes/types";

type CountryNameTypes = {
  name: { common: string };
};

type SearchBarPropsType = {
  searchResultsOpen: boolean;
  setSearchResultsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setCountryInfo: React.Dispatch<React.SetStateAction<Country[] | null>>;
};

function Searchbar({
  searchResultsOpen,
  setSearchResultsOpen,
  setCountryInfo,
}: SearchBarPropsType) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CountryNameTypes[]>([]);
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);

  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.value.trim()) {
      setQuery("");
      setSearchResultsOpen(false);
      setResults([]);
      return;
    }
    const value = e.target.value;
    setQuery(value);

    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
    }

    timeoutId.current = setTimeout(async () => {
      const data = await apiCountries(value);
      if (data) {
        setResults(data);
        setSearchResultsOpen(true);
        setHighlightIndex(-1);
      }
    }, 500);
  }

  async function handleSearch() {
    if (!query.trim()) return;

    const data: Country[] = await apiCountries(query);
    if (data) {
      const exactMatch = data.filter(
        (country: Country) =>
          country.name.common.toLowerCase() === query.toLowerCase(),
      );

      const selected = exactMatch.length > 0 ? exactMatch : [data[0]];

      setCountryInfo(selected);
      setQuery(selected[0]?.name.common || query);
      setSearchResultsOpen(false);
    }
  }

  async function handleClickCountry(countryName: string) {
    setSearchResultsOpen(false);
    setQuery(countryName);
    const info = await apiCountries(countryName);
    setCountryInfo(info);
  }

  useEffect(() => {
    function resetHighlight() {
      setHighlightIndex(-1);
    }
    resetHighlight();
  }, [results]);

  useEffect(() => {
    if (highlightIndex >= 0 && itemRefs.current[highlightIndex]) {
      itemRefs.current[highlightIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [highlightIndex]);

  return (
    <div
      className="flex flex-row items-center"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="h-fit relative">
        <input
          type="text"
          className="border py-1 px-2 w-52 rounded-sm outline-none"
          placeholder="Search your country here..."
          onChange={handleChange}
          value={query}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (highlightIndex >= 0 && highlightIndex < results.length) {
                handleClickCountry(results[highlightIndex].name.common);
              } else {
                handleSearch();
              }
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              setHighlightIndex((prev) =>
                prev < results.length - 1 ? prev + 1 : 0,
              );
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setHighlightIndex((prev) =>
                prev > 0 ? prev - 1 : results.length - 1,
              );
            }
          }}
        />
        {searchResultsOpen && results.length > 0 && query.trim().length > 0 && (
          <div className="absolute border px-2 py-1 w-52  bg-white text-black">
            <ul className=" flex flex-col gap-2 overflow-y-auto max-h-30">
              {results.map((country, idx) => (
                <li
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`border-b border-b-gray-600 cursor-pointer ${
                    idx === highlightIndex ? "bg-blue-200" : ""
                  }`}
                  key={idx}
                  onClick={() => handleClickCountry(country.name.common)}
                >
                  {country.name.common}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <button
        className="cursor-pointer text-2xl border p-1 rounded-sm active:scale-97 transition-scale duration-200 ease-in"
        onClick={handleSearch}
      >
        <IoSearch />
      </button>
    </div>
  );
}

export default Searchbar;
