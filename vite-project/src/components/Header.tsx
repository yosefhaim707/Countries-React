import { FC, useMemo, useState } from "react";
import Country from "../types/Country";
import Button from "./ui/button";
import { Input } from "./ui/input";
import { Select } from "./ui/select";

type HeaderProps = {
  countries: Country[];
  onSelectCountry: (name: string) => void;
  onHome: () => void;
  searchError?: string | null;
};

const QUICK_LINKS = ["Israel", "France", "United States", "Thailand", "United Kingdom"];

const Header: FC<HeaderProps> = ({ countries, onSelectCountry, onHome, searchError }): JSX.Element => {
  const [searchValue, setSearchValue] = useState<string>("");
  const [selectedOption, setSelectedOption] = useState<string>("");

  const isDisabled = countries.length === 0;

  const sortedCountryNames = useMemo(
    () => countries.map((country) => country.name.common).sort((a, b) => a.localeCompare(b)),
    [countries]
  );

  const handleSubmit = (): void => {
    const trimmed = searchValue.trim();
    if (!trimmed) {
      setSelectedOption("");
      return;
    }

    const matchedCountry = countries.find(
      (country) => country.name.common.toLowerCase() === trimmed.toLowerCase()
    );

    if (matchedCountry) {
      setSelectedOption(matchedCountry.name.common);
    }

    onSelectCountry(trimmed);
  };

  const handleSelectChange = (value: string): void => {
    setSelectedOption(value);
    if (value) {
      onSelectCountry(value);
    }
  };

  const handleHomeClick = (): void => {
    setSearchValue("");
    setSelectedOption("");
    onHome();
  };

  const handleQuickLink = (name: string): void => {
    setSelectedOption(name);
    onSelectCountry(name);
  };

  return (
    <header className="sc-header">
      <div className="sc-header__inner">
        <div className="sc-header__intro">
          <div>
            <h1 className="sc-heading">World Explorer</h1>
            <p className="sc-subheading">Discover quick facts and rich details about countries around the globe.</p>
          </div>
          <Button variant="secondary" onClick={handleHomeClick} disabled={isDisabled}>
            Home
          </Button>
        </div>
        <nav className="sc-header__links" aria-label="Featured countries">
          {QUICK_LINKS.map((name) => (
            <Button
              key={name}
              variant="ghost"
              onClick={() => handleQuickLink(name)}
              disabled={isDisabled}
            >
              {name}
            </Button>
          ))}
        </nav>
        <div className="sc-header__search" role="search">
          <Select
            value={selectedOption}
            onChange={(event) => handleSelectChange(event.target.value)}
            disabled={isDisabled}
          >
            <option value="" disabled hidden>
              Browse by country
            </option>
            {sortedCountryNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
          <Input
            placeholder="Search by name"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            disabled={isDisabled}
            aria-label="Search countries by name"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleSubmit();
              }
            }}
          />
          <Button onClick={handleSubmit} disabled={isDisabled}>
            Search
          </Button>
        </div>
        {searchError ? <p className="sc-error-message">{searchError}</p> : null}
      </div>
    </header>
  );
};

export default Header;
