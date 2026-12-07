import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import PromptBox from "./components/PromptBox";
import Section from "./components/Section";
import Changelog from "./components/Changelog";
import "./App.css";

const username = "ritiknishad043";

const repos = [
  "ritiknishad043/leetcode-solutions",
  "ritiknishad043/FEE-II",
  "ritiknishad043/java-project",
  "ritiknishad043/Java-OOP-Assignment-2",
  "ritiknishad043/Java-OOP-Assignment-1",
  "KaranSharma-1/MyPlacement",
];

const changelog = [
  { date: "2 days ago", title: "Billing contact email verification is now available" },
  { date: "2 days ago", title: "New GitHub Apps and OAuth apps require expiring user tokens" },
  { date: "2 days ago", title: "Copilot usage metrics API adds user pull request activity" },
  { date: "2 days ago", title: "GitHub Copilot in VS Code, November 2026 releases" },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function App() {
  return (
    <div className="app">
      <Header />
      <div className="layout">
        <Sidebar repos={repos} />
        <main className="main">
          <h1 className="greeting">{getGreeting()}, {username}!</h1>
          <PromptBox />
          <Section title="Pull requests" emptyText="No pull requests found, try a different filter." />
          <Section title="Issues" emptyText="No issues found, try a different filter." />
        </main>
        <Changelog items={changelog} />
      </div>
    </div>
  );
}
