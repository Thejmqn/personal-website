import bagel from "./codes/bagel.jpg";
import ghost from "./ghosts/ghosts.jpg";
import stormwater from "./ohill/stormwater.jpg";
import phishing from "./domains/phishing.jpg";
import silverball from "./pinball/silverball.jpg";
import delta from "./buildings/delta.png";
import maintenance from "./qr/maintenance.jpg";
import reduction from "./bank/reduction.png";
import comparison from "./bsharp/comparison.png";
import poster from "./pbp/poster.png";
import nvidia from "./nvidia/nvidia.png";
import mafia from "./mafia/mafia.png";
import bank from "./bank/reduction.png";
import telecom from "./telecom/telecom.png";
import mpr from "./cavs/mpr.png";
import agencies from "./commonsrmvp/agencies.png";
import escooter from "./prospectus/escooter.png";
import intersection from "./signal/intersection.png";
import CodesPage from "./codes/CodesPage";
import SmartBuildingsPage from "./buildings/SmartBuildingsPage";
import GhostsPage from "./ghosts/GhostsPage";
import OHillPage from "./ohill/OHillPage";
import DomainsPage from "./domains/DomainsPage";
import PinballPage from "./pinball/PinballPage";
import NvidiaPage from "./nvidia/NvidiaPage";
import BusinessPlanPage from "./pbp/BusinessPlanPage";
import BSharpPage from "./bsharp/BSharpPage";
import TelecomPage from "./telecom/TelecomPage";
import BankPage from "./bank/BankPage";
import MafiaPage from "./mafia/MafiaPage";
import QRPage from "./qr/QRPage";
import CAVPage from "./cavs/CAVPage";
import ProspectusPage from "./prospectus/ProspectusPage";
import CommonSRMVPPage from "./commonsrmvp/CommonSRMVPPage";
import SignalPage from "./signal/SignalPage";

const work_list = [
  {
    id: "smart-buildings",
    title: "Smart Buildings Research",
    summary: "Research paper on the effects of meeting type on environmental conditions in buildings.",
    image: delta,
    link: "smart",
    element: <SmartBuildingsPage />
  },
  {
    id: "qr-codes",
    title: "QR Code Fingerprinting",
    summary: "Combining QR codes with device fingerprinting to demonstrate a real-world tracking application.",
    image: maintenance,
    link: "qr",
    element: <QRPage />
  },
  {
    id: "common-sr-mvp",
    title: "CommonSR API MVP for Service Requests",
    summary: "An MVP example demonstrating a standardized format and API for municipal service requests.",
    image: agencies,
    link: "commonsrmvp",
    element: <CommonSRMVPPage />
  },
  {
    id: "uva-codes",
    title: "UVA Codes",
    summary: "Created by request for a friend, a full-stack webapp to track order codes.",
    image: bagel,
    link: "codes",
    element: <CodesPage />
  },
  {
    id: "ghosts-on-grounds",
    title: "Ghosts on Grounds",
    summary: "A website for a ghost tour at the University.",
    image: ghost,
    link: "ghosts",
    element: <GhostsPage />
  },
  {
    id: "civil-field",
    title: "Civil Redesign",
    summary: "Stormwater management and grading for a new project on a field.",
    image: stormwater,
    link: "ohill",
    element: <OHillPage />
  },
  {
    id: "domains",
    title: "Domain Trickery",
    summary: "Experimenting with web domains and the dangers of certain TLDs.",
    image: phishing,
    link: "domains",
    element: <DomainsPage />
  },
  {
    id: "cavs",
    title: "Connected and Autonomous Vehicles",
    summary: "Discussing the effectiveness of cruise control for Connected and Autonomous Vehicle (CAVs).",
    image: mpr,
    link: "cavs",
    element: <CAVPage />
  },
  {
    id: "pinball",
    title: "The Pinball Wizard",
    summary: "Brief essays on the material composition of various parts of the pinball machine.",
    image: silverball,
    link: "pinball",
    element: <PinballPage />
  },
  {
    id: "nvidia",
    title: "Nvidia and OpenAI",
    summary: "A collection of short essays I wrote on OpenAI and Nvidia just before AI became mainstream.",
    image: nvidia,
    link: "nvidia",
    element: <NvidiaPage />
  },
  {
    id: "education",
    title: "New Educational Building",
    summary: "A fully complete business plan proposing a new educational building on the UVA Grounds.",
    image: poster,
    link: "education",
    element: <BusinessPlanPage />
  },
  {
    id: "bsharp",
    title: "B-Sharp Enterprise",
    summary: "A business pitch and frontend prototype for a suite of music education software products.",
    image: comparison,
    link: "bsharp",
    element: <BSharpPage />
  },
  {
    id: "mafia",
    title: "Chat-Room Mafia",
    summary: "A simple chatroom game inspired by the classic social deduction game Mafia.",
    image: mafia,
    link: "mafia",
    element: <MafiaPage />
  },
  {
    id: "bank",
    title: "Bank Computing Costs",
    summary: "Analysis of inefficiencies in the compute and energy efficiency of various banking systems.",
    image: bank,
    link: "bank",
    element: <BankPage />
  },
  {
    id: "signal",
    title: "Signal Timing and Coordination",
    summary: "An example project testing three methods for optimizing a traffic signal on McIntire Road.",
    image: intersection,
    link: "signal",
    element: <SignalPage />
  },
  {
    id: "prospectus",
    title: "E-Scooter Prospectus",
    summary: "A prospectus outlining the future E-Scooter survey project, to document public perception of E-Scooter policies.",
    image: escooter,
    link: "prospectus",
    element: <ProspectusPage />
  },
  {
    id: "telecom",
    title: "The Rise of T-Mobile",
    summary: "A business analysis of the telecom industry and the surprising rise of T-Mobile.",
    image: telecom,
    link: "telecom",
    element: <TelecomPage />
  },
];

export default work_list;
