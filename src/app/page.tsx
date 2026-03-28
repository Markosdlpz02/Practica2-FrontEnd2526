"use client";

import { useEffect, useState } from "react";
import { Country } from "../components/country";
import { CountryT } from "../types/country";
import { getAllCountries, getCountriesByName } from "../lib/api/country";
import "./page.css";
import { AxiosError } from "axios";

const Home = () => {
  const [countries, setCountries] = useState<CountryT[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const countriesIniciales = () => {
    setLoading(true);
    setError("");

    getAllCountries()
      .then((res) => {
        setCountries(res);
      })
      .catch((e: AxiosError) => {
        setError(e.message);
        setCountries([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const searchCountries = () => {
    setLoading(true);
    setError("");

    if (name.trim() === "") {
      getAllCountries()
        .then((res) => {
          setCountries(res);
        })
        .catch((e: AxiosError) => {
          setError(e.message);
          setCountries([]);
        })
        .finally(() => {
          setLoading(false);
        });

      return;
    }

    getCountriesByName(name)
      .then((res) => {
        setCountries(res);
      })
      .catch((e: AxiosError) => {
        setError(e.message);
        setCountries([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    countriesIniciales();
  }, []);

  return (
    <div className="container">
      <h1>Buscador de Países</h1>

      <div className="search">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Busca un país"
        />
        <button onClick={searchCountries}>Search</button>
      </div>

      {loading && <h2>Loading...</h2>}
      {error && <h3>{error}</h3>}
      {!loading && !error && countries.length === 0 && <h3>No hay resultados</h3>}

      {!loading &&
        !error &&
        countries.map((country) => (
          <Country key={country.name.official} country={country} />
        ))}
    </div>
  );
};

export default Home;