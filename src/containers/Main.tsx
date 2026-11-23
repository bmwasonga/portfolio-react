"use client";

import React, { useEffect, useState } from "react";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import StackProgress from "./skillProgress/skillProgress";
import WorkExperience from "./workExperience/WorkExperience";
import Projects from "./projects/Projects";
import StartupProject from "./StartupProjects/StartupProject";
import Achievement from "./achievement/Achievement";
import Blogs from "./blogs/Blogs";
import Footer from "../components/footer/Footer";
import Talks from "./talks/Talks";
import Education from "./education/Education";
import Top from "./topbutton/Top";
import Twitter from "./twitter-embed/twitter";
import { StyleProvider } from "../contexts/StyleContext";
import "./Main.scss";
import Profile from "./profile/Profile";

function getInitialDark() {
  if (typeof window === "undefined") return true;
  const stored = localStorage.getItem("isDark");
  if (stored !== null) return JSON.parse(stored) as boolean;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function Main() {
  const [isDark, setIsDark] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const dark = getInitialDark();
    setIsDark(dark);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("theme-dark", isDark);
    document.documentElement.classList.toggle("theme-light", !isDark);
    localStorage.setItem("isDark", JSON.stringify(isDark));
  }, [isDark, ready]);

  const changeTheme = () => setIsDark((prev) => !prev);

  return (
    <div
      className={`site-shell ${isDark ? "dark-mode" : "light-mode"}`}
      data-theme={isDark ? "dark" : "light"}
    >
      <div className="site-grid" aria-hidden="true" />
      <StyleProvider value={{ isDark, changeTheme }}>
        <Header />
        <main>
          <Greeting />
          <Skills />
          <StackProgress />
          <Education />
          <WorkExperience />
          <Projects />
          <StartupProject />
          <Achievement />
          <Blogs />
          <Talks />
          <Twitter />
          <Profile />
        </main>
        <Footer />
        <Top />
      </StyleProvider>
    </div>
  );
}
