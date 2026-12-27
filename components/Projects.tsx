import { Casinos } from "./Casinos";
import { Scraping } from "./Scraping";
import { Trading } from "./Trading";

export function Projects() {
  return (
    <div id="projects">
      <Trading />
      <Casinos />
      <Scraping />
    </div>
  );
}
