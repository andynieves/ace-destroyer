// ACE Destroyer question bank
// Each quiz = one Core level, played in order of `order`.
// correct = indexes into options (more than one = "select all that apply"; multi:true forces checkbox style).
// Options are shuffled at play time except True/False. keyCheck:true = answer inferred from the course text; confirm when possible.

const CHAPTERS = {
  "1": "The ACE Program",
  "2": "What Is IPM?",
  "3": "Inspection",
  "4": "Monitoring & Thresholds",
  "5": "Selecting Control Methods",
  "6": "Insecticides",
  "7": "Pesticide Safety",
  "8": "Insect Classification",
  "9": "Morphology, Biology & Behavior",
  "10": "Major Structural Pest Groups",
  "11": "Problems Beyond the Realm of the PMP",
  "12": "ACE Exam Preparation"
};

const QUIZZES = [
  {
    "id": "1.1",
    "chapter": 1,
    "order": 1.1,
    "title": "The ACE Program",
    "questions": [
      {
        "q": "Which of the following actions are considered ethical according to the ACE's obligations?",
        "options": [
          "Disclosing information about a client's business affairs without consent",
          "Accepting compensation from multiple parties for the same service without consent",
          "Giving credit for work to the person who deserves it",
          "Intentionally harming another professional's reputation"
        ],
        "correct": [
          2
        ],
        "why": "Code of Ethics 5.1: the ACE gives credit for pest management and entomological work or advice to whom it is due. The other three are explicitly prohibited (4.6, 4.7, 5.4)."
      },
      {
        "q": "What are the benefits of becoming ACE Certified?",
        "options": [
          "Access to a special newsletter subscription",
          "A discounted rate to attend the ESA Annual Meeting",
          "A lifetime certification with no need for renewal",
          "Use of the ACE logo in promotional materials"
        ],
        "correct": [
          0,
          1,
          3
        ],
        "why": "ACEs get a free online ESA newsletter subscription, a discounted ESA Annual Meeting rate and the right to use the ACE logo. ACE is a certification, not a certificate, so it must be renewed every three years."
      },
      {
        "q": "What is the primary focus of the Associate Certified Entomologist (ACE) program?",
        "options": [
          "Research in entomology",
          "Applied entomology for structural pest management",
          "Teaching academic degrees in entomology",
          "Certifying entomology-related corporations"
        ],
        "correct": [
          1
        ],
        "why": "ACE is built around applied entomology, the practical knowledge needed in structural pest management. Research and teaching fit the BCE program."
      },
      {
        "q": "What actions are expected of an Associate Certified Entomologist (ACE) in their professional conduct?",
        "options": [
          "Report any misuse of entomological terms to the ESA",
          "Accept compensation from multiple parties for the same service without consent",
          "Disclose business affairs of clients without their consent",
          "Act as a faithful agent for each employer or client"
        ],
        "correct": [
          0,
          3
        ],
        "why": "Code 3.4 says to report any misuse of terms like entomologist or ACE to the ESA, and 4.1 says to act as a faithful agent or trustee for each employer or client."
      },
      {
        "q": "What are the requirements for maintaining the ACE certification?",
        "options": [
          "Submitting the required number of continuing-education units (CEUs)",
          "Obtaining a new pesticide applicator's license",
          "Reaffirming adherence to the ACE Code of Ethics",
          "Completing an additional degree in entomology"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Renewal every three years means submitting CEUs, reaffirming the Code of Ethics, submitting a copy of your current license (not a new one) and paying fees."
      },
      {
        "q": "What is the responsibility of an ACE when expressing opinions on entomological subjects?",
        "options": [
          "To base opinions on adequate knowledge and honest conviction",
          "To ensure financial gain from their professional advice",
          "To disclose any conflicting interests they may have",
          "To accept compensation from multiple parties without consent"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Code 2.3: give an opinion only when founded on adequate knowledge and honest conviction. Code 4.4: inform the client of any financial or other conflicting interest."
      },
      {
        "q": "Marcus has a bachelor's degree in business and has been a licensed pest management professional for 10 years. He passed the ACE exam this year and wants to reprint his business cards. Which credentials can he list and still comply with the ACE Code of Ethics?",
        "options": [
          "ACE",
          "Associate Certified Entomologist",
          "Certified Entomologist",
          "Entomologist",
          "All of the above",
          "None of the above"
        ],
        "correct": [
          0,
          1
        ],
        "multi": true,
        "why": "Passing the ACE exam earns the right to use \"ACE\" and \"Associate Certified Entomologist.\" \"Certified Entomologist\" and \"Entomologist\" imply a degree in entomology and a different certification, so claiming them would break the Code of Ethics.",
        "sample": true
      }
    ]
  },
  {
    "id": "2.1",
    "chapter": 2,
    "order": 2.1,
    "title": "What Is IPM?",
    "questions": [
      {
        "q": "What are the benefits of using Integrated Pest Management (IPM) over traditional pesticide applications?",
        "options": [
          "Reduces the potential for pests to develop pesticide resistance",
          "Requires more frequent return visits",
          "Lowers the environmental and human-health concerns",
          "Relies heavily on routine pesticide applications"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Using pesticides less often reduces resistance, and IPM was developed in response to environmental and human-health concerns. Frequent return visits were a drawback of the old perimeter-spray approach."
      },
      {
        "q": "Which of the following practices are NOT part of an IPM approach?",
        "options": [
          "Using pesticides as a first step in pest control",
          "Applying pesticides after identifying pest harborages",
          "Communicating with the client about actions taken",
          "Spraying baseboards for pests as a routine practice"
        ],
        "correct": [
          0,
          3
        ],
        "why": "In IPM, pesticides are used only when needed and targeted. Routine baseboard spraying is on the \"What IPM Is Not\" list. Treating identified harborages and communicating with the client are IPM steps."
      },
      {
        "q": "What are the main reasons IPM uses multiple control tactics?",
        "options": [
          "To be more cost-effective",
          "To reduce reliance on pesticides",
          "To completely eradicate pests",
          "Because it is the most effective way to manage pests"
        ],
        "correct": [
          1,
          3
        ],
        "why": "IPM uses multiple tactics because experience shows it's the most effective way to manage pests, and because it lets PMPs depend less on pesticides. IPM manages pests at acceptable levels rather than eradicating them."
      },
      {
        "q": "What are the key differences between a standard pest control treatment and an IPM approach?",
        "options": [
          "Standard treatments rely on routine pesticide applications.",
          "IPM includes communicating with the client about actions taken.",
          "Standard treatments often require more technician training.",
          "IPM disregards the importance of identifying the pest."
        ],
        "correct": [
          0,
          1
        ],
        "why": "Standard treatments rely on routine perimeter sprays that need little training. IPM adds identification, source-finding, sealing, targeted treatment and written communication with the client."
      },
      {
        "q": "Which of the following practices are NOT in line with the principles of Integrated Pest Management (IPM) as described?",
        "options": [
          "Using the same pesticides in an account over long periods of time.",
          "Conducting thorough inspections over time.",
          "Initiating new customers with standard 'cleanout' treatments.",
          "Selecting the least-toxic formulations and active ingredients to control the pest."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Both are on the \"What IPM Is Not\" list. Thorough inspections over time and least-toxic product selection are core IPM practices."
      },
      {
        "q": "What are the benefits of implementing an IPM program according to the text?",
        "options": [
          "Reduces long-term pest control costs",
          "Increases the amount of pesticides needed",
          "Lowers human-health risks",
          "Decreases knowledge and training requirements for PMPs"
        ],
        "correct": [
          0,
          2
        ],
        "why": "IPM reduces human-health risks, long-term costs, complaints and work orders. It increases the knowledge and training burden on PMPs."
      },
      {
        "q": "What are the essential ingredients for Integrated Pest Management (IPM) according to the passage?",
        "options": [
          "Identifying the pest(s)",
          "Using a single pest control tactic",
          "Good recordkeeping",
          "Spraying baseboards as a primary method"
        ],
        "correct": [
          0,
          2
        ],
        "why": "The six essentials: identify the pest, set thresholds, inspect thoroughly over time, keep good records, use multiple tactics, and gain the customer's trust and cooperation."
      },
      {
        "q": "Which of the following steps is NOT part of the IPM process?",
        "options": [
          "Pest identification",
          "Inspection",
          "Treatment",
          "All are part of the IPM process"
        ],
        "correct": [
          3
        ],
        "why": "Inspection, identifying the pest, and treatment (control) are all core IPM steps, along with monitoring and evaluation. IPM doesn't exclude treatment; it makes treatment one informed step in the process.",
        "sample": true
      }
    ]
  },
  {
    "id": "3.1",
    "chapter": 3,
    "order": 3.1,
    "title": "Inspection Is the Backbone of IPM",
    "questions": [
      {
        "q": "What are the key components that should be included in a thorough service report according to the text?",
        "options": [
          "Name of the inspector and date of inspection",
          "List of all building occupants",
          "Locations and descriptions of conditions conducive to pests",
          "Future marketing events for the pest management company"
        ],
        "correct": [
          0,
          2
        ],
        "why": "A thorough service report includes the inspector's name, date and times in/out, pests found, locations of conducive conditions, onsite hazards, and weather if applying outdoors."
      },
      {
        "q": "Which of the following tools or methods are mentioned as useful for identifying or detecting pests?",
        "options": [
          "Infrared cameras",
          "Ultrasonic detectors",
          "Flushing agents",
          "Magnifying glasses"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Infrared cameras reveal temperature and moisture gradients, flushing agents drive pests out of harborages, and magnifiers are essential for tiny pests like mites. Ultrasonic detectors aren't covered."
      },
      {
        "q": "Which of the following pests are likely to be found indoors according to the text?",
        "options": [
          "German cockroaches",
          "Asian cockroaches",
          "Brownbanded cockroaches",
          "Oriental cockroaches"
        ],
        "correct": [
          0,
          2
        ],
        "why": "German: indoors in warm, moist areas like kitchens and baths. Brownbanded: indoors throughout the home, especially warm spots. Asian: outdoors in leaf litter. Oriental: cool places near the ground like basements, sewers and crawl spaces."
      },
      {
        "q": "What is the primary reason for conducting a thorough inspection in IPM?",
        "options": [
          "To routinely apply pesticides",
          "To justify the use of pesticides",
          "To educate customers about pest control",
          "To identify and eliminate food sources for pests"
        ],
        "correct": [
          1,
          3
        ],
        "why": "An inspection determines whether pests are present and what's supporting them, like food sources, so you can decide on the appropriate action, including whether pesticides are justified. Educating customers matters, but it isn't the primary reason to inspect."
      },
      {
        "q": "Which of the following statements is true based on the information provided?",
        "options": [
          "Mud dauber wasps build social nests that are defended by the colony.",
          "Powderpost beetle exit holes are round and small, measuring 1/32–1/16 inch.",
          "Old house borer exit holes are round and relatively small.",
          "Silk can be an indicator of the presence of pests such as spiders and caterpillars."
        ],
        "correct": [
          1,
          3
        ],
        "why": "Powderpost holes are round and 1/32–1/16 inch, and silk can indicate spiders and caterpillars. Mud nests are made only by non-social wasps that don't defend them, and old house borer holes are oval and larger (1/4–3/8 inch)."
      },
      {
        "q": "Which tools are mentioned as useful for an IPM inspector?",
        "options": [
          "Flashlights",
          "Moisture meters",
          "UV lights",
          "Magnifying glass"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "why": "Flashlights (perhaps the most important tool), moisture meters (find damp areas that attract termites and carpenter ants) and UV lights (reveal urine, rodent hair and scorpions) are the inspector tools named here. The magnifying glass isn't counted for this question."
      },
      {
        "q": "Why is precise identification of pests important according to the text?",
        "options": [
          "Different insect species may require different control methods.",
          "All pests pose the same economic impact and risks.",
          "Some insects may only be accidental invaders and not require indoor treatment.",
          "All ants respond the same way to sugar-based baits."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Different species need different controls (some baits work better on one ant than another), and accidental invaders may need no indoor treatment at all, or only outdoor treatment."
      },
      {
        "q": "Which of the following websites is described as a good resource for information about IPM in schools, fire ant, and wildlife-related topics?",
        "options": [
          "https://npmapestworld.org",
          "http://www.bugwood.org",
          "http://www.extension.org/urban_integrated_pest_management",
          "http://www.epa.gov/pesticides"
        ],
        "correct": [
          2
        ],
        "why": "eXtension is a national one-stop shop built by university partners, especially good for IPM in schools, fire ants and wildlife. Bugwood is mostly plant and pest images; EPA covers pesticide regulation."
      }
    ]
  },
  {
    "id": "4.1",
    "chapter": 4,
    "order": 4.1,
    "title": "Monitoring and Thresholds",
    "questions": [
      {
        "q": "What is the purpose of monitoring in an IPM program?",
        "options": [
          "To determine the presence or absence of pests",
          "To estimate the number of pests present",
          "To observe trends and changes in pest activity over time",
          "To identify the type of pests present"
        ],
        "correct": [
          1,
          2
        ],
        "why": "Monitoring estimates how many pests are present so you can make the right control decision, and it shows trends and changes in activity over time, which tells you whether your controls are working."
      },
      {
        "q": "What are the recommended practices for using sticky traps effectively?",
        "options": [
          "Replace traps when they become dirty or dusty",
          "Use different types of traps each time to increase diversity",
          "Place traps randomly for unpredictable results",
          "Assign numbers or color codes to traps for easy monitoring"
        ],
        "correct": [
          0,
          3
        ],
        "why": "Dirt and dust make glue less effective, so replace dirty traps. Numbering or color-coding traps makes them easy to find and track. Placement should be deliberate: corners, wall edges and entry points."
      },
      {
        "q": "Which of the following statements is true according to the provided information?",
        "options": [
          "Light traps should be used outdoors for effective insect management.",
          "Glue boards are illegal in some countries due to animal welfare concerns.",
          "Monitoring results can help adjust pest management strategies.",
          "Economic thresholds are commonly used in structural pest control."
        ],
        "correct": [
          1,
          2
        ],
        "why": "Glue boards are outlawed in some countries, and falling or rising trap counts show whether a strategy should continue or be adjusted. Light traps are for indoor use only, and economic thresholds are rarely used in structural pest control."
      },
      {
        "q": "What is the primary purpose of using traps in the context provided?",
        "options": [
          "To completely eliminate pest populations",
          "To detect the presence of pests over time",
          "To attract pests using special colors and lures",
          "To serve as the only method of pest control"
        ],
        "correct": [
          1,
          2
        ],
        "why": "Trapping detects pests (especially cryptic ones that hide during inspections) and tracks them over time. Some sticky traps use lures or special colors to attract certain pests."
      },
      {
        "q": "Which of the following actions is recommended when a single yellowjacket wasp is found in a classroom?",
        "options": [
          "Seal trash cans and dumpsters.",
          "Kill it with a fly swatter or vacuum.",
          "Inspect nearby nest, treat, and remove.",
          "Place baited yellowjacket wasp jar traps in dumpster."
        ],
        "correct": [
          1
        ],
        "why": "In the school threshold table, one wasp per classroom (an accidental invader) means kill it as it appears with a fly swatter or vacuum and look for a nearby nest. Dumpster actions apply at one or more per minute around trash."
      },
      {
        "q": "Which of the following statements is true according to the guidelines for placing sticky traps for crawling insects?",
        "options": [
          "Traps should be placed in open areas to attract more insects.",
          "Traps should be replaced when they become dirty or dusty.",
          "Sticky traps should be placed far away from walls and corners.",
          "Traps should be placed near potential entry points like doors."
        ],
        "correct": [
          1,
          3
        ],
        "why": "Replace dirty traps, and place traps near entry points like wall holes and doors until they're sealed. Traps belong in corners and along walls, where insects travel and where they're out of sight."
      },
      {
        "q": "What is the recommended frequency for inspecting light traps during fly season?",
        "options": [
          "Once a month",
          "Once a week",
          "Twice a week",
          "Once a year"
        ],
        "correct": [
          1
        ],
        "why": "Inspect light traps as often as once a week during fly season, and remove dead insects so they don't attract dermestid beetles."
      },
      {
        "q": "What factors can influence the action threshold for pest control in different environments?",
        "options": [
          "The type of pest present",
          "The level of fear or phobia of the pest",
          "The type of building or establishment",
          "The economic value of damage caused by the pest"
        ],
        "correct": [
          1,
          2
        ],
        "why": "Action thresholds change with the setting (a warehouse vs. a food plant) and with people's fear or tolerance (an arachnophobe has a very low threshold for spiders). Economic value of damage drives economic thresholds, not action thresholds, and pest type isn't listed as a factor here."
      },
      {
        "q": "What is the recommended distance between pheromone traps in large areas such as warehouses?",
        "options": [
          "Every 250-500 square feet",
          "Every 1,000-2,000 square feet",
          "Every 100-200 square feet",
          "Every 2,000-3,000 square feet"
        ],
        "correct": [
          1
        ],
        "why": "Rule of thumb: one pheromone trap per 250–500 sq ft in small areas, and one per 1,000–2,000 sq ft in large areas like warehouses. Always follow the label first."
      },
      {
        "q": "What factors can influence the determination of action thresholds in pest management?",
        "options": [
          "Health hazards posed by pests",
          "The color of the pests",
          "Personal tolerance levels of individuals",
          "Local weather conditions"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Thresholds can be based on health hazards, regulations (like health department rules), economic considerations and personal tolerance."
      },
      {
        "q": "When choosing locations for light traps, it is important to be very mindful of the average temperature at the location.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          1
        ],
        "why": "Light trap placement is about height (where flies fly), distance from doors, not being visible from outside, competing light, and keeping electrocution units away from food areas. Average temperature isn't a placement factor.",
        "sample": true
      }
    ]
  },
  {
    "id": "5.1",
    "chapter": 5,
    "order": 5.1,
    "title": "Selecting Control Methods",
    "questions": [
      {
        "q": "The chapter suggests that the time of year does not influence the selection of pest control methods.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          1
        ],
        "why": "False. Time of year is a factor: some methods or products are suited to a pest's larval stage, which may only be present in certain seasons."
      },
      {
        "q": "Using sodium vapor lights instead of mercury vapor lights can help reduce the attraction of insects because sodium vapor lights emit light that is less attractive to insects.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "True. Sodium vapor lights have low UV output and attract fewer insects than mercury vapor, fluorescent or incandescent lights."
      },
      {
        "q": "According to the text, IPM is defined solely as the use of two or more pesticides.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          1
        ],
        "why": "False. IPM is sometimes defined as two or more control tactics, but using two pesticides isn't IPM. It also needs identification, biology, monitoring, thresholds, sanitation, exclusion and more."
      },
      {
        "q": "The USDA-APHIS developed a quarantine program for fire ants in the 1950s to prevent them from spreading to uninfested areas of the country.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "True. The quarantine restricts movement of soil, rooted plants and other items that could carry fire ants."
      },
      {
        "q": "Using a dehumidifier in a damp basement can help discourage pests that require moisture, such as millipedes and crickets.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "True. This is the chapter's example of physical control: manipulating humidity to discourage moisture-loving pests."
      },
      {
        "q": "Biological control methods include the use of cats and dogs to manage rats and mice.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "True. Using cats and dogs against rats and mice may be the oldest known example of biological control."
      },
      {
        "q": "Which of the following methods can be considered as physical control for pest management?",
        "options": [
          "Using a dehumidifier to reduce moisture for millipedes",
          "Applying chemical pesticides to eliminate insects",
          "Introducing cats to control rat populations",
          "Installing bird spikes to prevent birds from roosting"
        ],
        "correct": [
          0,
          3
        ],
        "why": "A dehumidifier is physical control (manipulating humidity), and bird spikes are pest-proofing that physically keeps birds off. Pesticides are chemical control and cats are biological control."
      },
      {
        "q": "What factors should be considered when selecting control methods for pest management?",
        "options": [
          "The level of pest infestation",
          "The time of year",
          "The color of the pests",
          "The stage of the insect's life cycle"
        ],
        "correct": [
          0,
          1,
          3
        ],
        "why": "Low infestations may need only sanitation and monitoring, while higher levels may need sprays or dusts. Time of year and the pest's life stage also determine which methods and products fit."
      },
      {
        "q": "Which of the following is an example of biological control?",
        "options": [
          "Use of a hormone-mimic insecticide",
          "Use of an enzyme-based drain cleaner",
          "Use of fungi to control termites in a wall",
          "None of the above"
        ],
        "correct": [
          2
        ],
        "why": "Biological control uses living organisms (predators, parasites or pathogens) against pests, like an insect-killing fungus applied to termites. A hormone-mimic IGR is a chemical, and an enzyme drain cleaner is a sanitation tool.",
        "sample": true
      }
    ]
  },
  {
    "id": "6.1",
    "chapter": 6,
    "order": 6.1,
    "title": "Insecticides",
    "questions": [
      {
        "q": "What led to the establishment of the U.S. Environmental Protection Agency (EPA)?",
        "options": [
          "The discovery of DDT's insecticidal properties",
          "The publication of Silent Spring by Rachel Carson",
          "The banning of DDT in the United States",
          "The Nobel Prize awarded to Paul Hermann Müller"
        ],
        "correct": [
          1
        ],
        "why": "Rachel Carson's Silent Spring (1962) tempered the public's love affair with DDT and set off the concerns that led to the EPA's formation."
      },
      {
        "q": "Which of the following are true about fumigants?",
        "options": [
          "They are most effective against adult insects.",
          "They are liquids at room temperature.",
          "They are used to treat small areas such as containers.",
          "They require ingestion by pests to be effective."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Fumigants are gases at normal temperatures that must be breathed, so they work best on adults rather than eggs, larvae or pupae. They treat enclosed spaces from containers and closets up to whole buildings."
      },
      {
        "q": "Which of the following insecticides are considered to have a mode of action that affects the sodium channels in nerve cells?",
        "options": [
          "Carbamates",
          "Neonicotinoids",
          "Spinosyns",
          "Pyrethroids"
        ],
        "correct": [
          0,
          3
        ],
        "why": "Pyrethroids disrupt the nervous system by interfering with sodium channels. Indoxacarb is chemically a carbamate, but it has an additional mode of action that blocks sodium channels in nerve cells."
      },
      {
        "q": "Which of the following insecticides are considered to be nerve agents?",
        "options": [
          "Chlorinated hydrocarbons",
          "Borates",
          "Organophosphates",
          "Insect Growth Regulators (IGRs)"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Chlorinated hydrocarbons hit sodium or chloride channels, and organophosphates inhibit AChE; both are nerve agents. Borates are stomach poisons, and IGRs mimic insect growth hormones."
      },
      {
        "q": "Which factors are necessary for insecticide resistance to develop in a population?",
        "options": [
          "High genetic diversity with resistant individuals",
          "Low reproductive potential and long generation time",
          "A large proportion of the population exposed to the insecticide",
          "Insecticide application at sub-lethal rates"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Resistance needs (1) enough genetic diversity that some individuals carry resistance genes, (2) high reproductive potential and short generation time, and (3) a large share of the population exposed."
      },
      {
        "q": "Which of the following insecticides are considered to have a relatively low toxicity to mammals?",
        "options": [
          "Organophosphates",
          "Neonicotinoids",
          "Chlorinated hydrocarbons",
          "Pyrethroids"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Neonicotinoids have relatively low toxicity to people and other mammals, and pyrethroids are generally low in mammal and bird toxicity (though highly toxic to fish). Some OPs are highly toxic to mammals."
      },
      {
        "q": "Which type of pesticide application involves applying pesticides to borders or building perimeters to prevent pests from entering certain areas?",
        "options": [
          "Broadcast treatment",
          "Space treatment",
          "Barrier treatment",
          "Spot treatment"
        ],
        "correct": [
          2
        ],
        "why": "Barrier treatments go on borders, building perimeters or door thresholds to keep pests out. Space treatments go into the air, and spot treatments cover small infested areas."
      },
      {
        "q": "Which of the following formulations require frequent agitation to ensure proper mixing?",
        "options": [
          "Emulsifiable concentrates (EC)",
          "Wettable powders (WP)",
          "Suspension concentrates (SC)",
          "Soluble powders (SP)"
        ],
        "correct": [
          1,
          2
        ],
        "why": "WPs and SCs are particles suspended in water, so they need frequent agitation to keep the mix consistent and avoid clogging equipment. ECs form a stable milky emulsion, and SPs dissolve completely."
      },
      {
        "q": "Which of the following statements is true regarding the toxicity and persistence of pyrethrins and pyrethroids?",
        "options": [
          "Pyrethrins are synthetic versions of pyrethroids.",
          "Pyrethrins have a relatively low toxicity to birds.",
          "Pyrethroids break down quickly at high temperatures.",
          "Pyrethroids are developed to be more persistent than pyrethrins."
        ],
        "correct": [
          1,
          3
        ],
        "why": "Pyrethrins (from chrysanthemums) have relatively low toxicity to mammals and birds. Pyrethroids are the synthetic versions, made to cut cost, increase persistence and improve effectiveness."
      },
      {
        "q": "Which of the following statements is true regarding the use of insecticides?",
        "options": [
          "Insecticides can only enter insect bodies through ingestion.",
          "Contact insecticides are designed to remain on surfaces for extended periods.",
          "Fumigants are typically too large to pass through insect spiracles.",
          "Pesticides with a half-life of two hours will be 88% gone in four hours."
        ],
        "correct": [
          1
        ],
        "why": "Residual contact insecticides stay on surfaces and enter through the cuticle, especially the feet. Insecticides enter by contact, ingestion or respiration. A 2-hour half-life means 75% gone at 4 hours and 88% at 6."
      },
      {
        "q": "The insecticide imidacloprid works through what mode of action?",
        "options": [
          "Nervous system toxin",
          "Metabolic toxin",
          "Juvenile hormone mimic",
          "Physical poison"
        ],
        "correct": [
          0
        ],
        "why": "Imidacloprid is a neonicotinoid. It binds to nicotinic acetylcholine receptors in the insect nervous system, overstimulating the nerves.",
        "sample": true
      },
      {
        "q": "Which of the following insecticides is NOT considered a fumigant?",
        "options": [
          "Methyl bromide",
          "Sulfuryl fluoride",
          "Naphthalene",
          "Methyl parathion"
        ],
        "correct": [
          3
        ],
        "why": "Methyl parathion is an organophosphate (an AChE inhibitor) applied as a liquid, not a gas. Methyl bromide and sulfuryl fluoride are structural/commodity fumigants, and the course lists naphthalene among the early fumigants because it vaporizes.",
        "sample": true
      },
      {
        "q": "What type of insecticide formulation consists of an active ingredient sprayed onto, or mixed with, an edible substrate?",
        "options": [
          "Emulsifiable concentrate",
          "Bait",
          "Granular",
          "Paste"
        ],
        "correct": [
          1
        ],
        "why": "A bait is a food (an edible substrate) mixed with a pesticide so the pest eats it. Baits can come as gels, pastes, granules or liquids, but what makes them baits is the food. A granular is just the AI on an inert carrier.",
        "sample": true
      },
      {
        "q": "Which of the following is an example of a benzoylurea insecticide?",
        "options": [
          "Pyriproxyfen",
          "Acephate",
          "Noviflumuron",
          "Lambda-cyhalothrin"
        ],
        "correct": [
          2
        ],
        "why": "Noviflumuron is a benzoylurea chitin synthesis inhibitor (like diflubenzuron, hexaflumuron and lufenuron), used in termite baits. Pyriproxyfen is a juvenile hormone mimic, acephate an organophosphate, and lambda-cyhalothrin a pyrethroid.",
        "sample": true
      },
      {
        "q": "Which of the following is NOT recommended for resistance management?",
        "options": [
          "Rotating insecticides from within the same chemical class",
          "Mixing insecticides with different modes of action",
          "Following standard IPM protocol",
          "Rotating between insecticides with different modes of action"
        ],
        "correct": [
          0
        ],
        "why": "Products in the same chemical class usually share a mode of action, so rotating among them keeps selecting for the same resistance. Effective rotation switches between different modes of action.",
        "sample": true
      }
    ]
  },
  {
    "id": "7.1",
    "chapter": 7,
    "order": 7.1,
    "title": "Pesticide Safety",
    "questions": [
      {
        "q": "Which materials offer high chemical resistance for dry and water-based pesticides according to the EPA Chemical resistance categories?",
        "options": [
          "Barrier laminate",
          "Natural rubber",
          "Polyethylene",
          "Butyl rubber < 14 mils"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "why": "Every glove material in the EPA chart rates High for Category A (dry and water-based), but the rubber and PVC rows are for gloves at least 14 mils thick. Butyl under 14 mils doesn't meet the spec."
      },
      {
        "q": "Which of the following resources is mentioned as a valuable source for pesticide safety information?",
        "options": [
          "National Pesticide Applicator Certification Core Manual",
          "International Pesticide Safety Guide",
          "National Pesticide Information Center",
          "Global Pesticide Practice Standards"
        ],
        "correct": [
          0,
          2
        ],
        "why": "The chapter points to the Core Manual (free from NASDA) and the National Pesticide Information Center (npic.orst.edu), a joint effort of Oregon State University and the EPA."
      },
      {
        "q": "What are the recommended steps to take in case of a pesticide spill?",
        "options": [
          "Control the spill",
          "Immediately wash the spill area with soap and water",
          "Contain the spill to prevent it from spreading",
          "Clean up the spill using appropriate absorbent materials"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "NASDA's Three Cs: Control, Contain, Clean up. Your first priority is the health and safety of yourself and anyone else exposed."
      },
      {
        "q": "What type of protective clothing should be worn when handling pesticides?",
        "options": [
          "Shorts and flip-flops",
          "Long pants, shoes, and socks",
          "T-shirt and jeans",
          "Long sleeves when required by the product label or company policy"
        ],
        "correct": [
          1,
          3
        ],
        "why": "At the very least, wear long pants, shoes and socks. Wear long sleeves when the label or company policy requires them. Change and wash spray clothing daily."
      },
      {
        "q": "Which of the following statements is true according to the provided information?",
        "options": [
          "Pesticide labels must include a signal word such as DANGER, WARNING, or CAUTION.",
          "Pesticides with the signal word DANGER are in Toxicity Category IV.",
          "Pesticides without signal words are always illegal in the U.S.",
          "Safety data sheets must include a section on Disposal Considerations."
        ],
        "correct": [
          0,
          3
        ],
        "why": "Pesticide labels must carry a signal word (DANGER, WARNING or CAUTION), and SDS Section 13 is Disposal Considerations. DANGER is the most toxic category (Category I), not Category IV."
      },
      {
        "q": "What does the signal word 'CAUTION' on a pesticide label indicate about the product's toxicity?",
        "options": [
          "It is highly toxic.",
          "It is moderately toxic.",
          "It is slightly toxic.",
          "It is non-toxic."
        ],
        "correct": [
          2
        ],
        "why": "CAUTION = slightly toxic, WARNING = moderately toxic, DANGER = highly toxic. No pesticide is ever labeled non-toxic or \"safe.\""
      },
      {
        "q": "Which of the following are signs of poisoning that can be seen by others?",
        "options": [
          "Headache",
          "Vomiting",
          "Dizziness",
          "Trembling"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Signs can be seen by others: vomiting, sweating, dilated pupils, trembling, convulsions, coughing. Symptoms are felt only by the victim: headache, fatigue, weakness, dizziness."
      },
      {
        "q": "Which of the following statements are true according to the provided text?",
        "options": [
          "Pesticide containers should be triple-rinsed before disposal.",
          "Pesticides can be disposed of by pouring them down the sink or toilet.",
          "The ACE Code of Ethics requires informing clients about IPM implementation.",
          "Emergency phone numbers are unnecessary when handling pesticides."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Triple-rinse (or pressure-rinse) liquid containers before recycling or disposal. The Code requires keeping clients informed about your IPM process. Never pour pesticides down a sink, toilet or drain."
      },
      {
        "q": "Which of the following statements are true according to the provided information?",
        "options": [
          "Private certified applicators can use restricted-use pesticides for agriculture on private land.",
          "Commercial certified applicators are limited to using restricted-use pesticides only on private agricultural land.",
          "The Food Safety Modernization Act focuses on preventing food contamination.",
          "The Endangered Species Act allows the use of all pesticides if they are used as directed."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Private applicators (farmers, ranchers) use RUPs for agriculture on private land. FSMA (2011, run by FDA) shifts the focus from responding to contamination to preventing it. Under the ESA, some pesticides may be prohibited in certain areas."
      },
      {
        "q": "When a pesticide label states that it is \"For sale to and use by professional pest control applicators only,\" it is considered a Restricted Use Pesticide.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "This follows the ACE sample exam's answer key: a label limiting sale and use to professional applicators marks the product as restricted. For reference, federal RUP labels carry the statement \"Restricted Use Pesticide… for retail sale to and use only by Certified Applicators.\"",
        "sample": true
      },
      {
        "q": "Insect repellents are required to carry an EPA-approved label, subject to the same requirements as an insecticide or herbicide label.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "Under FIFRA, a pesticide includes any product meant to prevent, destroy, repel or mitigate a pest. Repellents must be EPA-registered and labeled like any other pesticide.",
        "sample": true
      },
      {
        "q": "The Federal Insecticide, Fungicide, and Rodenticide Act requires certain information to be printed on each pesticide label.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "FIFRA sets the required label elements: product and active ingredient names, EPA registration and establishment numbers, signal word, precautionary statements, directions for use, storage and disposal, and more.",
        "sample": true
      },
      {
        "q": "A pesticide may be used to control a pest not specifically listed on the label as long as the site where the pesticide is to be applied IS listed on the label.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          0
        ],
        "why": "FIFRA section 2(ee) allows treating a pest not named on the label if the site is on the label and the label doesn't prohibit it. Applying to a site not on the label is a violation.",
        "sample": true
      },
      {
        "q": "What federal regulatory agency that partly oversees the pest control industry was established by President Nixon in 1970?",
        "options": [
          "Environmental Protection Agency",
          "Department of Transportation",
          "Department of Homeland Security",
          "Food and Drug Administration"
        ],
        "correct": [
          0
        ],
        "why": "The EPA was created in 1970 and took over pesticide registration and FIFRA enforcement.",
        "sample": true
      }
    ]
  },
  {
    "id": "8.1",
    "chapter": 8,
    "order": 8.1,
    "title": "Insect Classification",
    "questions": [
      {
        "q": "Which of the following statements is true about the body regions of scorpions?",
        "options": [
          "Scorpions have two body regions.",
          "The prosoma is the tail region of scorpions.",
          "Scorpions have a combined mesosoma and metasoma region called opisthosoma.",
          "The mesosoma bears the pedipalps in scorpions."
        ],
        "correct": [
          2
        ],
        "why": "Scorpions have three regions: the prosoma (head, with pedipalps), the mesosoma (abdomen, with legs) and the metasoma (tail and stinger). Mesosoma plus metasoma together can be called the opisthosoma."
      },
      {
        "q": "Which of the following insects are correctly paired with their order?",
        "options": [
          "Dragonflies - Odonata",
          "Ladybug - Hemiptera",
          "Bed bug - Hemiptera",
          "Butterflies - Diptera"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Dragonflies are Odonata and bed bugs are true bugs (Hemiptera). Ladybugs are beetles (Coleoptera), and butterflies are Lepidoptera, which is why \"butterfly\" and \"dragonfly\" are written as one word."
      },
      {
        "q": "Why are scientific names important in pest control work?",
        "options": [
          "They help ensure accurate pest identification.",
          "They are easier to remember than common names.",
          "They are used to display the organism's hierarchy in the animal kingdom.",
          "They prevent the use of Latin in taxonomy."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Common names vary by place (one person's \"waterbug\" isn't another's), but a scientific name points to exactly one species. It also places the organism in the Linnaean hierarchy of genus, family, order and up."
      },
      {
        "q": "Which of the following insects undergo complete metamorphosis?",
        "options": [
          "Springtails (Collembola)",
          "Fleas (Siphonaptera)",
          "Earwigs (Dermaptera)",
          "Silverfish (Zygentoma)"
        ],
        "correct": [
          1
        ],
        "why": "Fleas go egg, larva, pupa, adult. Earwigs have gradual metamorphosis, and springtails and silverfish have none."
      },
      {
        "q": "Which of the following statements is true according to the provided information?",
        "options": [
          "All arthropods have an exoskeleton and segmented legs.",
          "Ticks and mites have antennae and wings.",
          "Diatomaceous earth works by absorbing waxes on the insect exoskeleton.",
          "Insects are distinguished from other arthropods by their six legs and three body parts."
        ],
        "correct": [
          0,
          3
        ],
        "why": "Exoskeletons and jointed legs define arthropods, and insects stand out with six legs and three body parts. Arachnids like ticks and mites lack antennae and wings, and diatomaceous earth works mainly by scratching the waxy layer."
      },
      {
        "q": "Which of the following statements is true based on the information provided?",
        "options": [
          "Millipedes have two pairs of legs on most body segments.",
          "Cockroaches and termites are universally agreed to belong to the same order.",
          "The order Diptera is characterized by insects having two wings.",
          "All insects in the order Hymenoptera are capable of stinging."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Millipedes have two pairs of legs on most segments (centipedes have one), and Diptera means \"two wings.\" Taxonomists disagree on whether cockroaches and termites share an order."
      },
      {
        "q": "Which of the following insect orders have species that undergo complete metamorphosis?",
        "options": [
          "Hemiptera",
          "Hymenoptera",
          "Isoptera",
          "Lepidoptera"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Hymenoptera (bees, wasps, ants) and Lepidoptera (moths, butterflies) have complete metamorphosis. Hemiptera and Isoptera (termites) have gradual metamorphosis."
      },
      {
        "q": "Which of the following statements is true about fleas?",
        "options": [
          "Fleas undergo complete metamorphosis.",
          "Fleas are closely related to ants.",
          "Adult fleas have wings.",
          "Fleas store energy for jumping in a protein called resilin."
        ],
        "correct": [
          0,
          3
        ],
        "why": "Fleas have complete metamorphosis and jump using energy stored in resilin. They're wingless (Siphonaptera means \"wingless tube feeders\"), and their closest relatives are flies."
      },
      {
        "q": "Which of the following statements is true according to the information provided?",
        "options": [
          "All insect family names end with the suffix 'IDAE'.",
          "The genus is the major taxon above the family level.",
          "There are more described species of Lepidoptera than Hymenoptera in the U.S.",
          "The plural form of 'genus' in scientific terminology is 'genera'."
        ],
        "correct": [
          0,
          3
        ],
        "why": "Family names end in -IDAE (Formicidae, Culicidae) and subfamilies in -INAE. Genus is the major taxon below family. The U.S. has about 17,500 described Hymenoptera vs. 11,500 Lepidoptera."
      },
      {
        "q": "Which of the following statements about insect classification is true?",
        "options": [
          "All ants belong to the family Formicidae.",
          "The name 'Isoptera' refers to the cockroaches' wings.",
          "Fleas are the closest relatives to flies.",
          "Silverfish undergo complete metamorphosis."
        ],
        "correct": [
          0,
          2
        ],
        "why": "All ants are Formicidae, and the closest relatives of fleas are flies (most visible in the legless larvae). Isoptera (\"equal wings\") refers to termites, and silverfish have no metamorphosis."
      },
      {
        "q": "To what scientific group (phylum) do insects, spiders, and mites all belong?",
        "options": [
          "Hexapoda",
          "Chelicerata",
          "Arthropoda",
          "Arachnida"
        ],
        "correct": [
          2
        ],
        "why": "All three are arthropods: jointed legs, segmented bodies and an exoskeleton. Hexapoda covers only insects and their six-legged relatives, and Chelicerata/Arachnida cover spiders and mites but not insects.",
        "sample": true
      },
      {
        "q": "Chiggers are insects.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          1
        ],
        "why": "Chiggers are larval mites (family Trombiculidae), so they are arachnids, not insects. The larvae have six legs, which fools people, but adults have eight.",
        "sample": true
      }
    ]
  },
  {
    "id": "9.1",
    "chapter": 9,
    "order": 9.1,
    "title": "Insect Morphology, Biology & Behavior",
    "questions": [
      {
        "q": "What is the primary function of insect antennae?",
        "options": [
          "To help in the molting process",
          "To detect odors and other stimuli",
          "To serve as a feeding tube",
          "To protect and house other mouthparts"
        ],
        "correct": [
          1
        ],
        "why": "Antennae are sensory organs that detect odors, chemicals, vibrations and other stimuli."
      },
      {
        "q": "Which of the following insects undergo gradual metamorphosis?",
        "options": [
          "Termites",
          "Butterflies",
          "Bed bugs",
          "Bees"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Termites and bed bugs have gradual (hemimetabolous) metamorphosis: egg, nymph, adult. Butterflies and bees have complete metamorphosis with a larva and pupa."
      },
      {
        "q": "What is the primary function of the insect exoskeleton?",
        "options": [
          "To protect and support the insect's internal organs",
          "To assist in the insect's digestion",
          "To provide a framework for the attachment of muscles",
          "To enhance the insect's vision"
        ],
        "correct": [
          0,
          2
        ],
        "why": "The chitin exoskeleton protects and supports the internal organs, gives muscles a place to attach, and helps retain moisture."
      },
      {
        "q": "Which of the following are true regarding insect mouthparts and their functions?",
        "options": [
          "The labrum acts as an upper 'lip' to help hold food while chewing.",
          "The hypopharynx is often referred to as the insect 'tongue'.",
          "The mandibles serve as the primary tasting organs in insects.",
          "The maxillae bear the maxillary palps, which aid in tasting and manipulating food."
        ],
        "correct": [
          0,
          1,
          3
        ],
        "why": "The labrum (upper lip) holds food, the hypopharynx is the \"tongue\", and the maxillae carry palps with sensory nerves for tasting. Mandibles are jaws for cutting and grinding, or piercing stylets."
      },
      {
        "q": "Which of the following insects undergo complete metamorphosis?",
        "options": [
          "Cockroaches",
          "Fleas",
          "Bed bugs",
          "Flies"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Fleas and flies go egg, larva, pupa, adult. Cockroaches and bed bugs have gradual metamorphosis."
      },
      {
        "q": "Which of the following statements about insect development and behavior is correct?",
        "options": [
          "All insects undergo complete metamorphosis with egg, larva, pupa, and adult stages.",
          "Insects are cold-blooded and their development is influenced by environmental temperature.",
          "Insects primarily use sound for communication between individuals of the same species.",
          "Only male insects are capable of stinging."
        ],
        "correct": [
          1
        ],
        "why": "Insects are cold-blooded: German cockroach nymphs take 50–55 days to develop at 77 °F but only 33 days at 86 °F. Insects mainly communicate with chemicals (pheromones)."
      },
      {
        "q": "Which factors can influence the development and growth rates of insects?",
        "options": [
          "The presence of predators",
          "Environmental temperature",
          "The type of food available",
          "The length of the pupal stage"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Insects are cold-blooded, so development speeds up in warm temperatures and slows in cool ones. The length of the pupal stage also shapes development time, which matters when timing control."
      },
      {
        "q": "Which of the following traits are characteristic of eusocial insects?",
        "options": [
          "They hibernate during winter.",
          "They display a division of labor among different castes.",
          "They use pheromones for communication.",
          "They are solitary nest builders."
        ],
        "correct": [
          1,
          2
        ],
        "why": "Eusocial insects (honey bees, ants, termites) live in colonies of close relatives with a division of labor, and they coordinate with pheromones such as alarm and trail pheromones."
      },
      {
        "q": "Which of the following is the best definition of a synomone?",
        "options": [
          "A means of chemical communication whereby a substance produced by one species benefits a different species.",
          "A means of chemical communication whereby a substance produced by one species repels a different species.",
          "A means of chemical communication whereby a substance produced by one species benefits both itself and a different species.",
          "A means of audio communication whereby a noise produced by one species attracts a different species.",
          "A means of audio communication whereby a noise produced by one species repels a different species."
        ],
        "correct": [
          2
        ],
        "why": "Synomones are allelochemicals (between species) that benefit both the sender and the receiver, like floral scents that attract pollinators. Allomones benefit only the sender, and kairomones benefit only the receiver.",
        "sample": true
      }
    ]
  },
  {
    "id": "10.1",
    "chapter": 10,
    "order": 10.1,
    "title": "Ants",
    "questions": [
      {
        "q": "What characteristic is used to distinguish a reproductive ant from a worker ant?",
        "options": [
          "Presence of wings",
          "Distinct bulge on the thorax",
          "Ability to lay eggs",
          "Size of the ant"
        ],
        "correct": [
          1
        ],
        "why": "Besides size, reproductives have a distinct bulge on top of the thorax (like shoulder pads) that houses the wing muscles. It stays even after a mated queen drops her wings."
      },
      {
        "q": "What behavior do ants exhibit when returning to the nest after finding food?",
        "options": [
          "They release a special trail pheromone",
          "They carry the food in silence to avoid predators",
          "They navigate using only visual landmarks",
          "They follow a random path back to the nest"
        ],
        "correct": [
          0
        ],
        "why": "Ants returning with food lay down a trail pheromone, and the trail gets stronger as more ants follow it. That's why cleaning trails with soap disrupts foraging."
      },
      {
        "q": "What are the distinguishing features of ants compared to termites?",
        "options": [
          "Ants have two pairs of wings of different sizes.",
          "Ants have straight, bead-like antennae.",
          "Ants have a distinct constriction between the gaster and thorax.",
          "Ants have four wings of equal length."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Ants: front wings longer than hind wings, elbowed antennae, pinched waist. Termites: four equal wings, straight bead-like antennae, broad waist."
      },
      {
        "q": "Which characteristic is NOT used to identify ants according to the provided text?",
        "options": [
          "Presence of an acidopore",
          "Color of the ant",
          "Number of nodes",
          "Size variation among workers"
        ],
        "correct": [
          1
        ],
        "why": "The ID key uses nodes (one or two), the gaster tip (acidopore, slit or stinger) and worker size variation (mono-, di- or polymorphic). Color varies too much to be a key trait."
      },
      {
        "q": "Which of the following statements about ant identification is correct according to the passage?",
        "options": [
          "Carpenter ants are polymorphic and can be identified by their size variability.",
          "All ant species have a single form of worker ant.",
          "The presence of an acidopore is a characteristic of the Dolichoderinae subfamily.",
          "Pharaoh ants are known for their painful sting."
        ],
        "correct": [
          0
        ],
        "why": "Carpenter ants have multiple worker sizes (minors and majors). The acidopore belongs to Formicinae (Dolichoderinae have a slit), and Pharaoh ants don't sting."
      },
      {
        "q": "Which ant species mentioned does not sting and is known for indoor nesting?",
        "options": [
          "Pharaoh ants (Monomorium pharaonis)",
          "Little black ants (Monomorium minimum)",
          "Red imported fire ants (Solenopsis invicta)",
          "Pavement ants (Tetramorium caespitum)"
        ],
        "correct": [
          0
        ],
        "why": "Pharaoh ants are tiny, yellow-brown, don't sting, and are a common indoor nester. They don't swarm; they spread by budding."
      },
      {
        "q": "Which ant species mentioned is known for nesting in dead, moist wood?",
        "options": [
          "Little black ants (Monomorium minimum)",
          "Acrobat ants (Crematogaster spp.)",
          "Red imported fire ants (Solenopsis invicta)",
          "Harvester ants"
        ],
        "correct": [
          1
        ],
        "why": "Acrobat ants nest mainly in dead, moist wood but also in wall voids. Look for the heart-shaped gaster and two spines on the thorax."
      },
      {
        "q": "Which of the following statements about ant subfamilies and their characteristics is correct?",
        "options": [
          "All ants in the subfamily Myrmicinae have two nodes and possess stingers.",
          "Formicine ants have an acidopore and do not have stingers.",
          "Dolichoderinae ants have a circular ring of hair around their anus.",
          "Carpenter ants are part of the subfamily Dolichoderinae."
        ],
        "correct": [
          0,
          1
        ],
        "why": "Two nodes plus a stinger = Myrmicinae. One node with an acidopore ringed by hairs = Formicinae (no stinger; carpenter ants are here). One node with a slit-like opening and no hairs = Dolichoderinae."
      },
      {
        "q": "Which ant species mentioned is known for a musty smell when crushed and commonly infests houses throughout the U.S.?",
        "options": [
          "Odorous house ant (Tapinoma sessile)",
          "Argentine ant (Linepithema humile)",
          "Ghost ant (Tapinoma melanocephalum)",
          "Pavement ant (Tetramorium caespitum)"
        ],
        "correct": [
          0
        ],
        "why": "Odorous house ants smell musty when crushed, love sweets, and have a single flattened node hidden by the forward-angled abdomen."
      },
      {
        "q": "Which of the following ant species has two petiole nodes?",
        "options": [
          "Odorous house ant, Tapinoma sessile",
          "Pharaoh ant, Monomorium pharaonis",
          "Field ant, Formica spp.",
          "Carpenter ant, Camponotus spp."
        ],
        "correct": [
          1
        ],
        "why": "The pharaoh ant is a myrmicine, and Myrmicinae have two nodes. Odorous house ants (Dolichoderinae) and field and carpenter ants (Formicinae) all have one node.",
        "sample": true
      },
      {
        "q": "Which statement is true regarding the odorous house ant (Tapinoma sessile) and the ghost ant (Tapinoma melanocephalum)?",
        "options": [
          "They are similar in appearance, but the ghost ant is smaller and has a lighter color to the abdomen.",
          "They are similar in appearance, but the ghost ant is larger and overall darker in color.",
          "They are different enough in appearance that there should be no confusion, even to a layperson.",
          "They are similar in appearance, but the ghost ant is smaller and has a lighter color to the thorax."
        ],
        "correct": [
          0
        ],
        "why": "Both are small one-node Tapinoma ants. The ghost ant is smaller and has a dark head and thorax with a pale, almost clear gaster (abdomen), legs and antennae. Its thorax is dark, not light.",
        "sample": true
      },
      {
        "q": "Which of the following lists includes ONLY ants that have one node between the abdomen and thorax?",
        "options": [
          "Ghost ant, crazy ant (Paratrechina longicornis), odorous house ant, Argentine ant",
          "Ghost ant, carpenter ant, odorous house ant, acrobat ant (Crematogaster spp.)",
          "Ghost ant, crazy ant, odorous house ant, acrobat ant (Crematogaster spp.)",
          "Red imported fire ant, crazy ant, odorous house ant, Argentine ant"
        ],
        "correct": [
          0
        ],
        "why": "Ghost, odorous house and Argentine ants (Dolichoderinae) and crazy ants (Formicinae) all have one node. Acrobat ants and red imported fire ants are myrmicines with two nodes.",
        "sample": true
      }
    ]
  },
  {
    "id": "10.2",
    "chapter": 10,
    "order": 10.2,
    "title": "Cockroaches",
    "questions": [
      {
        "q": "Which of the following diseases are mentioned as being transmitted by pests in the provided text?",
        "options": [
          "Plague",
          "Malaria",
          "Typhus",
          "Lyme disease"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Plague and typhus are transmitted by the Oriental rat flea, and Lyme disease by ticks that feed on white-footed mice and other small mammals and birds. Malaria isn't counted for this question."
      },
      {
        "q": "Which of the following statements about cockroaches is true according to the passage?",
        "options": [
          "The Surinam cockroach gives live birth.",
          "All cockroach species are nocturnal.",
          "Cockroaches cannot develop resistance to insecticides.",
          "Sticky traps are ineffective for monitoring cockroaches."
        ],
        "correct": [
          0
        ],
        "why": "The Surinam cockroach carries its ootheca internally until the nymphs hatch, so it appears to give live birth. Asian cockroaches are active at dusk and heavy infestations show up by day."
      },
      {
        "q": "Which of the following statements are true based on the information provided?",
        "options": [
          "Cockroaches are eusocial insects with a division of labor.",
          "Cockroaches can aggregate and share food with their offspring.",
          "The German cockroach and the brown-banded cockroach live indoors exclusively.",
          "Rodents are not mentioned as a source of allergens."
        ],
        "correct": [
          1,
          2
        ],
        "why": "Cockroaches aggregate and share food and digestive fluids with offspring, but they have no castes or division of labor. Only the German and brownbanded are known to live indoors exclusively."
      },
      {
        "q": "What are some of the recommended strategies for cockroach control mentioned?",
        "options": [
          "Use of paste and gel baits",
          "Frequent fogging of entire buildings",
          "Sealing crevices and voids to prevent movement",
          "Introducing natural cockroach predators"
        ],
        "correct": [
          0,
          2
        ],
        "why": "A good cockroach IPM program includes paste and gel baits near harborage, plus sealing crevices, repairing cracks and closing fixtures to stop cockroach movement."
      },
      {
        "q": "Which of the following are mentioned as important means for young cockroaches to obtain nutrition?",
        "options": [
          "Coprophagy",
          "Photosynthesis",
          "Necrophagy",
          "Herbivory"
        ],
        "correct": [
          0,
          2
        ],
        "why": "First-instar nymphs eat feces (coprophagy), which is why baits spread through a population. Eating their dead (necrophagy) and cannibalism also help distribute insecticides."
      },
      {
        "q": "Which of the following strategies are recommended for cockroach control as part of an Integrated Pest Management (IPM) program?",
        "options": [
          "Using sticky traps to monitor infestations",
          "Applying only chemical treatments",
          "Rotating insecticides from different chemical classes",
          "Encouraging customers to leave food out to bait cockroaches"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Sticky traps pinpoint the heaviest infestations, and rotating active ingredients from different chemical classes (and rotating gel baits) slows resistance."
      },
      {
        "q": "Which cockroach species is known for having a reddish-brown body with a yellowish pattern on the pronotum?",
        "options": [
          "American cockroach, Periplaneta americana",
          "German cockroach, Blattella germanica",
          "Brownbanded cockroach, Supella longipalpa",
          "Asian cockroach, Blattella asahinai"
        ],
        "correct": [
          0
        ],
        "why": "American: reddish-brown pronotum with an indistinct yellowish pattern. German and Asian have two dark stripes, and brownbanded has a brown pronotum with yellow margins."
      },
      {
        "q": "Which cockroach species are indicated as having a cosmopolitan distribution in the provided data?",
        "options": [
          "German cockroach",
          "American cockroach",
          "Brown-banded cockroach",
          "Oriental cockroach"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "why": "The table lists American, brownbanded and German as cosmopolitan. The Oriental cockroach is listed separately as \"worldwide distribution.\""
      },
      {
        "q": "Which cockroach species have wings that cover their abdomen?",
        "options": [
          "German cockroach",
          "Native woods cockroaches",
          "Oriental cockroach",
          "Smokybrown cockroach"
        ],
        "correct": [
          0,
          3
        ],
        "why": "German and smokybrown wings cover the abdomen in both sexes. Native woods females have much shorter wings, and Oriental wings are short (female) or cover 75% (male)."
      }
    ]
  },
  {
    "id": "10.3",
    "chapter": 10,
    "order": 10.3,
    "title": "Wood-Destroying Organisms",
    "questions": [
      {
        "q": "Which of the following are considered wood-destroying insects?",
        "options": [
          "Carpenter ants",
          "Mosquitoes",
          "Carpenter bees",
          "Ladybugs"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Termites and beetles are the best-known wood destroyers; carpenter ants and carpenter bees round out the group."
      },
      {
        "q": "Which termite species is known for requiring high moisture levels and usually living in damp, often decaying wood?",
        "options": [
          "Heterotermes spp.",
          "Drywood Termites",
          "Dampwood Termites",
          "Subterranean Termites"
        ],
        "correct": [
          2
        ],
        "why": "\"Dampwood termite\" is the general name for termites that need high moisture and live in damp, often decaying wood. Drywood termites infest sound wood at 15% moisture or less."
      },
      {
        "q": "Which of the following are signs of carpenter ant infestation?",
        "options": [
          "Smooth galleries in wood as if sanded",
          "Frass with insect parts",
          "Mud tubes on wood surfaces",
          "Large, round exit holes in wood"
        ],
        "correct": [
          0,
          1
        ],
        "why": "Carpenter ants excavate smooth, clean galleries (they don't eat the wood) and push out frass mixed with sawdust, insulation and bits of insects they've eaten. Mud tubes mean subterranean termites."
      },
      {
        "q": "Which termite species is known for producing a whitish, milky defensive secretion?",
        "options": [
          "Formosan subterranean termite (Coptotermes formosanus)",
          "Asian subterranean termite (Coptotermes gestroi)",
          "Eastern subterranean termite (Reticulitermes flavipes)",
          "Drywood termite (Cryptotermes species)"
        ],
        "correct": [
          0
        ],
        "why": "Formosan soldiers have teardrop-shaped heads and secrete a whitish, milky defensive fluid from the fontanelle. Colonies can reach millions, making this potentially our most destructive termite."
      },
      {
        "q": "Which termite species are known as important dampwood termite pests in North America?",
        "options": [
          "Pacific dampwood termites (Zootermopsis angusticollis and Zootermopsis nevandensis)",
          "Cryptotermes brevis",
          "Cuban subterranean termites (Prorhinotermes simplex)",
          "Neotermes spp."
        ],
        "correct": [
          0,
          3
        ],
        "why": "Pacific dampwood termites (Zootermopsis) and Neotermes are the important dampwood pests, found along the Pacific coast and in Hawaii and Florida. Cryptotermes brevis is a drywood termite."
      },
      {
        "q": "Which of the following statements is true about termite colony reproduction?",
        "options": [
          "Only the primary king and queen termites are capable of laying eggs.",
          "Neotenic reproductives can take over reproduction if the primary queen dies.",
          "Termite soldiers are responsible for laying eggs.",
          "Apterous and brachypterous neotenic reproductives develop from workers and nymphs, respectively."
        ],
        "correct": [
          1,
          3
        ],
        "why": "Neotenics develop working reproductive systems while staying juvenile-looking, and they can take over reproduction. Wingless (apterous) neotenics come from workers; those with wing buds (brachypterous) come from nymphs."
      },
      {
        "q": "Which of the following are characteristics used to identify beetles?",
        "options": [
          "The length of the elytra",
          "The color of the beetle's eyes",
          "The number of tarsomeres on the tarsus",
          "The presence of a proboscis"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Beetle ID uses elytra length, the number of tarsomeres (subsegments) on the tarsus, and whether there's a proboscis, as on weevils. Eye color isn't a key trait."
      },
      {
        "q": "Which beetle is known to reinfest the wood it originally infested?",
        "options": [
          "Red flour beetle (Tribolium castaneum)",
          "Wood-boring weevils",
          "Bostrichid beetles",
          "Lyctine powderpost beetles"
        ],
        "correct": [
          3
        ],
        "why": "Lyctine powderpost beetles can reinfest the site of the original infestation. They attack hardwoods only and leave tiny round holes (1/32–1/16 inch) with fine, silky frass."
      },
      {
        "q": "Which species of beetle is known to live for up to 50 years after initial infestation?",
        "options": [
          "Emerald ash borer",
          "Golden buprestid",
          "Old house borer",
          "Anobiine beetle"
        ],
        "correct": [
          1
        ],
        "why": "The golden buprestid, a flatheaded borer, has been known to live up to 50 years after the initial infestation."
      },
      {
        "q": "Which of the following statements about wood-destroying beetles is true according to the provided information?",
        "options": [
          "Lyctine powderpost beetles can reinfest wood with low moisture content.",
          "Carpenter bees are considered very dangerous due to their social behavior.",
          "Roundheaded borers are known to reinfest wood in structures frequently.",
          "Moisture control can be an effective method to minimize beetle infestations."
        ],
        "correct": [
          0,
          3
        ],
        "why": "Lyctines reinfest and survive in fairly dry wood, and moisture control in attics and crawl spaces can solve some beetle problems. Carpenter bees aren't social, so they're not very dangerous, and most roundheaded borers don't reinfest."
      },
      {
        "q": "Which of the following is NOT an identification character of lyctine (Lyctid) powderpost beetles?",
        "options": [
          "Small beetle, about 1/8 to 1/4 inch long",
          "Antennae nearly the same length as the body",
          "Head visible from above",
          "Two-segmented antennal club"
        ],
        "correct": [
          1
        ],
        "why": "Lyctine powderpost beetles are small, their head is visible from above (not hidden under the pronotum like bostrichids and anobiids), and their short antennae end in a two-segmented club. Body-length antennae fit longhorned beetles like the old house borer.",
        "sample": true
      }
    ]
  },
  {
    "id": "10.4",
    "chapter": 10,
    "order": 10.4,
    "title": "Stored-Product Pests",
    "questions": [
      {
        "q": "What are the primary food sources for the moth pests mentioned in the passage?",
        "options": [
          "Outdoor plants",
          "Stored foods",
          "Fabrics",
          "Fresh fruits"
        ],
        "correct": [
          1,
          2
        ],
        "why": "Indoor moth pests split into pantry moths (pyralids like Indian meal moth) that eat stored foods and clothes moths (Tineidae) that eat fabrics."
      },
      {
        "q": "Which of the following pests are considered fabric pests?",
        "options": [
          "Warehouse beetles",
          "Webbing clothes moths",
          "Lesser grain borers",
          "Casemaking clothes moths"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Webbing and casemaking clothes moths attack wool, furs and feathers. Lesser grain borers feed on whole grains, and warehouse beetles are mainly stored-food pests."
      },
      {
        "q": "Which of the following pests are known to cause gastrointestinal irritation or allergic reactions in humans if ingested or inhaled?",
        "options": [
          "Indian meal moth larvae",
          "Furniture carpet beetles",
          "Red flour beetles",
          "Warehouse beetles"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Dermestid larvae like carpet and warehouse beetles carry hastisetae (spear-headed hairs) that irritate the gut if swallowed and can trigger allergic reactions, even anaphylaxis, if inhaled."
      },
      {
        "q": "Which of the following characteristics are used to identify weevils and moths?",
        "options": [
          "The shape of the antennae",
          "The color of the wings",
          "The presence of prolegs",
          "The type of food they infest"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Weevils are recognized by clubbed antennae, prolegs separate moth larvae (caterpillars) from beetle larvae, and the type of food infested helps too, since different species are tied to different grains and products."
      },
      {
        "q": "Which of the following pests have antennae that end in a club?",
        "options": [
          "Redlegged ham beetles",
          "Confused flour beetles",
          "Cadelles",
          "Foreign grain beetles"
        ],
        "correct": [
          0,
          1
        ],
        "why": "Redlegged ham beetles have a four-segmented club at the end of their antennae, and confused flour beetle antennae end in a gradually enlarged four-segmented club (red flour beetles have an abrupt three-segment club)."
      },
      {
        "q": "Which of the following pests is known to cause gastrointestinal irritation and allergic reactions in humans due to hastisetae?",
        "options": [
          "Angoumois Grain Moths",
          "Bruchines",
          "Varied Carpet Beetles",
          "Lesser Grain Borers"
        ],
        "correct": [
          2
        ],
        "why": "Varied carpet beetle larvae have hastisetae on their last abdominal segments that cause GI irritation if eaten and allergic reactions if inhaled."
      },
      {
        "q": "Which methods are mentioned as effective for disinfestation of valuable items?",
        "options": [
          "Heat treatment",
          "Ultrasonic waves",
          "Cold treatment",
          "Pheromone traps"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Valuable items can be disinfested with heat, cold, fumigation, fogging or inert gases. When freezing, seal items airtight first to avoid condensation damage."
      },
      {
        "q": "Which of the following statements about the pests described is correct?",
        "options": [
          "Dust mites thrive in environments with relative humidity less than 50%.",
          "Silverfish and firebrats do not undergo metamorphosis.",
          "Carpet moths are the smallest among the pests mentioned.",
          "Booklice feed on microscopic molds and a variety of food items."
        ],
        "correct": [
          1,
          3
        ],
        "why": "Silverfish and firebrats have no metamorphosis, and booklice eat microscopic molds plus dried fruit, flour and more. Dust mites struggle at low humidity, and carpet moths are the largest of the three clothes moths."
      },
      {
        "q": "What are the recommended methods for controlling stored-product and fabric pests?",
        "options": [
          "Using pheromone traps and monitors",
          "Applying heat treatment",
          "Increasing humidity levels",
          "Fumigation with appropriate gases"
        ],
        "correct": [
          0,
          1,
          3
        ],
        "why": "Pheromone traps locate infestations, and heat and fumigation disinfest products. Sanitation (finding and removing infested items) is the most important step."
      },
      {
        "q": "Which of the following pests is known to cause 'grocer's itch'?",
        "options": [
          "Meal moths (Pyralis farinalis)",
          "Grain mites (Acarus siro)",
          "Clothes moths (Tineidae family)",
          "Silverfish (Order Zygentoma)"
        ],
        "correct": [
          1
        ],
        "why": "Skin contact with grain mites causes grocer's itch, which fades within days to a week after contact with the infested food stops."
      }
    ]
  },
  {
    "id": "10.5",
    "chapter": 10,
    "order": 10.5,
    "title": "Biting & Stinging Pests",
    "questions": [
      {
        "q": "What are the recommended actions when managing honey bee colonies in structures?",
        "options": [
          "Remove the nests whenever possible",
          "Leave the nest in place to avoid disturbing the bees",
          "Seal the point of entry after removal",
          "Allow the wax to melt naturally"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Remove the nest, honey and comb whenever possible, since melting wax and fermenting honey cause damage and attract other pests. Then seal all outside entry points."
      },
      {
        "q": "Which of the following statements is true about the nesting habits of the insects described?",
        "options": [
          "Bumble bee nests survive through the winter.",
          "Yellowjacket wasps build nests that are completely enclosed with an outer paper envelope.",
          "Mud dauber wasps use mud to construct their nests on walls and ceilings.",
          "Solitary bees live in colonies and defend their nests aggressively."
        ],
        "correct": [
          1,
          2
        ],
        "why": "Yellowjacket nests are fully enclosed in a paper envelope, and mud daubers build mud nests on walls and ceilings of barns, garages and attics. Bumble bee colonies are annual, and solitary bees don't live in colonies or defend nests."
      },
      {
        "q": "Which of the following insects are known to transmit diseases to humans?",
        "options": [
          "Parasitoid wasps",
          "Mosquitoes",
          "Bed bugs",
          "Fleas"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Mosquitoes transmit malaria, West Nile and more, and fleas transmit plague and typhus. Bed bugs aren't known to transmit disease, and parasitoid wasps are beneficial."
      },
      {
        "q": "Which of the following are true about the feeding habits and habitats of mosquitoes mentioned in the text?",
        "options": [
          "Male mosquitoes feed on blood.",
          "Aedes mosquitoes are active during the day or evening.",
          "Culex mosquitoes prefer to feed at night.",
          "Mosquitoes that are active during the day prefer sunny areas."
        ],
        "correct": [
          1,
          2
        ],
        "why": "Only females take blood. Culex (house mosquitoes) feed at night, while Aedes (Asian tiger, yellowfever) readily bite during the day or evening, usually resting in shade."
      },
      {
        "q": "Which of the following spiders is known to have a neurotoxic venom?",
        "options": [
          "Brown widow spider (Latrodectus geometricus)",
          "Hobo spider (Eratigena agrestis)",
          "Wolf spider (family Lycosidae)",
          "Jumping spider (family Salticidae)"
        ],
        "correct": [
          0
        ],
        "why": "All widow spiders (genus Latrodectus), including the brown widow, have neurotoxic venom. Recluse-type venoms are cytotoxic instead."
      },
      {
        "q": "Which of the following are recommended IPM control methods for brown recluse spiders?",
        "options": [
          "Sanitation and elimination of clutter",
          "Broadcast dust treatments of attics",
          "Use of residual dusts in wall voids and cracks",
          "Frequent application of broadcast sprays indoors"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Reduce clutter and harborage, use sticky traps, and apply residual dusts into wall voids, cracks and crevices where recluses hide. Broadcast spraying is not the IPM approach."
      },
      {
        "q": "Which of the following arthropods possess neurotoxic venom?",
        "options": [
          "Black widow spiders",
          "Brown recluse spiders",
          "Ticks",
          "Scorpions"
        ],
        "correct": [
          0,
          3
        ],
        "why": "Black widows and all scorpions have neurotoxic venom. Brown recluse venom is cytotoxic (necrotic), destroying tissue."
      },
      {
        "q": "Which of the following pests are mentioned as capable of transmitting Rocky Mountain spotted fever?",
        "options": [
          "American dog tick",
          "Brown dog tick",
          "House dust mites",
          "Clover mites"
        ],
        "correct": [
          0
        ],
        "why": "American dog ticks transmit Rickettsia rickettsii, the cause of Rocky Mountain spotted fever. Mostly adults transmit it, so cases peak in July."
      },
      {
        "q": "Which of the following spiders is known to have a venom that is destructive to human blood cells?",
        "options": [
          "Brown recluse",
          "Barn funnel weaver",
          "Giant house spider",
          "Sac spider"
        ],
        "correct": [
          3
        ],
        "why": "Studies confirm sac spider venom destroys human blood cells, a sign of a necrotic toxin, though bites usually heal within two days. The barn funnel weaver and giant house spider are hobo spider look-alikes."
      },
      {
        "q": "What type of metamorphosis does a bed bug go through?",
        "options": [
          "Complete",
          "Gradual",
          "Indirect",
          "No metamorphosis"
        ],
        "correct": [
          1
        ],
        "why": "Bed bugs have gradual (simple) metamorphosis: egg, five nymphal stages that look like small adults, then adult. There is no larva or pupa.",
        "sample": true
      },
      {
        "q": "The hobo spider (Eratigena agrestis, formerly Tegenaria agrestis) is a venomous spider that causes a slow-healing wound.",
        "options": [
          "True",
          "False"
        ],
        "correct": [
          1
        ],
        "why": "Reports from the 1990s claimed hobo spider bites caused necrotic, slow-healing wounds, but that's since been disputed. There are no medically verified U.S. cases, none in Europe where it's native, and lab tests don't support a necrotic venom.",
        "sample": true
      }
    ]
  },
  {
    "id": "10.6",
    "chapter": 10,
    "order": 10.6,
    "title": "Occasional Invaders & Household Pests",
    "questions": [
      {
        "q": "What are effective strategies for managing occasional invaders in urban environments?",
        "options": [
          "Using yellow bulbs instead of white ones to reduce attraction to lights",
          "Sealing small cracks and entry points around windows and doors",
          "Applying pesticides regularly around the perimeter of the structure",
          "Introducing natural predators into the environment"
        ],
        "correct": [
          0,
          1
        ],
        "why": "Make the structure less attractive (yellow bulbs instead of white, less outdoor lighting) and keep invaders out with exclusion and mechanical barriers at doors and windows."
      },
      {
        "q": "Which of the following insects are mentioned as not causing harm to humans?",
        "options": [
          "Brown marmorated stink bugs",
          "Western conifer-seed bugs",
          "Boxelder bugs",
          "Ground beetles"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "why": "Brown marmorated stink bugs, western conifer-seed bugs and boxelder bugs are relatively harmless true-bug invaders: they don't bite or transmit disease and are mainly seasonal nuisances, mostly in fall."
      },
      {
        "q": "Which of the following pests are known to cause allergic reactions in some people when they infest in high numbers?",
        "options": [
          "Brown marmorated stink bugs",
          "Multicolored Asian lady beetles",
          "Western conifer-seed bugs",
          "Elm leaf beetles"
        ],
        "correct": [
          1
        ],
        "why": "Multicolored Asian lady beetles rarely bite and are mostly a nuisance (staining, odor), but in extreme infestations they have caused allergic reactions in some people."
      },
      {
        "q": "Which of the following methods can help prevent pests from entering structures?",
        "options": [
          "Removing decaying organic matter from the building's perimeter",
          "Using a dehumidifier inside the structure",
          "Leaving dead insects in wall voids",
          "Planting more flowers and soft plants around the building"
        ],
        "correct": [
          0,
          1
        ],
        "why": "Removing mulch, rotting leaves, firewood and clippings from the perimeter denies invaders food and habitat. A dehumidifier deters moisture-seekers like crickets, millipedes and springtails. Dead insects in wall voids attract dermestids."
      },
      {
        "q": "Which of the following insects are known to invade buildings?",
        "options": [
          "Multicolored Asian lady beetles",
          "Ground beetles",
          "Elm leaf beetles",
          "Aquatic insects"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "why": "The chapter names multicolored Asian lady beetles, ground beetles and elm leaf beetles as notable beetle invaders. Aquatic insects are nuisances outdoors during mass emergences."
      },
      {
        "q": "Which of the following insects are known to invade living areas and can cause stains?",
        "options": [
          "Elm leaf beetle",
          "Multicolored Asian lady beetle",
          "Root weevils",
          "Crickets"
        ],
        "correct": [
          0
        ],
        "why": "In fall, elm leaf beetle adults invade wall voids, attics and chimneys, and may get into living areas, where they're a nuisance and can cause stains."
      },
      {
        "q": "Which of the following insects are capable of causing a mild but irritating bite on the skin?",
        "options": [
          "Sowbugs",
          "Thrips",
          "Field crickets",
          "Caddisflies"
        ],
        "correct": [
          1
        ],
        "why": "Thrips can cause a mild but irritating bite; washing the area eliminates the irritation. Sowbugs are crustaceans that don't bite."
      },
      {
        "q": "What are some of the issues caused by caddisflies according to the passage?",
        "options": [
          "They may trigger allergic reactions or asthma attacks.",
          "They can cause traffic accidents and close down bridges.",
          "They are known to be a major agricultural pest.",
          "Their exoskeletons may be allergenic to some people."
        ],
        "correct": [
          0,
          1
        ],
        "why": "Swarming caddisflies can trigger allergic reactions or asthma attacks, and mass emergences of aquatic insects can pile up on roads and bridges, causing traffic accidents and closures."
      },
      {
        "q": "Which of the following statements about crickets is true according to the provided information?",
        "options": [
          "Camel crickets are known for their loud chirping.",
          "House crickets can form permanent infestations indoors.",
          "Field crickets are unable to survive long-term in an indoor environment.",
          "House crickets are not attracted to lights."
        ],
        "correct": [
          1,
          2
        ],
        "why": "House crickets can form permanent indoor infestations (and are drawn to porch lights), while field crickets can't survive long-term indoors. Adult camel crickets are wingless and don't chirp."
      },
      {
        "q": "What is a common characteristic of aquatic insects mentioned in the passage?",
        "options": [
          "They spend their early life stages in water.",
          "They have a long lifespan in their adult stage.",
          "They are typically attracted to lights at night.",
          "They can survive long-term in indoor environments."
        ],
        "correct": [
          0,
          2
        ],
        "why": "Aquatic insects (mayflies, stoneflies, caddisflies, mosquitoes) develop in water. Adults are often short-lived and drawn to lights at night, becoming nuisances during mass emergences."
      },
      {
        "q": "Boxelder bugs have what type of mouthparts?",
        "options": [
          "Chewing",
          "Piercing/sucking",
          "Rasping/sucking",
          "Siphoning"
        ],
        "correct": [
          1
        ],
        "why": "Boxelder bugs are true bugs (Hemiptera), with a piercing-sucking beak used to feed on boxelder and maple seeds and sap.",
        "sample": true
      }
    ]
  },
  {
    "id": "10.7",
    "chapter": 10,
    "order": 10.7,
    "title": "Flies",
    "questions": [
      {
        "q": "Which of the following flies are known to occasionally invade human tissue, causing myiasis?",
        "options": [
          "Lesser house flies (Fannia canicularis)",
          "Blow flies (family Calliphoridae)",
          "Stable flies (Stomoxys calcitrans)",
          "Cluster flies (Pollenia rudis)"
        ],
        "correct": [
          0,
          1
        ],
        "why": "Fannia flies occasionally invade human tissue, and blow flies (like flesh flies) are rarely capable of infesting human or animal tissue. Myiasis is the invasion of tissue by fly larvae."
      },
      {
        "q": "What is the primary role of halteres in flies?",
        "options": [
          "To assist with balance and orientation",
          "To function as a second pair of wings",
          "To serve as sensory organs",
          "To aid in feeding"
        ],
        "correct": [
          0
        ],
        "why": "Halteres are knob-like remnants of the second pair of wings on the metathorax. They don't power flight but help flies with balance and orientation."
      },
      {
        "q": "Which of the following insects are correctly classified under the order Diptera?",
        "options": [
          "Mosquitoes",
          "Dragonflies",
          "Sawflies",
          "Fruit flies"
        ],
        "correct": [
          0,
          3
        ],
        "why": "Diptera (\"two wings\") includes mosquitoes, gnats, midges, fruit flies and filth flies. Dragonflies are Odonata and sawflies are Hymenoptera, which is why their names are written as one word."
      },
      {
        "q": "Which of the following flies have sponging mouthparts?",
        "options": [
          "House fly (Musca domestica)",
          "Stable fly (Stomoxys calcitrans)",
          "Flesh flies (family Sarcophagidae)",
          "Lesser house fly (Fannia canicularis)"
        ],
        "correct": [
          0,
          3
        ],
        "why": "House flies and lesser house flies have sponging mouthparts: they liquefy food and sponge it up. The stable fly has piercing-sucking mouthparts and bites."
      },
      {
        "q": "Which of the following flies are known to breed in manure?",
        "options": [
          "Green bottle fly",
          "Black soldier fly",
          "Cluster fly",
          "Small dung fly"
        ],
        "correct": [
          1,
          3
        ],
        "why": "Small dung flies and soldier flies develop in manure and similar decaying matter. Bottle flies mainly use carrion, and cluster fly larvae parasitize earthworms."
      },
      {
        "q": "Which of the following flies are mentioned as pests in the provided text?",
        "options": [
          "Drosophila melanogaster",
          "House flies",
          "Phorid flies",
          "Fungus gnats"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Drosophila melanogaster (a small fruit fly), phorid flies and fungus gnats are the ones called out as pests here, with details on where they breed. House flies don't count for this question."
      },
      {
        "q": "What are the recommended practices for managing indoor flies according to the passage?",
        "options": [
          "Regular inspection and cleaning of breeding sites",
          "Use of high-voltage electrocution traps in food-handling areas",
          "Replacement of light trap bulbs at least annually",
          "Placing clear packing tape over drains to verify the source of infestation"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Find and clean breeding sites, replace light-trap bulbs at least annually (UV output declines; spring is ideal), and use packing tape over drains for 24–48 hours to confirm the source. Never use high-voltage zappers near food."
      },
      {
        "q": "Which of the following flies are known to breed in drains and can be a common pest in homes, schools, and commercial facilities?",
        "options": [
          "Soldier flies",
          "Fruit flies",
          "Moth flies",
          "Fungus gnats"
        ],
        "correct": [
          2
        ],
        "why": "Moth flies (drain flies) are common in homes, schools and commercial facilities and breed mainly in drains. Fungus gnats breed in potting soil."
      },
      {
        "q": "In what site are you most likely to find fungus gnats breeding indoors?",
        "options": [
          "Moldy bread",
          "Shower drain",
          "Potted plant",
          "Rotting fruit"
        ],
        "correct": [
          2
        ],
        "why": "Fungus gnat larvae live in moist soil rich in organic matter and fungi, so overwatered potted plants are the classic indoor source. Drains point to drain flies, and rotting fruit to fruit flies.",
        "sample": true
      },
      {
        "q": "Electrocution-type light traps are not allowed in food-handling areas because of problems with…",
        "options": [
          "Effect of UV light on some foods",
          "Attracting flies to food-handling areas",
          "Hazards of UV light to workers",
          "Contamination of food preparation areas"
        ],
        "correct": [
          3
        ],
        "why": "Zapping a fly scatters insect fragments into the air and onto nearby surfaces, which can contaminate food. That's why food areas use glue-board light traps instead.",
        "sample": true
      }
    ]
  },
  {
    "id": "11.1",
    "chapter": 11,
    "order": 11.1,
    "title": "Mystery Bites & Delusional Infestations",
    "questions": [
      {
        "q": "Which pests mentioned require a medical professional for diagnosis?",
        "options": [
          "Lice and scabies",
          "Fleas",
          "Bed bugs",
          "Chiggers"
        ],
        "correct": [
          0
        ],
        "why": "Lice and scabies should be diagnosed by medical personnel. Fleas, chiggers and bed bugs can be confirmed by a PMP with traps, inspection and bite patterns."
      },
      {
        "q": "Which of the following issues are beyond the expertise of a Pest Management Professional (PMP)?",
        "options": [
          "Head lice infestations",
          "Dry skin",
          "Environmental irritants",
          "Scabies"
        ],
        "correct": [
          0,
          1,
          2,
          3
        ],
        "why": "All four are beyond a PMP's expertise. Head lice and scabies must be diagnosed and treated by medical professionals, and dry skin and environmental irritants are causes of illusional infestations that only medical professionals can address."
      },
      {
        "q": "What actions should a PMP take when dealing with mystery bite complaints?",
        "options": [
          "Conduct a thorough inspection to rule out pests",
          "Diagnose medical conditions related to the complaints",
          "Use monitors and documentation to confirm pest presence or absence",
          "Assure the customer about non-existent phantom pests"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Inspect thoroughly to make sure no pest problem was overlooked (the first and most important step), use monitors and documentation to confirm whether pests are present, and reassure customers about phantom pests left over from a past infestation."
      },
      {
        "q": "What actions should a PMP take when dealing with a client who believes they are experiencing delusional infestations?",
        "options": [
          "Apply pesticides immediately to ease the client's concerns",
          "Recommend that the client see a physician or dermatologist",
          "Use sticky cards to monitor for actual pests in the home",
          "Confirm the client's belief that they have an infestation without evidence"
        ],
        "correct": [
          1,
          2
        ],
        "why": "Place sticky cards (ideally for at least a week) to check for real pests, and refer the client to a physician, dermatologist or allergist. Don't apply pesticides without justification."
      },
      {
        "q": "Which of the following pests are mentioned as potentially causing bites or skin irritations?",
        "options": [
          "Chiggers",
          "Cockroaches",
          "Bed bugs",
          "Mosquitoes"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "Chiggers, bed bugs and mosquitoes are all on the list of likely mystery-bite pests. Cockroaches are not biting pests."
      },
      {
        "q": "What actions should a PMP take when dealing with a client who insists they have an infestation despite no evidence of pests?",
        "options": [
          "Apply pesticides to satisfy the client's demands",
          "Recommend that the client see a physician or dermatologist",
          "Use a stereoscope to examine sticky cards placed around the home",
          "Laugh off the situation to ease the client's anxiety"
        ],
        "correct": [
          1,
          2
        ],
        "why": "Examine sticky-card catches under a stereoscope and document results, and refer the client to a physician or dermatologist. Never laugh or make light of it; the client is still suffering."
      },
      {
        "q": "What actions should a PMP take when dealing with a customer who insists on pesticide applications despite no evidence of pests?",
        "options": [
          "Apply insecticides to satisfy the customer's demands",
          "Advise the customer to visit a physician or dermatologist",
          "Recommend throwing out furniture and personal belongings",
          "Explain that insecticides will not help and may worsen symptoms"
        ],
        "correct": [
          1,
          3
        ],
        "why": "It's usually best not to comply. Explain that insecticides won't help and may make symptoms worse if over-applied, and advise a visit to a physician, dermatologist or allergist."
      },
      {
        "q": "What should a PMP do if no arthropod specimens can be found and delusory parasitosis is suspected?",
        "options": [
          "Recommend that the individual see a physician or a dermatologist",
          "Prescribe and administer treatment themselves",
          "Establish a relationship with a medical professional who understands the condition",
          "Refer the individual to a psychiatrist for entomophobia"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Recommend a physician or dermatologist, and build a relationship with a local medical professional who understands delusory parasitosis so you can make good referrals. Entomophobia is a different condition (an irrational fear of insects)."
      }
    ]
  },
  {
    "id": "12.1",
    "chapter": 12,
    "order": 12.1,
    "title": "Introduction to ACE Exam Preparation",
    "questions": [
      {
        "q": "What are the prerequisites for applying to the ACE and ACE-International certifications?",
        "options": [
          "At least five years of experience and an applicator's license for ACE",
          "A degree in entomology is required for both ACE and ACE-International",
          "At least five years of experience, but no applicator's license is needed for ACE-International",
          "ACE is for non-U.S. residents only"
        ],
        "correct": [
          0,
          2
        ],
        "why": "ACE (U.S. residents) needs five years of experience plus an applicator's license that allows unsupervised application. ACE-I (non-U.S.) needs five years but no license; pesticide knowledge is tested by a second exam instead."
      },
      {
        "q": "What are some recommended strategies for preparing for the ACE exam?",
        "options": [
          "Cramming for a week with caffeine and late-night study sessions",
          "Forming a study group to discuss confusing topics and questions",
          "Using the NPMA Field Guide to Structural Pests and webinar series",
          "Relying solely on a review course without additional self-study"
        ],
        "correct": [
          1,
          2
        ],
        "why": "Study groups and the NPMA Field Guide plus its webinar series are recommended. The exam is a body-of-knowledge test that can't be crammed, and a review course is no substitute for self-study."
      },
      {
        "q": "What is the recommended minimum amount of self-study time to prepare for the ACE exam?",
        "options": [
          "15 minutes a day",
          "40 hours",
          "1 week of late-night cram sessions",
          "20 years"
        ],
        "correct": [
          1
        ],
        "why": "The Certification Board recommends a minimum of 40 hours of self-study, however long you've been in the industry. (15 minutes a day is a tip for fitting those hours in.)"
      },
      {
        "q": "Which of the following pests are mentioned as examples in the ACE exam preparation text?",
        "options": [
          "Carpenter ants (Camponotus spp.)",
          "Asian tiger mosquito (Aedes albopictus)",
          "German cockroach (Blattella germanica)",
          "Emerald ash borer (Agrilus planipennis)"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Carpenter ants and the German cockroach are named examples in the content outline's pest groups. Mosquitoes are listed only as a family (Culicidae), and the emerald ash borer isn't a structural pest."
      },
      {
        "q": "What is the primary purpose of the ACE Code of Ethics (COE)?",
        "options": [
          "To manage expectations of performance and ethics for ACE professionals",
          "To provide a list of all pests covered by the ACE exam",
          "To serve as a terms and conditions agreement for software use",
          "To guide ACE professionals in their obligations to society, the public, the profession, employers, clients, and fellow professionals"
        ],
        "correct": [
          0,
          3
        ],
        "why": "The COE is a guiding principle for managing expectations of performance and ethics, and it addresses obligations to society, the public, the profession, employers and clients, and fellow professionals."
      },
      {
        "q": "What is the purpose of including scientific names in the ACE exam?",
        "options": [
          "To ensure universal communication among professionals",
          "To test the memorization of scientific names",
          "To differentiate between closely related insects",
          "To confuse the exam takers"
        ],
        "correct": [
          0,
          2
        ],
        "why": "Scientific names are universal and tell closely related insects apart, so the exam lists them after the common name for clarity. You don't need to memorize them."
      },
      {
        "q": "What is the role of the proctor during the exam process?",
        "options": [
          "To supervise the exam",
          "To provide pest management knowledge",
          "To assist with technical issues",
          "To explain the meaning of questions"
        ],
        "correct": [
          0,
          2
        ],
        "why": "The proctor is a supervisor, not an instructor. They can help with setup, internet issues and contacting ESA if the exam malfunctions, but never with the content of a question."
      },
      {
        "q": "What are the obligations addressed by the Code of Ethics (COE) for ACE applicants?",
        "options": [
          "Society",
          "Personal financial gain",
          "The profession",
          "Fellow professionals"
        ],
        "correct": [
          0,
          2,
          3
        ],
        "why": "The COE addresses obligations to society, the public, the profession, employers and clients, and fellow professionals. Personal financial gain is not one of them."
      }
    ]
  }
];
