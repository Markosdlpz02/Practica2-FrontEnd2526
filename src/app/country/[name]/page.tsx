"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getCountryByOfficialName } from "../../../lib/api/country";
import { CountryT } from "../../../types/country";
import "./page.css";
import Link from "next/link";
import { AxiosError } from "axios";

const CountryPage = () => {
    const { name } = useParams();

    const [country, setCountry] = useState<CountryT | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        setError("");

        getCountryByOfficialName(name as string)
            .then((res) => {
                setCountry(res);
            })
            .catch((e: AxiosError) => {
                setError(e.message);
                setCountry(null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [name]);

    return (
        <div className="container">
            <div className="backButton">
                <Link href="/">Ir a Home</Link>
            </div>

            {loading && <h1>Loading...</h1>}
            {error && <h3>{error}</h3>}
            {!loading && !error && !country && <h3>No se encontró el país</h3>}

            {country && (
                <div className="detail">
                    <img src={country.flags.png} alt={country.name.common} />

                    <div>
                        <h1>{country.name.official}</h1>

                        <p>
                            Capital:{" "}
                            {country.capital && country.capital.length > 0
                                ? country.capital.join(", ")
                                : "No disponible"}
                        </p>

                        <p>Subregion: {country.subregion ? country.subregion : "No disponible"}</p>

                        <p>
                            Languages:{" "}
                            {country.languages
                                ? Object.keys(country.languages).map((key) => country.languages?.[key]).join(", ")
                                : "No disponible"}
                        </p>

                        <p>
                            Currencies:{" "}
                            {country.currencies
                                ? Object.keys(country.currencies)
                                    .map((key) => country.currencies?.[key].name)
                                    .join(", ")
                                : "No disponible"}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CountryPage;