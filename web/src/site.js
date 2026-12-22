import words from "../words.json";

export { words };
export const locales = Object.keys(words);
export const language = (code) => code === "zh" ? "zh-Hans" : code;
export const pageUrl = (site, code) => new URL(code ? `/${code}/` : "/", site).href;

export const repository = "https://github.com/kennethstarkrl/desktop-migu-redhead";
export const profiles = {
  original: "https://github.com/mercen-lee/desktop-migu",
  designer: "https://x.com/vocaloid_x39",
  modeler: "https://x.com/B1ue_save",
};

export const windowsZip = "/downloads/Desktop-Migu-Redhead-Windows-x64.zip";
