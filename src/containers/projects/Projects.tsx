import React, {useState, useEffect, useContext, Suspense, lazy} from "react";
import "./Project.scss";
import Button from "../../components/button/Button";
import {openSource, socialMediaLinks} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import Loading from "../../containers/loading/Loading";

type PinnedRepoEdge = {
  node: {
    id: string;
    name: string;
    url: string;
    description?: string | null;
    diskUsage?: number;
    forkCount?: number;
    stargazers?: {totalCount: number};
    primaryLanguage?: {name: string; color: string} | null;
  };
};

export default function Projects() {
  const GithubRepoCard = lazy(() =>
    import("../../components/githubRepoCard/GithubRepoCard")
  );
  const FailedLoading = () => null;
  const renderLoader = () => <Loading />;
  const [repo, setRepo] = useState<PinnedRepoEdge[] | "Error">([]);
  const {isDark} = useContext(StyleContext);

  useEffect(() => {
    fetch("/profile.json")
      .then((result) => {
        if (result.ok) {
          return result.json();
        }
        throw result;
      })
      .then((response) => {
        setRepo(response.data.user.pinnedItems.edges as PinnedRepoEdge[]);
      })
      .catch((error) => {
        console.log(error);
        setRepo("Error");
        console.log(
          "Because of this Error, nothing is shown in place of Projects section. Projects section not configured"
        );
      });
  }, []);

  if (repo !== "Error" && openSource.display) {
    return (
      <Suspense fallback={renderLoader()}>
        <div className="main" id="opensource">
          <h2 className="project-title">Open Source Projects</h2>
          <div className="repo-cards-div-main">
            {repo.map((v) => (
              <GithubRepoCard repo={v} key={v.node.id} isDark={isDark} />
            ))}
          </div>
          <Button
            text={"More Projects"}
            className="project-button"
            href={socialMediaLinks.github}
            newTab={true}
          />
        </div>
      </Suspense>
    );
  }

  return <FailedLoading />;
}
