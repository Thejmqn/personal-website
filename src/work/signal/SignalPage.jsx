import WorkPage from "../WorkPage";
import intersection from "./intersection.png";
import report from "./report.pdf";

export default function SignalPage() {
  const sections = [
    {
      type: "paragraph",
      content:
        "This page is under development. The final report can be found below.",
    },
    {
      type: "pdf",
      src: report,
      title: "A report detailing the results and recommendations after using Webster's Method, MAXBAND, and SUMO.",
    }
  ];

  return (
    <WorkPage
      title="Signal Timing and Coordination"
      summary="An example project testing three methods for optimizing a traffic signal on McIntire Road."
      image={intersection}
      sections={sections}
    />
  );
}
