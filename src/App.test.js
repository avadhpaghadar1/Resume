import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

it("shows the resume summary, languages, and download link", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);

  expect(div.textContent).toContain("Professional Summary");
  expect(div.textContent).toContain("machine-learning fundamentals");
  expect(div.textContent).toContain("Languages: English, Hindi, Gujarati");

  const resumeLink = div.querySelector(
    'a[href="./Avadh_Paghadar_AI_Engineering.pdf"]'
  );
  expect(resumeLink).not.toBeNull();
  expect(resumeLink.textContent).toBe("Download Resume");

  ReactDOM.unmountComponentAtNode(div);
});
