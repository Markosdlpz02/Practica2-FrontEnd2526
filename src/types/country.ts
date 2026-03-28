export type CountryT = {
    name: {
        common: string;
        official: string;
    };
    flags: {
        png: string;
    };
    population: number;
    capital?: string[];
    subregion?: string;
    languages?: {
        [key: string]: string;
    };
    currencies?: {
        [key: string]: {
            name: string;
        };
    };
};