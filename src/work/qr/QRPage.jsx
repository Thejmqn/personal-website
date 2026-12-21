import WorkPage from "../WorkPage";
import cover from "./maintenance.jpg";
import description from "./description.pdf";
import codes from "./codes.pdf";
import presentation from "./presentation.pdf";

export default function QRPage() {
  const sections = [
    {
      type: "paragraph",
      content:
        "This page is under development. The final reports can be found below.",
    },
    {
      type: "pdf",
      src: presentation,
      title: "A presentation demonstrating the QR Code Fingerprinting project.",
    },
    {
      type: "pdf",
      src: description,
      title: "Information on how to use the QR code tracker.",
    },
    {
      type: "iframe",
      src: "https://qr.servicerequest.org/",
      title: "QR Code Fingerprinting Demo",
      caption: "A live demonstration of the QR Code Fingerprinting application.",
    },
  ];

  return (
    <WorkPage
      title="QR Code Fingerprinting"
      summary="Combining QR codes with device fingerprinting to demonstrate a real-world tracking application."
      image={cover}
      sections={sections}
    />
  );
}
