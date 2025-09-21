import Flags from "./Flags";
import Name from "./Name";

type Maps = {
    googleMaps?: string;
    openStreetMaps?: string;
    [key: string]: string | undefined;
};

type Country = {
    flags: Flags;
    name: Name;
    capital?: string[];
    languages?: Record<string, string>;
    borders?: string[];
    population: number;
    maps: Maps;
};


export default Country;


