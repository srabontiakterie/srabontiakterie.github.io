// Everything in the Leadership part: words and pictures, in the order they appear.
// To add a picture, put the file in the photos folder and copy a line that starts with { "file".
// w and h are the width and height of the picture.
// size makes the pictures of an entry larger or smaller, and center puts them in the middle.
const PORTRAIT = "photos/portrait.jpg";
// Pictures in Project, Professional Experience, Industrial Exposure, Entrepreneurial Journey, Awards and Skills
const WORK = {
  tractor: [{"file": "photos/tractor-left.jpg", "w": 912, "h": 730, "alt": "Tractor assembly in SolidWorks, seen from the front left"}, {"file": "photos/tractor-right.jpg", "w": 862, "h": 700, "alt": "Tractor assembly in SolidWorks, seen from the front right"}],
  details: [{"file": "photos/workstation-render.jpg", "w": 1278, "h": 1400, "alt": "Colour render"}, {"file": "photos/workstation-upper-left.jpg", "w": 660, "h": 832, "alt": "Upper tilted view, from the left"}, {"file": "photos/workstation-upper-right.jpg", "w": 543, "h": 836, "alt": "Upper tilted view, from the right"}, {"file": "photos/workstation-front.jpg", "w": 493, "h": 821, "alt": "Front view"}, {"file": "photos/workstation-left-tilted.jpg", "w": 589, "h": 800, "alt": "Left tilted view"}, {"file": "photos/workstation-right-tilted.jpg", "w": 568, "h": 819, "alt": "Right tilted view"}, {"file": "photos/workstation-right-side.jpg", "w": 654, "h": 822, "alt": "Right side view"}, {"file": "photos/workstation-top.jpg", "w": 607, "h": 687, "alt": "Top view"}, {"file": "photos/workstation-model.jpg", "w": 912, "h": 1400, "alt": "3D printed prototype"}],
  plan: [{"file": "photos/autocad-plan.jpg", "w": 1401, "h": 443, "alt": "AutoCAD layout of a common room with the lights, windows and air conditioners marked"}],
  craft: [{"file": "photos/srabons-craft.jpg", "w": 1179, "h": 1155, "alt": "Srabon’s Craft logo: a paint palette and brushes, “Handmade with love”, est. 2023"}],
  pcb: [{"file": "photos/pcb-room.jpg", "w": 1179, "h": 837, "alt": "PCB workstation room with three workstations, rendered in SolidWorks"}, {"file": "photos/pcb-front.jpg", "w": 1179, "h": 610, "alt": "Front view of the PCB workstations"}],
  tool: [{"file": "photos/digging-tool.jpg", "w": 822, "h": 1651, "alt": "Hand tool design poster: Ergonomic Soil Digging Tool"}],
  grant: [{"file": "photos/grant-notice.jpg", "w": 973, "h": 1400, "alt": "AUST notice of the projects awarded in the 3rd round of the Student Research Grant"}, {"file": "photos/grant-list.jpg", "w": 1009, "h": 1400, "alt": "List of awarded projects, with the cold-storage study marked in red"}],
  iscea: [{"file": "photos/iscea-winners.jpg", "w": 1101, "h": 1400, "alt": "ISCEA Prize 2026 list of teams that won the 70% scholarship"}],
  showcase: [{"file": "photos/showcase-srabonti.jpg", "w": 1002, "h": 1363, "alt": "Srabonti with the trophy and the Portable Medical Workstation"}, {"file": "photos/showcase-award.jpg", "w": 967, "h": 949, "alt": "The team receiving the 1st runner-up trophy"}, {"file": "photos/showcase-trophy.jpg", "w": 927, "h": 1400, "alt": "The 1st runner-up trophy from IPE Product Showcasing"}],
  project: [{"file": "photos/project-prototype.jpg", "w": 1094, "h": 1400, "alt": "The Portable Medical Workstation prototype beside its project banner"}],
  internship: [{"file": "photos/internship-letter.jpg", "w": 1050, "h": 1400, "alt": "Internship offer letter from Metaphor Engineers"}],
  trainee: [{"file": "photos/trainee-pran.jpg", "w": 1034, "h": 1400, "alt": "Srabonti at PRAN Dairy Ltd in Palash, Narshingdi"}],
  exposure: [{"file": "photos/akij-srabonti.jpg", "w": 1015, "h": 1365, "alt": "Srabonti in a safety vest and helmet at the Akij Cement plant"}, {"file": "photos/akij-group.jpg", "w": 1081, "h": 757, "alt": "The industrial attachment group in helmets and vests at Akij Poly Fibre"}]
};
const LEADERSHIP = [
 {
  "id": "ieom",
  "title": "IEOM Society AUST Student Chapter",
  "org": "Joint Secretary",
  "when": "Oct 2023 to present",
  "tone": "sky",
  "portrait": { "file": "photos/joint-secretary.jpg", "w": 1113, "h": 1117, "alt": "IEOM Society announcement introducing Srabonti as Joint Secretary, Panel 12" },
  "groups": [
   {
    "id": "competitions",
    "name": "Competitions",
    "items": [
     {
      "title": "InnovaTrix 2.0",
      "role": "Joint Secretary",
      "text": "Organised the national level competition InnovaTrix 2.0 as a Joint Secretary. It featured three competitive segments: TrixSOLVE (a business case competition), TrixSHOW (a project showcasing competition) and TrixCAD (a CAD drawing competition), challenging participants to showcase their problem-solving abilities and technical expertise.",
      "photos": [
       { "file": "photos/innovatrix-team.jpg", "w": 1500, "h": 901, "alt": "The InnovaTrix 2.0 organisers and guests on stage" },
       { "file": "photos/innovatrix-srabonti.jpg", "w": 1088, "h": 1111, "alt": "Srabonti in front of the InnovaTrix 2.0 screen" },
       { "file": "photos/innovatrix-badge.jpg", "w": 960, "h": 1300, "alt": "Srabonti’s InnovaTrix 2.0 badge and walkie-talkie" }
      ]
     },
     {
      "title": "Research Symposium 2.0",
      "role": "Director, Communication and Membership Department",
      "text": "Served as the Director of the Communication and Membership Department at Research Symposium 2.0, organized by the IEOM Society AUST Student Chapter. The symposium featured two competitive segments, Poster Presentation and Static Pitch (PPT Presentation), where participants presented their research findings, innovative concepts and problem-solving approaches.",
      "photos": [
       { "file": "photos/symposium-team.jpg", "w": 1080, "h": 714, "alt": "The Research Symposium 2.0 organisers and guests on stage" },
       { "file": "photos/symposium-srabonti.jpg", "w": 1013, "h": 1300, "alt": "Srabonti at Research Symposium 2.0" },
       { "file": "photos/symposium-hall.jpg", "w": 1092, "h": 574, "alt": "The Research Symposium 2.0 hall before the event" },
       { "file": "photos/symposium-badge.jpg", "w": 962, "h": 1300, "alt": "Srabonti’s Research Symposium 2.0 badge" }
      ]
     },
     {
      "title": "Protege 2.0",
      "role": "Assistant Director, Branding & Promotion Team",
      "text": "Served as the Assistant Director of the Branding & Promotion Team at Protege 2.0, a mentorship program designed to foster learning and professional development. Contributed to mentor-mentee coordination, promotional activities and session execution to ensure smooth program operations and participant engagement.",
      "photos": [
       { "file": "photos/protege-team.jpg", "w": 1280, "h": 720, "alt": "The Protege 2.0 team at their desk" }
      ]
     },
     {
      "title": "Base Camp",
      "role": "Junior Executive, Branding & Promotion Team",
      "text": "Served as a Junior Executive of the Branding & Promotion Team at Base Camp, an intra-university competition featuring two competitive segments. Contributed to promotional campaigns, branding initiatives and communication efforts to enhance event visibility and audience engagement.",
      "photos": [
       { "file": "photos/basecamp-team.jpg", "w": 1280, "h": 853, "alt": "The Base Camp organisers and guests on stage" },
       { "file": "photos/basecamp-srabonti.jpg", "w": 1159, "h": 848, "alt": "Srabonti in front of the Base Camp stage" }
      ]
     }
    ]
   },
   {
    "id": "talks",
    "name": "Seminars, Webinars & Roadshow",
    "parts": [
     {
      "name": "Seminars",
      "items": [
       {
        "title": "Enterprise Efficiency: Odoo ERP for Resilience",
        "text": "25 January 2026",
        "photos": [
         { "file": "photos/odoo-group.jpg", "w": 1055, "h": 642, "alt": "Speakers and organisers at the Odoo ERP seminar" },
         { "file": "photos/odoo-poster.jpg", "w": 1280, "h": 1280, "alt": "Poster for the Odoo ERP seminar" }
        ]
       },
       {
        "title": "Engineering Boundaries: Sustainable Entrepreneurship, Innovation & Global Leadership",
        "center": true,
        "photos": [
         { "file": "photos/boundaries-podium.jpg", "w": 1113, "h": 1203, "alt": "A speaker at the AUST podium during the seminar" },
         { "file": "photos/boundaries-group.jpg", "w": 1143, "h": 426, "alt": "Guests and participants of the Engineering Boundaries seminar" }
        ]
       },
       {
        "title": "The Power of Patterns: Unlocking Insights with Data",
        "size": 265,
        "text": "20 August 2025. Guest speaker: Rashed Noman, Country Director, Augmedix Bangladesh",
        "photos": [
         { "file": "photos/patterns-poster.jpg", "w": 1200, "h": 1200, "alt": "Poster for The Power of Patterns seminar" }
        ]
       }
      ]
     },
     {
      "name": "Webinars",
      "items": [
       {
        "title": "Beyond the Books: Unleashing Your Research with Enayet Chowdhury",
        "size": 205,
        "text": "Part of Research Symposium 2.0",
        "photos": [
         { "file": "photos/beyond-books-poster.jpg", "w": 1280, "h": 1280, "alt": "Poster for the Beyond the Books webinar" }
        ]
       },
       {
        "title": "Interview Skills: A Mentorship Session with Abu Usuf Md. Rashedul Amin",
        "size": 205,
        "text": "Part of Protege 2.0",
        "photos": [
         { "file": "photos/interview-poster.jpg", "w": 1280, "h": 1280, "alt": "Poster for the Interview Skills mentorship session" }
        ]
       }
      ]
     },
     {
      "name": "Roadshows",
      "items": [
       {
        "title": "JTI Global Recruitment Challenge: Fast Forward Your Future! (Make It Bright 2026)",
        "center": true,
        "text": "MIB 2026 Roadshow, held online",
        "photos": [
         { "file": "photos/jti-poster.jpg", "w": 1300, "h": 1300, "alt": "Poster for the Make It Bright 2026 roadshow" },
         { "file": "photos/jti-slide.jpg", "w": 1500, "h": 844, "alt": "The JTI Global Recruitment Challenge session with its participants" },
         { "file": "photos/jti-speakers.jpg", "w": 1500, "h": 844, "alt": "The speakers and meeting chat during the online session" }
        ]
       },
       {
        "title": "Grameenphone FutureMakers 2026: Prompt Your Future",
        "text": "Campus roadshow at AUST",
        "photos": [
         { "file": "photos/futuremakers-poster.jpg", "w": 1300, "h": 1300, "alt": "Poster for the FutureMakers 2026 roadshow" },
         { "file": "photos/futuremakers-group.jpg", "w": 1089, "h": 599, "alt": "Guests and organisers at the FutureMakers roadshow" }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ambassador",
  "title": "Campus Ambassador",
  "tone": "white",
  "groups": [
   {
    "name": "",
    "items": [
     {
      "title": "Coca-Cola CCI Bangladesh",
      "role": "Next Talent Campus Ambassador, Jul 2026 to present",
      "text": "Served as a Campus Ambassador for Coca-Cola CCI Bangladesh, represented the organization on campus and supported brand engagement, student outreach and promotional initiatives.",
      "photos": [
       { "file": "photos/cocacola-poster.jpg", "w": 1109, "h": 1122, "alt": "Coca-Cola CCI campus ambassador announcement for Srabonti Akter" },
       { "file": "photos/cocacola-srabonti.jpg", "w": 970, "h": 1300, "alt": "Srabonti holding a CCI Bangladesh sign" },
       { "file": "photos/cocacola-group.jpg", "w": 1107, "h": 643, "alt": "Campus ambassadors with the CCI team" },
       { "file": "photos/cocacola-table.jpg", "w": 1123, "h": 1009, "alt": "Campus ambassadors around the table at the CCI office" },
       { "file": "photos/cocacola-gift.jpg", "w": 1063, "h": 1085, "alt": "Srabonti receiving a gift bag from the CCI team" }
      ]
     },
     {
      "title": "GearON",
      "role": "Campus Ambassador, May 2026 to present",
      "text": "Served as a Campus Ambassador for GearON, supported brand promotion, campaign execution and on-campus activation initiatives. Represented the brand on campus and facilitated student engagement and outreach.",
      "photos": [
       { "file": "photos/gearon-selfie.jpg", "w": 1082, "h": 805, "alt": "The GearON campus ambassadors in a group selfie" },
       { "file": "photos/gearon-group.jpg", "w": 1095, "h": 789, "alt": "The GearON team and ambassadors with a cake" },
       { "file": "photos/gearon-cake.jpg", "w": 1094, "h": 795, "alt": "Cake for the first batch of GearON campus ambassadors" },
       { "file": "photos/gearon-welcome.jpg", "w": 986, "h": 1300, "alt": "GearON welcome screen and gift bags" }
      ]
     },
     {
      "title": "InfoGram",
      "size": 265,
      "role": "Campus Ambassador",
      "text": "Served as a Campus Ambassador for InfoGram, contributing to content collection by gathering and sharing bite-sized news and updates. Helped promote the platform among university students and increase campus engagement.",
      "photos": [
       { "file": "photos/infogram-poster.jpg", "w": 1300, "h": 1300, "alt": "Announcement of Srabonti joining InfoGram as campus ambassador" }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "she",
  "title": "Grameenphone Platform SHE Mentee",
  "tone": "sky",
  "groups": [
   {
    "name": "",
    "items": [
     {
      "title": "Platform SHE 7.0",
      "role": "Mentee, Jun 2026 to present",
      "text": "Selected as a mentee for Platform SHE 7.0, a competitive women’s leadership mentorship program initiated by Grameenphone. The program aims to empower aspiring women leaders through structured mentorship, professional development, and practical learning experiences. It provides opportunities to gain insights from experienced mentors, strengthen leadership and communication skills, expand professional networks, and develop the confidence to create meaningful impact in professional and social environments.",
      "photos": [
       { "file": "photos/she-screen.jpg", "w": 1110, "h": 809, "alt": "The Platform SHE welcome screen showing the new mentees" },
       { "file": "photos/she-stage.jpg", "w": 782, "h": 1300, "alt": "Srabonti speaking on stage at the Platform SHE event" },
       { "file": "photos/she-gift.jpg", "w": 1044, "h": 1269, "alt": "A Grameenphone “Creating Future Together” box in front of the Platform SHE screen" },
       { "file": "photos/she-selfie.jpg", "w": 1104, "h": 826, "alt": "Srabonti with fellow Platform SHE mentees outside Grameenphone" },
       { "file": "photos/she-srabonti.jpg", "w": 1072, "h": 1227, "alt": "Srabonti outside the Grameenphone building" }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "college",
  "title": "College Extracurricular Activities",
  "tone": "white",
  "groups": [
   {
    "name": "",
    "items": [
     {
      "title": "Club Officer",
      "role": "Holy Cross College Sports & Science Club, 2019–2020",
      "text": "Served as a Chief Food Secretary at 17th Inter-College Science Festival organised by Holy Cross College Science Club. Contributed to organizing Annual Sports 2019 as a club officer and editing the college magazine “Kendrika,” demonstrating leadership, event management, and teamwork skills.",
      "photos": [
       { "file": "photos/holycross-plaque.jpg", "w": 1059, "h": 1300, "alt": "Plaque from the Holy Cross College 17th Inter College Science Festival" }
      ]
     }
    ]
   }
  ]
 }
];
