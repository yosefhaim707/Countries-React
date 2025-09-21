import { FC, useCallback, useEffect, useMemo, useState } from "react";
import Country from "../types/Country";
import Header from "./Header";
import MainArea from "./MainArea";

type ViewMode = "list" | "detail";

const DataCenter: FC = (): JSX.Element => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [view, setView] = useState<ViewMode>("list");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async (): Promise<void> => {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,population,capital,borders,languages,flags,maps"
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: Country[] = await response.json();
        if (!cancelled) {
          const sorted = data.slice().sort((a, b) => a.name.common.localeCompare(b.name.common));
          setCountries(sorted);
          setFetchError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setFetchError(error instanceof Error ? error.message : "Unable to load countries.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleHome = useCallback(() => {
    setView("list");
    setSelectedCountry(null);
    setSearchError(null);
  }, []);

  const handleSelectCountryByName = useCallback(
    (name: string) => {
      const trimmedName = name.trim();
      if (!trimmedName) {
        setSearchError("Please enter a country name.");
        return;
      }

      const match = countries.find(
        (country) => country.name.common.toLowerCase() === trimmedName.toLowerCase()
      );

      if (match) {
        setSelectedCountry(match);
        setView("detail");
        setSearchError(null);
      } else {
        setSearchError(`We couldn't find "${trimmedName}".`);
      }
    },
    [countries]
  );

  const handleSelectCountry = useCallback((country: Country) => {
    setSelectedCountry(country);
    setView("detail");
    setSearchError(null);
  }, []);

  const featuredCountries = useMemo(() => countries.slice(0, 6), [countries]);

  return (
    <div className="sc-shell">
      <Header
        countries={countries}
        onSelectCountry={handleSelectCountryByName}
        onHome={handleHome}
        searchError={searchError}
      />
      <MainArea
        view={view}
        countries={featuredCountries}
        selectedCountry={selectedCountry}
        onSelectCountry={handleSelectCountry}
        onHome={handleHome}
        isLoading={isLoading}
        fetchError={fetchError}
      />
    </div>
  );
};

export default DataCenter;
