import { locales, pageUrl, profiles, repository, windowsZip, words } from "../site.js";

export function GET({ site }) {
  const { en } = words;
  const links = locales.map((code) => `- [${words[code].title}](${pageUrl(site, code)})`);
  return new Response(`# Desktop Migu · Redhead Edition

> ${en.about} ${en.fan} ${en.design} by [${en.designer}](${profiles.designer}). ${en.modeling} by [${en.modeler}](${profiles.modeler}).

${en.playTips}

## Downloads

- [Windows x64 ZIP](${new URL(windowsZip, site)}) · ${en.windowsNeeds}
- [Source on GitHub](${repository})
- [Original project](${profiles.original})

## Languages

${links.join("\n")}
`);
}
