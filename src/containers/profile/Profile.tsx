"use client";

import React, {Suspense, lazy, useEffect, useState} from "react";
import {openSource} from "../../portfolio";
import Contact from "../contact/Contact";
import Loading from "../loading/Loading";

type GithubProfile = {
  id?: string | number;
  name?: string;
  bio?: string | null;
  location?: string | null;
  avatarUrl?: string;
  isHireable?: boolean;
};

const GithubProfileCard = lazy(
  () => import("../../components/githubProfileCard/GithubProfileCard")
);

export default function Profile() {
  const [prof, setProf] = useState<GithubProfile | "Error" | null>(null);
  const [showGithub, setShowGithub] = useState(
    openSource.showGithubProfile === "true"
  );

  useEffect(() => {
    if (!showGithub) return;

    fetch("/profile.json")
      .then((result) => {
        if (!result.ok) throw new Error(`profile.json ${result.status}`);
        return result.json();
      })
      .then((response) => {
        setProf(response.data.user as GithubProfile);
      })
      .catch((error) => {
        console.error(error);
        setProf("Error");
        setShowGithub(false);
      });
  }, [showGithub]);

  if (openSource.display && showGithub && prof && prof !== "Error") {
    return (
      <Suspense fallback={<Loading />}>
        <GithubProfileCard prof={prof} key={String(prof.id ?? "profile")} />
      </Suspense>
    );
  }

  return <Contact />;
}
