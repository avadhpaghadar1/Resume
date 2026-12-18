import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

it("shows the resume summary in the hero and a download link", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);

  expect(div.textContent).toContain(
    "Software Engineer with 3+ years of development experience across internship and professional roles"
  );
  expect(div.querySelector("#professional-summary-title")).toBeNull();
  expect(div.textContent).not.toContain("Languages: English, Hindi, Gujarati");
  expect(div.textContent).toContain(
    "Designing maintainable backend and full-stack applications"
  );
  expect(div.textContent).not.toContain("Programming — Python");

  const resumeLink = div.querySelector(
    'a[href="./Avadh_Paghadar_AI_Engineering.pdf"]'
  );
  expect(resumeLink).not.toBeNull();
  expect(resumeLink.textContent).toBe("Download Resume");

  ReactDOM.unmountComponentAtNode(div);
});
