import { FC, useMemo } from "react";
import Country from "../types/Country";
import Button from "./ui/button";
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

type DetailedCountryCardProps = {
  country: Country;
  onHome: () => void;
};

const DetailedCountryCard: FC<DetailedCountryCardProps> = ({ country, onHome }) => {
  const languages = useMemo(() => {
    if (!country.languages) {
      return "N/A";
    }

    return Object.values(country.languages).join(", ");
  }, [country.languages]);

  const borders = country.borders?.length ? country.borders.join(", ") : "No bordering countries";
  const capital = country.capital?.join(", ") ?? "N/A";
  const population = country.population.toLocaleString();
  const googleMapsLink = country.maps?.googleMaps ?? country.maps?.openStreetMaps ?? "";

  return (
    <Card className="sc-detailed-card">
      <CardHeader className="sc-detailed-card__header">
        <div>
          <CardTitle>{country.name.common}</CardTitle>
          <CardDescription>{country.name.official}</CardDescription>
        </div>
        <Button variant="outline" onClick={onHome}>
          Back to overview
        </Button>
      </CardHeader>
      <CardContent className="sc-detailed-card__content">
        <div className="sc-detailed-card__flag-wrapper">
          <img
            src={country.flags.svg}
            alt={country.flags.alt ?? `${country.name.common} flag`}
            className="sc-detailed-card__flag"
          />
        </div>
        <dl className="sc-detailed-card__details">
          <div>
            <dt>Capital</dt>
            <dd>{capital}</dd>
          </div>
          <div>
            <dt>Population</dt>
            <dd>{population}</dd>
          </div>
          <div>
            <dt>Borders</dt>
            <dd>{borders}</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>{languages}</dd>
          </div>
          {googleMapsLink ? (
            <div>
              <dt>Maps</dt>
              <dd>
                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="sc-button sc-button--outline sc-button--sm"
                >
                  View on map
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
      </CardContent>
    </Card>
  );
};

export default DetailedCountryCard;
