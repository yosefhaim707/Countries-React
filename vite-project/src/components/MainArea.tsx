import { FC } from "react";
import Country from "../types/Country";
import DetailedCountryCard from "./DetailedCountryCard";
import MiniCountryCard from "./MiniCountryCard";
import { Card } from "./ui/card";

type ViewMode = "list" | "detail";

type MainAreaProps = {
  view: ViewMode;
  countries: Country[];
  selectedCountry: Country | null;
  onSelectCountry: (country: Country) => void;
  onHome: () => void;
  isLoading: boolean;
  fetchError?: string | null;
};

const MainArea: FC<MainAreaProps> = ({
  view,
  countries,
  selectedCountry,
  onSelectCountry,
  onHome,
  isLoading,
  fetchError,
}) => {
  if (isLoading) {
    return (
      <main className="sc-main">
        <Card className="sc-loading-card">
          <div className="sc-loading-indicator" aria-hidden />
          <p className="sc-loading-text">Loading countries…</p>
        </Card>
      </main>
    );
  }

  if (fetchError) {
    return (
      <main className="sc-main">
        <Card className="sc-error-card">
          <h2>We ran into a problem</h2>
          <p>{fetchError}</p>
        </Card>
      </main>
    );
  }

  return (
    <main className="sc-main">
      {view === "list" ? (
        countries.length > 0 ? (
          <section className="sc-grid" aria-label="Featured countries">
            {countries.map((country) => (
              <MiniCountryCard
                key={country.name.common}
                country={country}
                onSelect={() => onSelectCountry(country)}
              />
            ))}
          </section>
        ) : (
          <Card className="sc-empty-card">
            <p>No countries available yet. Try again in a moment.</p>
          </Card>
        )
      ) : selectedCountry ? (
        <DetailedCountryCard country={selectedCountry} onHome={onHome} />
      ) : (
        <Card className="sc-empty-card">
          <p>Select a country to view its details.</p>
        </Card>
      )}
    </main>
  );
};

export default MainArea;
