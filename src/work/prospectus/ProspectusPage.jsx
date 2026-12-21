import WorkPage from "../WorkPage";
import escooter from "./escooter.png";
import prospectus from "./prospectus.pdf";
import sources from "./sources.pdf";

export default function ProspectusPage() {
  const sections = [
    {
      type: "paragraph",
      content:
        "This page is under development. The prospectus can be found below. Further work will be done on both projects in the future, and will be added as a separate section to the work page.",
    },
    {
      type: "pdf",
      src: prospectus,
      title: "A prospectus outlining the future E-Scooter survey project, and explainings its connection to the CommonSR research project.",
    },
    {
      type: "pdf",
      src: sources,
      title: "A list of sources used in the E-Scooter prospectus, specifically related to the sociotechnical part of the work.",
    },
  ];

  return (
    <WorkPage
      title="E-Scooter Prospectus"
      summary="Combining QR codes with device fingerprinting to demonstrate a real-world tracking application."
      image={escooter}
      sections={sections}
    />
  );
}
