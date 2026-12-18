import React from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting, professionalSummary } from "../../portfolio";
import { Fade } from "react-reveal";
import FeelingProud from "./FeelingProud";

export default function Greeting(props) {
  const theme = props.theme;
  return (
    <Fade bottom duration={2000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1 className="greeting-text" style={{ color: theme.text }}>
                {greeting.title}
              </h1>
              {greeting.nickname && (
                <h2 className="greeting-nickname" style={{ color: theme.text }}>
                  ( {greeting.nickname} )
                </h2>
              )}
              <p
                className="greeting-text-p subTitle"
                style={{ color: theme.secondaryText }}
              >
                {greeting.subTitle}
              </p>
              <SocialMedia theme={theme} />
              <div className="button-greeting-div">
                <Button
                  text="Download Resume"
                  newTab={true}
                  href={greeting.resumeLink}
                  theme={theme}
                />
              </div>
              {greeting.portfolio_repository && (
                <div className="portfolio-repo-btn-div">
                  <Button
                    text="⭐ Star Me On Github"
                    newTab={true}
                    href={greeting.portfolio_repository}
                    theme={theme}
                    className="portfolio-repo-btn"
                  />
                </div>
              )}
            </div>
          </div>
          <div className="greeting-image-div">
            {/* <img
							alt="saad sitting on table"
							src={require("../../assets/images/feelingProud.svg")}
						></img> */}
            <FeelingProud theme={theme} />
          </div>
        </div>
        <section
          className="professional-summary"
          aria-labelledby="professional-summary-title"
        >
          <h2
            id="professional-summary-title"
            className="professional-summary-title"
            style={{ color: theme.text }}
          >
            {professionalSummary.title}
          </h2>
          <p
            className="professional-summary-text"
            style={{ color: theme.secondaryText }}
          >
            {professionalSummary.description}
          </p>
          <p
            className="professional-summary-languages"
            style={{ color: theme.secondaryText }}
          >
            <strong>Languages:</strong>{" "}
            {professionalSummary.languages.join(", ")}
          </p>
        </section>
      </div>
    </Fade>
  );
}
