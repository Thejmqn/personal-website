import joe from "./0/joe.jpg";
import Note0 from "./0/note0";
import leo from "./1/leo_xiv.jpg";
import game from "./2/long_game.jpg";
import statue from "./3/statue.jpg"
import anthem from "./4/game.jpg";
import cover from "./5/cover.jpg";
import sudley from "./6/traffic.jpg";
import tech from "./7/tech.jpg";
import tunnel from "./8/tunnel.jpg";
import reading from "./9/reading.jpg";
import stanford from "./10/stanford.jpg";
import bus from "./11/bus.jpg";
import darden from "./12/darden.jpg";
import stretch from "./13/storm.jpg";
import army from "./14/2-armies.jpg";
import gatsby from "./15/gatsby.jpg";
import districts from "./16/districts.jpg";
import trophy from "./17/trophy.jpg";
import vissim from "./18/vissim.jpg";
import national from "./19/national.jpg";
import rio from "./20/rio.jpg";
import fork from "./21/fork.jpg";
import ineligible from "./22/ineligible.jpg";
import menu from "./23/menu.jpg";
import Note1 from "./1/note1";
import Note2 from "./2/Note2";
import Note3 from "./3/note3";
import Note4 from "./4/note4";
import Note5 from "./5/note5";
import Note6 from "./6/note6";
import Note7 from "./7/note7";
import Note8 from "./8/note8";
import Note9 from "./9/note9";
import Note10 from "./10/note10";
import Note11 from "./11/note11";
import Note12 from "./12/note12";
import Note13 from "./13/Note13";
import Note14 from "./14/Note14";
import Note15 from "./15/Note15";
import Note16 from "./16/Note16";
import Note17 from "./17/Note17";
import Note18 from "./18/Note18";
import Note19 from "./19/Note19";
import Note20 from "./20/Note20";
import Note21 from "./21/Note21";
import Note22 from "./22/Note22";
import Note23 from "./23/Note23";

const notes_list = [
    {
      title: "What's the Deal with Joe Moran?",
      preview: "A brief explantation into the purpose of me writing all of this, and how I (hope to) continue doing so in the future. Also, what's the deal with airline food?",
      image: joe,
      link: "intro",
      date: "May 18th, 2025",
      element: <Note0 />,
      featured: false,
      tags: ["Personal", "Misc"]
    },
    {
      title: "Does the Pope have to pay taxes?",
      preview: "The first American Pope has to deal with some truly American problems. The most notable of them all is that Uncle Sam may be coming for his pocketbook.",
      image: leo, // https://commons.wikimedia.org/wiki/File:Pope_Leo_XIV_4.png
      link: "pope",
      date: "June 1st, 2025",
      element: <Note1 />,
      featured: false,
      tags: ["Politics"]
    },
    {
      title: "What's the most boring baseball game of all time?",
      preview: "Last week I was at a really boring baseball game. But was it the most boring MLB game ever?",
      image: game,
      link: "baseball",
      date: "June 15th, 2025",
      element: <Note2 />,
      featured: true,
      tags: ["Sports", "Technology"]
    },
    {
      title: "The Jim Ryan situation is crazy...",
      preview: "President Ryan of UVA has been ousted. There is one question to ask: WWJD? (What Would Jefferson Do?)",
      image: statue,
      link: "jim",
      date: "June 29th, 2025",
      element: <Note3 />,
      featured: false,
      tags: ["UVA", "Politics"]
    },
    {
      title: "The Star-Spangled Banner is Boring",
      preview: "Is the Star-Spangled Banner really the best America can do? Exploring the topic and some possible alternatives.",
      image: anthem,
      link: "anthem",
      date: "July 13th, 2025",
      element: <Note4 />,
      featured: false,
      tags: ["Politics", "Music"]
    },
    {
      title: "Two Covers and an Album",
      preview: "Comparing and contrasting three performances I have seen over the past months in genres about as far apart as possible.",
      image: cover,
      link: "concert",
      date: "July 27th, 2025",
      element: <Note5 />,
      featured: false,
      tags: ["Personal", "Music"]
    },
    {
      title: "The Pride of Prince William",
      preview: "An tour and review of Sudley Road, a road riding through the heart of Prince William County. What's in store for the future of Sudley?",
      image: sudley,
      link: "sudley",
      date: "August 10th, 2025",
      element: <Note6 />,
      featured: false,
      tags: ["Engineering", "Video"]
    },
    {
      title: "Tony Elliott's Big Bet",
      preview: "It's Bowl or Bust for Tony Elliott and UVA Football. Let's estimate the chance of victory for every UVA Football game this season.",
      image: tech,
      link: "elliott",
      date: "August 24th, 2025",
      element: <Note7 />,
      featured: false,
      tags: ["UVA", "Sports"]
    },
    {
      title: "Winning the Rat Race",
      preview: "Many people describe life as a never-ending \"rat-race\". So how, as a rat, do you win this race? Tunnels, of course.",
      image: tunnel,
      link: "tunnel",
      date: "September 14th, 2025",
      element: <Note8 />,
      featured: false,
      tags: ["UVA", "Video", "Misc"]
    },
    {
      title: "A Letter to Noone",
      preview: "How much of what is written is actually read? I publish some of my most boring and bureaucratic papers I have written this semester.",
      image: reading,
      link: "letter",
      date: "October 5th, 2025",
      element: <Note9 />,
      featured: false,
      tags: ["UVA", "Engineering", "Misc"]
    },
    {
      title: "Building Band Better",
      preview: "Examining the process through which an FBS Power 4 marching band, of which I am a member, prepares for a football game in one week.",
      image: stanford,
      link: "band",
      date: "November 2nd, 2025",
      element: <Note10 />,
      featured: false,
      tags: ["UVA", "Music", "Personal", "Video"]
    },
    {
      title: "Revenge of the Subsystem",
      preview: "Appreciating and hating the subsystems that make up the \"system\" of life. How many things do we never notice until they break down?",
      image: bus,
      link: "subsystem",
      date: "November 23rd, 2025",
      element: <Note11 />,
      featured: true,
      tags: ["Technology", "UVA"]
    },
    {
      title: "When McKinsey Comes to U",
      preview: "As expected, the consultants are the ones in charge at the University. I'll share my work from this semester so I don't get laid off.",
      image: darden,
      link: "mckinsey",
      date: "December 21st, 2025",
      element: <Note12 />,
      featured: false,
      tags: ["UVA", "Politics"]
    },
    {
      title: "March of the Cardiac Cavs",
      preview: "Marching band perspective and highlights from the winningest season in Virginia football history, and how it happened.",
      image: stretch,
      link: "march",
      date: "January 25th, 2026",
      element: <Note13 />,
      featured: false,
      tags: ["UVA", "Music", "Video", "Personal"]
    },
    {
      title: "Has the General Arrived?",
      preview: "How does a classic computer networking problem relate to sports team tanking and a common texting conundrum?",
      image: army,
      link: "texting",
      date: "February 22nd, 2026",
      element: <Note14 />,
      featured: true,
      tags: ["Technology", "Sports", "Engineering"]
    },
    {
      title: "Gatsby, Jordan and Kim",
      preview: "When does the main character differ from the protagonist? Is the legendary Andrew Kim the ultimate main character?",
      image: gatsby,
      link: "kim",
      date: "April 19th, 2026",
      element: <Note15 />,
      featured: true,
      tags: ["UVA", "Personal", "Sports", "Video"]
    },
    {
      title: "The Dual-District Dilemma",
      preview: "The nationwide redistricting battle overlooks the fact that the existence of districts creates an inherent problem.",
      image: districts,
      link: "redistricting",
      date: "May 24th, 2026",
      element: <Note16 />,
      featured: false,
      tags: ["Politics"]
    },
    {
      title: "Run Like a Data Center",
      preview: "The world-famous Data Center 4.99999K returns to Ashburn, Virginia for the fourth-ever time. Welcome to Data Center Alley.",
      image: trophy,
      link: "datacenter",
      date: "June 7th, 2026",
      element: <Note17 />,
      featured: false,
      tags: ["Personal", "Video", "Misc"]
    },
    {
      title: "A Moment on Mooreview",
      preview: "Exploring the history and design of a seemingly mundane intersection while creating a simulation with a new tool.",
      image: vissim,
      link: "traffic",
      date: "June 28th, 2026",
      element: <Note18 />,
      featured: false,
      tags: ["Engineering"]
    },
    {
      title: "A National Team",
      preview: "The Washington National's historic choking and some surprising national teams highlight an above-average sports summer.",
      image: national,
      link: "national",
      date: "July 19th, 2026",
      element: <Note19 />,
      featured: false,
      tags: ["Sports", "Technology"]
    },
    {
      title: "As We Remembered Rio",
      preview: "What's in a name? Rio Road (pronounced Rye-O) provides insight into how names can be both surprising and deceiving.",
      image: rio,
      link: "rio",
      date: "August 9th, 2026",
      element: <Note20 />,
      featured: false,
      tags: ["Misc"]
    },
    {
      title: "Fork in the Gridiron",
      preview: "Tony Elliott and UVA football stand at the proverbial \"fork in the road.\" Let's analyze the 2026 UVA football schedule.",
      image: fork,
      link: "gridiron",
      date: "August 23rd, 2026",
      element: <Note21 />,
      featured: false,
      tags: ["UVA", "Sports"]
    },
    {
      title: "Eligible Until Proven Guilty",
      preview: "UVA's history of eligibility disputes follows a trend of questions over participation across many unexpected fields. ",
      image: ineligible,
      link: "ineligible",
      date: "October 25th, 2026",
      element: <Note22 />,
      featured: false,
      tags: ["UVA", "Sports", "Politics", "Music"]
    },
    {
      title: "A Dinner at El Pareto",
      preview: "A Mexican restaurant's menu has options that are seem objectively better than others. Where else can we find this phenomenon?",
      image: menu,
      link: "pareto",
      date: "December 20th, 2026",
      element: <Note23 />,
      featured: true,
      tags: ["Technology", "Sports", "Personal", "Misc"]
    }
];

export default notes_list;
