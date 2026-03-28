"use client";

import Link from "next/link";
import { CountryT } from "../types/country";
import "./style.css";

type Params = {
  country: CountryT;
};

export const Country = ({ country }: Params) => {
  return (
    <Link href={`/country/${country.name.official}`} className="link">
      <div className="card">
        <img src={country.flags.png} alt={country.name.common} />
        <div>
          <h2>{country.name.common}</h2>
          <p>Population: {country.population}</p>
        </div>
      </div>
    </Link>
  );
};