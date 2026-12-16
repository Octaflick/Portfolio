import DisplayHeader from "./components/DisplayHeader";
import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Projects from "./components/Projects";
import CertsAchievements from "./components/CertsAchievements";
import GitHubContributionGraph from "./components/Github";
import CombinedCodingContributionGraph from "./components/CombinedCodingGraph";
import Archives from "./components/Archives";

export default function App() {
  return (
    <>
      <DisplayHeader />
      <AboutMe />
      <CombinedCodingContributionGraph />
      <GitHubContributionGraph />
      <Projects />
      <Archives/>
      <CertsAchievements />
      <Education />
    </>
  );
}
