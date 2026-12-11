/*
  PROJECTS — edit this list to add, change, or reorder projects on the site.
  Newest or best project first. Copy one block, paste it, and change the values.

  Fields (only title and summary are required):
    title      Project name
    status     "Live", "In progress", or "Complete"
    dates      e.g. "Jul 2026 – now"
    summary    One or two sentences (shown larger)
    description  Optional list of paragraphs explaining the project
    features   List of [what, detail] pairs shown as rows
    note       Optional small line under the features
    tech       List of tools / languages (shown as tags)
    techDetails  Optional list of [area, details] rows shown as a grid
    links      List of { label, url } — the first one is the main (dark) button
    shots      Up to 3 screenshots { src, label, alt } — put images in /assets
    caseStudy  Optional link to a longer write-up page, e.g. "projects/marks.html"
*/
window.PROJECTS = [
  {
    title: "Marks Investment Analytics",
    status: "Live",
    dates: "Jul 2026 – now",
    description: [
      "Visitors can look up any stock, ETF, or mutual fund, build a portfolio and backtest it on real historical prices, and plan ahead with calculators for mortgages, budgets, debt payoff, and retirement. A Monte Carlo simulator runs 1,000 possible futures to show the range of outcomes instead of a single guess."
    ],
    note: "Built with AI coding tools; I made the product and architecture decisions and reviewed every change.",
    techDetails: [
      ["Frontend", "Next.js · React · TypeScript"],
      ["Backend", "Next.js API routes; server-side Yahoo Finance data layer"],
      ["Database & auth", "Supabase (Postgres) with row-level security"],
      ["Analytics engine", "TypeScript modules: Monte Carlo, backtesting, calculators"],
      ["Charts", "Recharts"],
      ["Hosting & CI/CD", "Vercel, auto-deploys from GitHub"]
    ],
    links: [
      { label: "Open the app", url: "https://marks-financial-services.vercel.app" },
      { label: "Read the code", url: "https://github.com/JasonMarks22/Marks-Financial-Services" }
    ],
    shots: [
      { src: "assets/app-market.jpg", label: "marks-financial-services.vercel.app", alt: "Market Trends dashboard with live index performance chart" }
    ]
  }
,
  {
    title: "What Makes a Trail Worth Five Stars?",
    status: "Complete",
    dates: "Dec 2026",
    summary: "A regression analysis of about 3,300 AllTrails routes across 44 National Parks, separating what drives a trail's rating from differences between parks.",
    features: [
      ["Waterfalls", "+0.10 stars on every route type"],
      ["Views", "+0.16 stars on out-and-backs, no effect on loops"],
      ["Loops vs. out-and-backs", "loops rate about 0.10 stars higher"],
      ["Fair park ranking", "Canyonlands #1 after adjustment (#6 raw)"]
    ],
    note: "Multiple regression (ANCOVA) with a tested route × views interaction, estimated marginal means, Tukey comparisons and a full assumption audit.",
    tech: ["R", "tidyverse", "emmeans", "car", "Quarto"],
    links: [
      { label: "Read the analysis", url: "https://github.com/JasonMarks22/stats-projects/tree/main/alltrails-trail-ratings" },
      { label: "All stats projects", url: "https://jasonmarks22.github.io/stats-projects/" }
    ]
  },
  {
    title: "Cooling the Cloud",
    status: "Complete",
    dates: "Nov 2026",
    summary: "An executive pitch built on a randomized data-center cooling experiment: liquid cooling saves about $7.0M per server hall per year.",
    features: [
      ["Causal effect", "-8.0 pts PUE overhead (95% CI $6.4M–$7.7M a year)"],
      ["Model fit", "R² = 0.87"],
      ["Power simulation", "1,000 runs per size; 90 test windows reach 98% power"]
    ],
    tech: ["R", "Multiple regression", "Simulation", "Quarto revealjs"],
    links: [
      { label: "View slides", url: "https://jasonmarks22.github.io/stats-projects/cooling-the-cloud/Cooling_the_Cloud_slides.pdf" },
      { label: "Code", url: "https://github.com/JasonMarks22/stats-projects/tree/main/cooling-the-cloud" }
    ]
  },
  {
    title: "Tallest Buildings: Web Scraping & Regression",
    status: "Complete",
    dates: "Nov 2026",
    summary: "Scraped Wikipedia's tallest-buildings list with rvest and modeled height against floors, including a log transform for unequal variance and a check of how far the Burj Khalifa pulls the fit.",
    tech: ["R", "rvest", "Linear regression", "Diagnostics"],
    links: [
      { label: "View report", url: "https://jasonmarks22.github.io/stats-projects/tallest-buildings-regression/" },
      { label: "Code", url: "https://github.com/JasonMarks22/stats-projects/tree/main/tallest-buildings-regression" }
    ]
  },
  {
    title: "Does the ROC Make a Difference?",
    status: "Complete",
    dates: "Oct 2026",
    summary: "BYU home-field advantage across 544 games and 6 teams: 76% wins at home vs. 47% away, significant for 5 of 6 teams.",
    tech: ["R", "Chi-square tests", "Confidence intervals"],
    links: [
      { label: "View report", url: "https://jasonmarks22.github.io/stats-projects/byu-home-field-advantage/" },
      { label: "Code", url: "https://github.com/JasonMarks22/stats-projects/tree/main/byu-home-field-advantage" }
    ]
  },
  {
    title: "Can a New Data Analyst Afford Charlotte?",
    status: "Complete",
    dates: "Oct 2026",
    summary: "Five years of Zillow housing-payment data, tested against a 30%-of-income budget: Charlotte runs about $1,130 a month over on a $75K salary, and Provo costs about $1,018 a month more.",
    tech: ["R", "t-tests", "Data reshaping"],
    links: [
      { label: "View report", url: "https://jasonmarks22.github.io/stats-projects/zillow-housing-affordability/" },
      { label: "Code", url: "https://github.com/JasonMarks22/stats-projects/tree/main/zillow-housing-affordability" }
    ]
  },
  {
    title: "Balancing the Books",
    status: "Complete",
    dates: "Sep 2026",
    summary: "My first R script: a weekly student budget with a raise scenario and compound interest on savings.",
    tech: ["R"],
    links: [
      { label: "Code", url: "https://github.com/JasonMarks22/stats-projects/blob/main/balancing-the-books/budget.R" }
    ]
  }


  // ,{
  //   title: "Next project",
  //   status: "In progress",
  //   dates: "2027",
  //   summary: "What it does in one sentence.",
  //   features: [["Key feature", "detail"]],
  //   tech: ["Python"],
  //   links: [{ label: "Source", url: "https://github.com/JasonMarks22/..." }],
  //   shots: []
  // }
];
