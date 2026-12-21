import WorkPage from "../WorkPage";
import agencies from "./agencies.png";
import presentation from "./presentation.pdf";
import report from "./report.pdf";

export default function CommonSRMVPPage() {
  const sections = [
    {
      type: "paragraph",
      content:
        "This page is under development. The final reports for the MVP of CommonSR, in addition to the example website and API, can be found below. When further work is completed, it will be attached as a separate work page.",
    },
    {
      type: "pdf",
      src: presentation,
      title: "A presentation outlining the purpose and scope of the CommonSR MVP, including the background of service request reporting.",
    },
    {
      type: "pdf",
      src: report,
      title: "The final report documenting the results of an initial test of the CommonSR standard and platform MVP.",
    },
    {
      type: "iframe",
      src: "https://www.servicerequest.org/",
      title: "CommonSR Effectiveness Tests",
      caption: "As documented in the report, three LLM-generated visualizations testing the effectiveness of the CommonSR API.",
    },
    {
      type: "iframe",
      src: "https://api.servicerequest.org/san-francisco?limit=50",
      title: "CommonSR Example API Endpoint",
      caption: "An example CommonSR endpoint, with standardized live 311 data from San Francisco.",
    },
  ];

  return (
    <WorkPage
      title="CommonSR API MVP for Service Requests"
      summary="A standardized format and platform for service requests, allowing for easier integration of 311 data into other applications."
      image={agencies}
      sections={sections}
    />
  );
}
