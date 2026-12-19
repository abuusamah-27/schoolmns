/**
 * Bulletin Board & Notices Data Configuration
 * -------------------------------------------------------------------------
 * Edit this file to add, update, or remove notices on the homepage.
 * No backend required — changes here appear automatically on index.html.
 *
 * RULE: Only key : value pairs that have a non-empty value are displayed.
 * Any key left as "", null, undefined, or [] will NOT be displayed.
 *
 * Available keys for each object in `notices`:
 *   label        (string) : Top tag / date / category text (e.g. "20th Oct – 15th Dec 2026")
 *   labelIcon    (string) : FontAwesome icon class for label (default: "far fa-calendar-alt")
 *   title        (string) : Main notice heading
 *   url          (string) : Optional URL for the title (external links & PDFs open in a new tab)
 *   description  (string) : Optional short paragraph / summary text
 *   time         (string) : Optional time or criteria line
 *   timeIcon     (string) : FontAwesome icon class for time (default: "far fa-clock")
 *   location     (string) : Optional venue or location line
 *   locationIcon (string) : FontAwesome icon class for location (default: "fas fa-map-marker-alt")
 *   links        (array)  : Optional list of extra action links:
 *                           [{ text: "Link label", url: "page.html", icon: "fas fa-link" }]
 */

window.BULLETIN_DATA = {
    sectionTitle: "Bulletin Board & Notices",
    notices: [
        {
            label: "20th Oct – 15th Dec 2026",
            labelIcon: "far fa-calendar-alt",
            title: "Nursery Admissions (Academic Year 2027–28)",
            url: "admissions.html",
            description: "",
            time: "Age Criteria: 1 July 2023 – 30 June 2024",
            timeIcon: "far fa-clock",
            location: "Online & Campus Tour 21 Nov 2026",
            locationIcon: "fas fa-map-marker-alt",
            links: []
        },
        {
            label: "National Education Policy (NEP) 2020",
            labelIcon: "fab fa-youtube",
            title: "NEP 2020 Explainer Video (English)",
            url: "https://youtu.be/SkASIBpPe70",
            description: "",
            time: "",
            location: "",
            links: [
                {
                    text: "Watch NEP 2020 Video in Marathi",
                    url: "https://youtu.be/ePrlH1doc9U",
                    icon: "fab fa-youtube"
                }
            ]
        },
        {
            label: "Campus Initiatives",
            labelIcon: "fas fa-seedling",
            title: "The Millennium Sustainability Center & ATL",
            url: "sustainability-center.html",
            description: "",
            time: "",
            location: "",
            links: [
                {
                    text: "Explore Atal Tinkering Lab",
                    url: "atal-tinkering-lab.html",
                    icon: "fas fa-robot"
                },
                {
                    text: "Mandatory Public Disclosure",
                    url: "https://s3.dualstack.ap-south-1.amazonaws.com/myshala.com/mandatory-public-disclosure/MDP_Oct2026.pdf",
                    icon: "fas fa-file-pdf"
                }
            ]
        }
    ]
};
