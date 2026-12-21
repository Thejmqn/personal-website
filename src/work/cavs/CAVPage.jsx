import WorkPage from "../WorkPage";
import mpr from "./mpr.png";
import report from "./report.pdf";
import presentation from "./presentation.pdf";

export default function CAVPage() {
  const sections = [
    {
      type: "paragraph",
      content:
        "This page is under development. The final reports can be found below.",
    },
    {
      type: "pdf",
      src: presentation,
      title: "Summary presentation of the key findings from the report below.",
    },
    {
      type: "pdf",
      src: report,
      title: "Analyzing the effectiveness of three novel forms of cruise control for CAVs based on the AV market penetration rate.",
    },
  ];

  return (
    <WorkPage
      title="Connected and Autonomous Vehicles"
      summary="Discussing the effectiveness of three types of cruise control for Connected and Autonomous Vehicle (CAVs)."
      image={mpr}
      sections={sections}
    />
  );
}
