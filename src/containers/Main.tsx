"use client";

import React from "react";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import WorkExperience from "./workExperience/WorkExperience";
import StartupProject from "./StartupProjects/StartupProject";
import Writing from "./writing/Writing";
import Contact from "./contact/Contact";
import Footer from "../components/footer/Footer";
import Top from "./topbutton/Top";
import {StyleProvider, useThemeState} from "../contexts/StyleContext";

function PortfolioShell() {
  const theme = useThemeState();

  return (
    <div
      className={`site-shell ${theme.isDark ? "dark-mode theme-dark" : "light-mode"}`}
      data-theme={theme.isDark ? "dark" : "light"}
    >
      <div className="site-grain" aria-hidden="true" />
      <StyleProvider value={theme}>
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

export default function Main() {
  return <PortfolioShell />;
}
