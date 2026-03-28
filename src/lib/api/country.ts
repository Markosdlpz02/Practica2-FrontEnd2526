import { api } from "./api";
import type { CountryT } from "../../types/country";

type CountryResponse = CountryT[];

export const getAllCountries = async () => {
  const res = await api.get<CountryResponse>("/all?fields=name,flags,population");

  return res.data || [];
};

export const getCountriesByName = async (name: string) => {
  const res = await api.get<CountryResponse>(
    `/name/${name}?fields=name,flags,population`
  );

  return res.data || [];
};

export const getCountryByOfficialName = async (name: string) => {
  const res = await api.get<CountryResponse>(
    `/name/${name}?fullText=true&fields=name,flags,population,capital,subregion,languages,currencies`
  );

  return res.data ? res.data[0] : null;
};