import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Your App" },
      { name: "description", content: "Replace this with a one-sentence description of your app." },
      { property: "og:title", content: "Your App" },
      { property: "og:description", content: "Replace this with a one-sentence description of your app." },
      { title: "Dheepan R | Full Stack Developer & Data Analyst" },
      { name: "description", content: "Personal portfolio of Dheepan R — Full Stack Developer and Data Analyst." },
      { property: "og:title", content: "Dheepan R | Full Stack Developer & Data Analyst" },
      { property: "og:description", content: "Personal portfolio of Dheepan R — Full Stack Developer and Data Analyst." },
    ],
  }),
  component: Index,
});
// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  useEffect(() => {
    window.location.replace("/portfolio/index.html");
  }, []);
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      style={{ backgroundColor: "#fcfbf8" }}
    >
      <img
        data-lovable-blank-page-placeholder="REMOVE_THIS"
        src="https://cdn.gpteng.co/blank-app-v1.svg"
        alt="Your app will live here!"
      />
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a14", color: "#e7e9f5", fontFamily: "system-ui, sans-serif" }}>
      <p>Loading portfolio… <a href="/portfolio/index.html" style={{ color: "#22d3ee" }}>Click here if not redirected</a></p>
    </div>
  );
}