"use client";

import React, {useEffect, useState} from "react";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import WorkExperience from "./workExperience/WorkExperience";
import StartupProject from "./StartupProjects/StartupProject";
import Writing from "./writing/Writing";
import Contact from "./contact/Contact";
import Footer from "../components/footer/Footer";
import Top from "./topbutton/Top";
import {StyleProvider} from "../contexts/StyleContext";

function getInitialDark() {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem("isDark");
  if (stored !== null) return JSON.parse(stored) as boolean;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function Main() {
  const [isDark, setIsDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIsDark(getInitialDark());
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
      <div className="site-grain" aria-hidden="true" />
      <StyleProvider value={{isDark, changeTheme}}>
        <Header />
        <main>
          <Greeting />
          <StartupProject />
          <WorkExperience />
          <Skills />
          <Writing />
          <Contact />
        </main>
        <Footer />
        <Top />
      </StyleProvider>
    </div>
  );
}
