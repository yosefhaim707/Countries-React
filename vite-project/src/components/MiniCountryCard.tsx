import { FC, KeyboardEvent } from "react";
import Country from "../types/Country";
import Card, { CardContent, CardHeader, CardTitle } from "./ui/card";

type MiniCountryCardProps = {
  country: Country;
  onSelect: () => void;
};

const MiniCountryCard: FC<MiniCountryCardProps> = ({ country, onSelect }) => {
  const capital = country.capital?.join(", ") ?? "N/A";
  const population = country.population.toLocaleString();

  return (
    <Card
      className="sc-mini-card"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
    >
      <CardHeader className="sc-mini-card__header">
        <img
          src={country.flags.svg}
          alt={country.flags.alt ?? `${country.name.common} flag`}
          className="sc-mini-card__flag"
        />
      </CardHeader>
      <CardContent className="sc-mini-card__content">
        <CardTitle className="sc-mini-card__title">{country.name.common}</CardTitle>
        <dl className="sc-mini-card__meta">
          <div>
            <dt>Capital</dt>
            <dd>{capital}</dd>
          </div>
          <div>
            <dt>Population</dt>
            <dd>{population}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
};

export default MiniCountryCard;
