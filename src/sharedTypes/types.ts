export type Country = {
  name: {
    common: string;
    official: string;
    nativeName?: Record<string, { official: string; common: string }>;
  };
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  capital?: string[];
  languages?: Record<string, string>;
  region: string;
  subregion?: string;
  timezones: string[];
  demonyms?: {
    eng?: { m: string; f: string };
    [key: string]: { m: string; f: string } | undefined;
  };
  population: number;
  area: number;
  currencies?: Record<string, { name: string; symbol: string }>;
};
