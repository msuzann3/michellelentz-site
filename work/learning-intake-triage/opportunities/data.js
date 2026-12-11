const opportunitySheets = [
  {
    "name": "Top Opportunities",
    "headers": [
      "AI Opportunity",
      "Bucket",
      "Focus",
      "What Problem is Solved?",
      "Why It Matters",
      "Now / Next / Later",
      "Impact",
      "Impact Measures",
      "Initial AI Approach",
      "Input",
      "Output",
      "Current Tech?",
      "Notes",
      "Ways of Working"
    ],
    "rows": [
      [
        "Learning Opportunity Discovery Assistant",
        "Ops – Intake",
        "Identifies the underlying learning need by guiding intake towards outcomes.",
        "Currently focus on tasks instead of outcomes",
        "Encourages consultative intake and clarifies business goals. Improves intake quality and problem definition, which affects every project downstream.",
        "Now",
        "H",
        "Stronger Alignment to Business\nGreater Operational Efficiency",
        "Structured discovery GPT/agent that asks consultative questions to unearth the outcomes and problem statement",
        "Business problem: What are we trying to solve? What other information do we have about the business need?",
        "Defined problem statement mapped to business outcomes",
        "Copilot \nPerplexity",
        "This goes back to an intake form, so I'm wondering if this shouldn't move to Next. This could also be the equivalent of leading IDs through a needs analysis and identifying the questions that need to be asked.",
        "Current Intake Design (proposed): Intake form feeds to project prioritization tracker. Project is validated and prioritize. Learning Partner engages. Intake Form feeds Part One of Scoping Checklist, Part Two of Scoping Checklist directs further needs analysis / scoping between Learning Partner and Business Partner. Scoping Checklist will then inform triage / next validation point (prioritization tracker / internal prioritization meeting). Project is either deprioritized / needs more information /not ready, or project is validated. Scoping Document feeds project charter and resources will be assigned per recommended solution."
      ],
      [
        "Learning Objective Generator",
        "Ops – Design",
        "Generates clear, measurable learning objectives to performance outcomes.",
        "Objectives are vague or not measurable",
        "Improves instructional clarity and measurable outcomes but mainly in the design phase.",
        "Now",
        "M",
        "Higher Quality in Learning Experience\nStronger Alignment to Business",
        "Bloom’s‑aligned objective generator with GPT /Agent",
        "Information from Needs Analysis or Discovery Assistant + modality if a course/module is what is needed.",
        "Suggested learning objectives aligned with Bloom's and using strong verbs.",
        "Copilot \nPerplexity",
        "These could be Stepped Agents: Step 1 Discovery Assistant, Step 2 Learning Modality Diagnostic, Step 3 Learning Objective Generator. As in prompt chaining, the answers from one could be fed into the other.",
        ""
      ],
      [
        "Design Document Builder",
        "Ops – Design",
        "Creates structured outlines for learning design documents and/or learning journeys.",
        "IDs struggle with structured design docs",
        "Accelerates design process and reduces blank‑page syndrome",
        "Now",
        "M",
        "Greater Operational Efficiency\nHigher Quality in Learning Experience",
        "GPT/Agent that generates design doc outline. Requires design doc template. If the answers are vague, the agent will prompt for more clarity in order to continue forward.",
        "Answers to each design doc field/section based on prior steps.",
        "MS Word doc with answers in Design Doc template.",
        "Copilot \nPerplexity",
        "Step 4 Design Doc",
        ""
      ],
      [
        "Instructional QA Checker",
        "Ops – Build",
        "Reviews learning content for instructional quality, clarity, and alignment, grammar and spelling.",
        "Content quality varies across projects",
        "Improves consistency and instructional quality",
        "Now",
        "M",
        "Higher Quality in Learning Experience\nGreater Operational Efficiency",
        "Structured review GPT/Agent  based on instructional integrity and/or approved style guide",
        "Full script and/or storyboard before building of eLearning or full instructor guide for ILT/VILT",
        "Notifications of instructional misalignment, spelling and grammatical errors",
        "Copilot \nPerplexity",
        "",
        ""
      ],
      [
        "Prompt Library",
        "All Buckets",
        "Provides a shared set of prompts to support consistent AI use across learning workflows.",
        "AI usage is inconsistent across the team",
        "Creates consistent AI usage and shared standards",
        "Now",
        "H",
        "Greater Operational Efficiency\nFaster Speed to Skill & Delivery",
        "Centralized prompt repository",
        "Each successful prompt entered in a SharePoint library with structured format: What problem does it solve? Was it based on a prior prompt? What version is this, if iterated?",
        "Library and versioning of prompts showing iteration",
        "SharePonit",
        "Will it be broken out by role?",
        ""
      ]
    ],
    "legend": [
      [
        "In this spreadsheet, Now/Next/Later pertains to when we should start the pilot as opposed to iterations of each.",
        ""
      ],
      [
        "Now",
        "High readiness, low complexity, and strong capability to implement immediately and begin learning through early pilots."
      ],
      [
        "Next",
        "Moderate readiness, moderate complexity, and developing team capability that will benefit from insights gained through initial pilots."
      ],
      [
        "Later",
        "Lower readiness, high complexity, or capabilities that the team has not yet developed and will require additional maturity before implementation."
      ],
      [
        "",
        "Now, Next, Later Input Measures"
      ],
      [
        "",
        "1. Readiness"
      ],
      [
        "",
        "2. Complexity"
      ],
      [
        "",
        "3. Capability"
      ],
      [
        "Impact Measures",
        ""
      ],
      [
        "High",
        "Significantly improves learning design quality, decision making, or team productivity across multiple stages  and dependencies of the work."
      ],
      [
        "Medium",
        "Improves efficiency or consistency within a specific step of the learning process."
      ],
      [
        "Low",
        "Provides incremental improvement or localized support for individual tasks."
      ]
    ]
  },
  {
    "name": "Ops-Intake",
    "headers": [
      "AI Opportunity",
      "Bucket",
      "Focus",
      "What Problem is Solved?",
      "Why It Matters",
      "Now / Next / Later",
      "Impact",
      "Impact Measures",
      "Initial AI Approach",
      "Input",
      "Output",
      "Notes"
    ],
    "rows": [
      [
        "Learning Opportunity Discovery Assistant",
        "Ops – Intake",
        "Identifies the underlying learning need by guiding intake towards outcomes.",
        "Currently focus on tasks instead of outcomes",
        "Encourages consultative intake and clarifies business goals. Improves intake quality and problem definition, which affects every project downstream.",
        "Now",
        "H",
        "Stronger Alignment to Business\nGreater Operational Efficiency",
        "Structured discovery GPT/agent that asks consultative questions to unearth the outcomes and problem statement",
        "Business problem: What are we trying to solve? What other information do we have about the business need?",
        "Defined problem statement mapped to business outcomes",
        ""
      ],
      [
        "Learning Solution Diagnostic",
        "Ops – Intake",
        "Leaning too heavily on training when maybe a different or simpler solution would improve the friction.",
        "Teams default to training even when another solution is better",
        "Prevents unnecessary training development and ensures the right solution is chosen early.",
        "Next",
        "H",
        "Greater Operational Efficiency Faster Speed to Skill and Delivery",
        "Decision-tree agent or app that asks questions to identify the needs of the client and the goals of the training.",
        "Information from Needs Analysis or Discovery Assistant",
        "Suggested modality and reasoning",
        ""
      ],
      [
        "Stakeholder Readiness Check",
        "Ops – Intake",
        "Scores where the SME/Stakeholder is in the process to identify if the project is ready for training development",
        "Projects that start before they have full information/access to SMEs",
        "Projects get started and then stall",
        "Later",
        "M",
        "Greater Operational Efficiency Stronger Alignment to Business",
        "Weighted diagnostic tool that scores answers to specific questions about where the project is in the development process",
        "Answers to diagnostic questions",
        "Score that denotes whether the project is ready for training to be developed and deployed, or needs to wait until more information is available",
        ""
      ],
      [
        "Project Scoping Assistant",
        "Ops – Intake",
        "Clarify in and out of scope",
        "Scope unclear at intake",
        "Improves planning",
        "Next",
        "M",
        "Greater Operational Efficiency Higher Quality in Learning Experience",
        "Review of design doc and Learning solution diagnostic to determine scope boundaries",
        "Design doc and Learning Solution Diagnostic results",
        "Defined scope and out of scope considerations specific to the project",
        "Alternatively, this could generate a SOW to use with the internal client so that everyone is on the same page as the project moves forward."
      ],
      [
        "Prioritization Assistant",
        "Ops – Intake",
        "Based on team-specific goals and OKRs, prioritizes incoming projects",
        "There is no set way to prioritize projects",
        "Allows for transparency with clients and process organization for team",
        "Later",
        "M",
        "Greater Operational Efficiency Stronger Alignment to Business",
        "Impact scoring assistant",
        "Answers to diagnostic questions",
        "Scored results that show suggested priorities",
        ""
      ]
    ],
    "legend": [
      [
        "In this spreadsheet, Now/Next/Later pertains to when we should start the pilot as opposed to iterations of each.",
        ""
      ],
      [
        "Now",
        "High readiness, low complexity, and strong capability to implement immediately and begin learning through early pilots."
      ],
      [
        "Next",
        "Moderate readiness, moderate complexity, and developing team capability that will benefit from insights gained through initial pilots."
      ],
      [
        "Later",
        "Lower readiness, high complexity, or capabilities that the team has not yet developed and will require additional maturity before implementation."
      ],
      [
        "",
        "Now, Next, Later Input Measures"
      ],
      [
        "",
        "1. Readiness"
      ],
      [
        "",
        "2. Complexity"
      ],
      [
        "",
        "3. Capability"
      ],
      [
        "Impact Measures",
        ""
      ],
      [
        "High",
        "Significantly improves learning design quality, decision making, or team productivity across multiple stages  and dependencies of the work."
      ],
      [
        "Medium",
        "Improves efficiency or consistency within a specific step of the learning process."
      ],
      [
        "Low",
        "Provides incremental improvement or localized support for individual tasks."
      ]
    ]
  },
  {
    "name": "Ops-Design",
    "headers": [
      "AI Opportunity",
      "Bucket",
      "Focus",
      "What Problem is Solved?",
      "Why It Matters",
      "Now / Next / Later",
      "Impact",
      "Impact Measures",
      "Initial AI Approach",
      "Input",
      "Output",
      "Notes"
    ],
    "rows": [
      [
        "Learning Objective Generator",
        "Ops – Design",
        "Generates clear, measurable learning objectives to performance outcomes.",
        "Objectives are vague or not measurable",
        "Improves instructional clarity and measurable outcomes but mainly in the design phase.",
        "Now",
        "M",
        "",
        "Bloom’s‑aligned objective generator with GPT /Agent",
        "Information from Needs Analysis or Discovery Assistant + modality if a course/module is what is needed.",
        "Suggested learning objectives aligned with Bloom's and using strong verbs.",
        ""
      ],
      [
        "Design Document Builder",
        "Ops – Design",
        "Creates structured outlines for learning design documents and/or learning journeys.",
        "IDs struggle with structured design docs",
        "Accelerates design process and reduces blank‑page syndrome",
        "Next",
        "M",
        "Greater Operational Efficiency Higher Quality in Learning Experience",
        "GPT/Agent that generates design doc outline. Requires design doc template. If the answers are vague, the agent will prompt for more clarity in order to continue forward.",
        "Answers to each design doc field/section based on prior steps.",
        "MS Word doc with answers in Design Doc template.",
        ""
      ],
      [
        "Course Outline Generator",
        "Ops – Design",
        "Courses are not consistent in format and structure",
        "Courses are difficult to structure",
        "Improves architecture of courses and accelerates course design",
        "Next",
        "H",
        "Greater Operational Efficiency Higher Quality in Learning Experience",
        "Course outline generator based on a structured template",
        "Project briefs, SME inputs, existing materials, learner data, previously generated objectives",
        "Course Outlie",
        ""
      ],
      [
        "Assessment Question Generator",
        "Ops – Design",
        "Ensures assessments are aligned with learning objectives",
        "Assessments are difficult to design and often not aligned to objectives",
        "Improves assessment quality and saves time",
        "Next",
        "M",
        "Greater Operational Efficiency Higher Quality in Learning Experience",
        "GPT/Agent that references learning objectives and course content to create aligned assessment questions",
        "Design doc, learning objectives, and course outline and/or content",
        "Aligned assessment questions",
        "This is an iteration of the learning objectives geneartor."
      ],
      [
        "Training Prototype Generator",
        "Ops – Design",
        "Designs best practices prompts to be used with AI Prototyping Agent (e.g., Figma) to support training prototype devleopment as part of storyboarding experience.",
        "Stakeholders often need more ways to visualize the end product of training if storyboard isn't sufficient",
        "Increases stakeholder buy-in, reduces design rework",
        "Next",
        "",
        "Greater Operational Efficiency Higher Quality in Learning Experience",
        "Prompts developed to support Figma, Replit usage",
        "",
        "",
        ""
      ]
    ],
    "legend": [
      [
        "In this spreadsheet, Now/Next/Later pertains to when we should start the pilot as opposed to iterations of each.",
        ""
      ],
      [
        "Now",
        "High readiness, low complexity, and strong capability to implement immediately and begin learning through early pilots."
      ],
      [
        "Next",
        "Moderate readiness, moderate complexity, and developing team capability that will benefit from insights gained through initial pilots."
      ],
      [
        "Later",
        "Lower readiness, high complexity, or capabilities that the team has not yet developed and will require additional maturity before implementation."
      ],
      [
        "",
        "Now, Next, Later Input Measures"
      ],
      [
        "",
        "1. Readiness"
      ],
      [
        "",
        "2. Complexity"
      ],
      [
        "",
        "3. Capability"
      ],
      [
        "Impact Measures",
        ""
      ],
      [
        "High",
        "Significantly improves learning design quality, decision making, or team productivity across multiple stages  and dependencies of the work."
      ],
      [
        "Medium",
        "Improves efficiency or consistency within a specific step of the learning process."
      ],
      [
        "Low",
        "Provides incremental improvement or localized support for individual tasks."
      ]
    ]
  },
  {
    "name": "Ops-Build",
    "headers": [
      "AI Opportunity",
      "Bucket",
      "Focus",
      "What Problem is Solved?",
      "Why It Matters",
      "Now / Next / Later",
      "Impact",
      "Impact Measures",
      "Initial AI Approach",
      "Input",
      "Output",
      "Notes"
    ],
    "rows": [
      [
        "Instructional QA Checker",
        "Ops – Build",
        "Reviews learning content for instructional quality, clarity, and alignment, grammar and spelling.",
        "Content quality varies across projects",
        "Improves consistency and instructional quality",
        "Now",
        "M",
        "Higher Quality in Learning Experience Greater Operational Efficiency",
        "Structured review GPT/Agent  based on instructional integrity and/or approved style guide",
        "Full script and/or storyboard before building of eLearning or full instructor guide for ILT/VILT",
        "Notifications of instructional misalignment, spelling and grammatical errors",
        ""
      ],
      [
        "Assessment Alignment Checker",
        "Ops - Build",
        "Verifies that all objectives were met and quizzed on",
        "Assessment questions may not match objectives",
        "Strengthens instructional integrity and reduces rework",
        "Next",
        "M",
        "Higher Quality in Learning Experience",
        "Comparison engine based on the Intake objective generator. Compares finished content with objectives and questions.",
        "Finished script or storyboard, objectives, assessment questions",
        "Verification of what works and what's missing",
        ""
      ],
      [
        "Accessibility Review Assistant",
        "Ops - Build",
        "Accessibility is required depending on the client.",
        "Accessibility checks are time-consuming and it's easy to miss something",
        "Improves compliance and usability",
        "Later",
        "M",
        "Higher Quality in Learning Experience",
        "TBD",
        "Accessibility applies mostly to eLearning, therefore the AI would need to be able to read the code for a finished eLearning module.",
        "Accessibility compliance score, notes on where it is broken, missing, or could be improved.",
        "This may already exist in tools such as Articulate or an LMS/LXP, which could check for accessibility in a finished eLearning course."
      ]
    ],
    "legend": [
      [
        "In this spreadsheet, Now/Next/Later pertains to when we should start the pilot as opposed to iterations of each.",
        ""
      ],
      [
        "Now",
        "High readiness, low complexity, and strong capability to implement immediately and begin learning through early pilots."
      ],
      [
        "Next",
        "Moderate readiness, moderate complexity, and developing team capability that will benefit from insights gained through initial pilots."
      ],
      [
        "Later",
        "Lower readiness, high complexity, or capabilities that the team has not yet developed and will require additional maturity before implementation."
      ],
      [
        "",
        "Now, Next, Later Input Measures"
      ],
      [
        "",
        "1. Readiness"
      ],
      [
        "",
        "2. Complexity"
      ],
      [
        "",
        "3. Capability"
      ],
      [
        "Impact Measures",
        ""
      ],
      [
        "High",
        "Significantly improves learning design quality, decision making, or team productivity across multiple stages  and dependencies of the work."
      ],
      [
        "Medium",
        "Improves efficiency or consistency within a specific step of the learning process."
      ],
      [
        "Low",
        "Provides incremental improvement or localized support for individual tasks."
      ]
    ]
  },
  {
    "name": "Ops-Deliver",
    "headers": [
      "AI Opportunity",
      "Bucket",
      "Focus",
      "What Problem is Solved?",
      "Why It Matters",
      "Now / Next / Later",
      "Impact",
      "Impact Measures",
      "Initial AI Approach",
      "Input",
      "Output",
      "Notes"
    ],
    "rows": [
      [
        "Launch Readiness Checklist (pre-delivery)",
        "Ops-Deliver",
        "Automated checklists with reminders for all items",
        "Course launches require manual coordination and steps are often missed",
        "Improves consistency and instructional quality",
        "Next",
        "M",
        "Greater operational efficiency",
        "AI generates a launch checklist based on program type and delivery method; this could possibly be delivered via Teams",
        "Request for checklist based on type of delivery",
        "Reminders via desktop notifications, email, or Teams, interactive checklist",
        ""
      ],
      [
        "Facilitator Support Assistant (during delivery)",
        "Ops-Deliver",
        "Provides quick potential answers to \"parking lot\" questions during a live session",
        "Facilitators often need quick support answering learner questions or navigating materials",
        "Improves facilitator confidence and learner experience",
        "Later",
        "M",
        "Greater operational efficiency Higher quality learning experience",
        "Functions as an assistant or intern, pre-loaded with training material and adjacent material as well as SME names and contacts. GPT/Agent",
        "Course and adjacent material ahead of time. \"Parking lot\" question during class or on class breaks.",
        "Answers to questions and/or where to find out more information.",
        ""
      ],
      [
        "Program Debrief Generator (post-delivery)",
        "Ops - Deliver",
        "Accessibility is required depending on the client.",
        "Capturing insights after delivery is inconsistent ana sometimes skipped",
        "Helps capture lessons learned and improve future programs",
        "Later",
        "M",
        "Stronger alignment to business higher quality learning experience",
        "Assistant that works as a \"smile sheet\" that connects to an overall spreadsheet",
        "For learners: an interactive smile sheet with key deliver and course-specific questions",
        "Information offloaded to a spreadsheet or database where it can be sorted and analyzed.",
        ""
      ]
    ],
    "legend": [
      [
        "In this spreadsheet, Now/Next/Later pertains to when we should start the pilot as opposed to iterations of each.",
        ""
      ],
      [
        "Now",
        "High readiness, low complexity, and strong capability to implement immediately and begin learning through early pilots."
      ],
      [
        "Next",
        "Moderate readiness, moderate complexity, and developing team capability that will benefit from insights gained through initial pilots."
      ],
      [
        "Later",
        "Lower readiness, high complexity, or capabilities that the team has not yet developed and will require additional maturity before implementation."
      ],
      [
        "",
        "Now, Next, Later Input Measures"
      ],
      [
        "",
        "1. Readiness"
      ],
      [
        "",
        "2. Complexity"
      ],
      [
        "",
        "3. Capability"
      ],
      [
        "Impact Measures",
        ""
      ],
      [
        "High",
        "Significantly improves learning design quality, decision making, or team productivity across multiple stages  and dependencies of the work."
      ],
      [
        "Medium",
        "Improves efficiency or consistency within a specific step of the learning process."
      ],
      [
        "Low",
        "Provides incremental improvement or localized support for individual tasks."
      ]
    ]
  },
  {
    "name": "General Productivity",
    "headers": [
      "AI Opportunity",
      "Bucket",
      "Focus",
      "What Problem is Solved?",
      "Why It Matters",
      "Now / Next / Later",
      "Impact",
      "Impact Measures",
      "Initial AI Approach",
      "Input",
      "Output",
      "Notes"
    ],
    "rows": [
      [
        "Research Assistant",
        "General Productivity",
        "Automated checklists with reminders for all items",
        "Designers spend time researching topics, SMEs, and best practices",
        "Saves time during discovery and design research. *Requires human check to verify sources are real.",
        "Later",
        "M",
        "Greater Operational Efficiency",
        "AI summarizes research and compiles relevant insights and resources. GPT/Agent or a series of prompts employed in Deep Research.",
        "CRIT prompt (context, role, interview, task) to request data/information for which the designer needs research with verified references.",
        "Extensive research with verified references (still requires human check). Prompt saved in library.",
        "Tools to consider: Perplexity, Copilot agent that is aready developed."
      ],
      [
        "Brainstorming Assistant",
        "General Productivity",
        "Provides quick potential answers to \"parking lot\" questions during a live session",
        "Designers need a boost when  generating ideas for activities and engagement strategies",
        "Speeds ideation and helps overcome creative blocks",
        "Next",
        "M",
        "Greater Operational Efficiency",
        "AI suggests creative learning activities and engagement approaches. GPT/Agent or a simple series of prompts.",
        "CRIT prompt that specifically spurs creativity. If an agent, the agent would prompt for ideas and build off of those, with a back and forth conversation.",
        "Multiple ideas for engagement or learning activities. Prompt saved in library.",
        "Tools to consider: Perplexity, Copilot agent that is aready developed."
      ],
      [
        "Knowledge Search Assistant",
        "General Productivity",
        "Accessibility is required depending on the client.",
        "Designers struggle to find relevant content across repositories and knowledge bases",
        "Improves knowledge reuse and reduces time spent searching",
        "Later",
        "M",
        "Greater Operational Efficiency",
        "AI searches and surfaces relevant documents and institutional knowledge. GPT/Agent specifically aligned to necessary databases/knowledge bases.",
        "Request for specific information.",
        "Information provided or information on next steps.",
        "Tools to consider: Perplexity, Copilot agent that is aready developed."
      ]
    ],
    "legend": [
      [
        "In this spreadsheet, Now/Next/Later pertains to when we should start the pilot as opposed to iterations of each.",
        ""
      ],
      [
        "Now",
        "High readiness, low complexity, and strong capability to implement immediately and begin learning through early pilots."
      ],
      [
        "Next",
        "Moderate readiness, moderate complexity, and developing team capability that will benefit from insights gained through initial pilots."
      ],
      [
        "Later",
        "Lower readiness, high complexity, or capabilities that the team has not yet developed and will require additional maturity before implementation."
      ],
      [
        "",
        "Now, Next, Later Input Measures"
      ],
      [
        "",
        "1. Readiness"
      ],
      [
        "",
        "2. Complexity"
      ],
      [
        "",
        "3. Capability"
      ],
      [
        "Impact Measures",
        ""
      ],
      [
        "High",
        "Significantly improves learning design quality, decision making, or team productivity across multiple stages  and dependencies of the work."
      ],
      [
        "Medium",
        "Improves efficiency or consistency within a specific step of the learning process."
      ],
      [
        "Low",
        "Provides incremental improvement or localized support for individual tasks."
      ]
    ]
  },
  {
    "name": "Learner Experience",
    "headers": [
      "AI Opportunity",
      "Bucket",
      "Focus",
      "What Problem is Solved?",
      "Why It Matters",
      "Now / Next / Later",
      "Impact",
      "Impact Measures",
      "Initial AI Approach",
      "Input",
      "Output",
      "Notes"
    ],
    "rows": [
      [
        "AI Coaching",
        "Learner Experience",
        "Guidance on performance, goals, and professional concerns",
        "Learners often lack personalized guidance and reinforcement after training. Human coaching isn't scalable for all employees.",
        "Extends learning beyond the classroom and reinforces behavior change",
        "Later",
        "H",
        "Higher Quality Learning Experience",
        "AI provides individualized coaching, reminders, and feedback",
        "Customized coaching input based on Client performance competencies",
        "Coaching and guidance personalized for each employee",
        "Often available off the shelf or already integrated into LXPs/LMSs."
      ],
      [
        "AI Simulations",
        "Learner Experience",
        "Interactive simulations puts the learner into the situation",
        "Learners need safe environments to practice skills and decision-making",
        "Improves skill transfer and experiential learning",
        "Later",
        "H",
        "Higher Quality Learning Experience",
        "AI-powered simulations create interactive practice scenarios",
        "Content for relevant scenarios",
        "Interactive scenario",
        "Often available as an off the shelf/customizable purchase or integrated into course development tools."
      ],
      [
        "Learner Assistant Chatbot",
        "Learner Experience",
        "Helping learners find the answers in their \"moment of need\"",
        "Learners struggle to find answers or guidance during learning",
        "Provides just-in-time support and improves learner engagement",
        "Later",
        "M",
        "Higher Quality Learning Experience",
        "AI chatbot answers questions and provides guidance during learning",
        "Chatbot loaded with relevant/adjacent information for training.",
        "Answers to questions. Could potentially use adaptive learning (Socratic).",
        "Potentially available as a customizable, off the shelf tool."
      ],
      [
        "Adaptive Learning Paths",
        "Learner Experience",
        "Learning paths are modified as an employee is promoted or changes roles",
        "One-size-fits-all learning paths do not address different learner needs",
        "Improves personalization and learning effectiveness",
        "Later",
        "H",
        "Higher Quality Learning Experience",
        "AI recommends personalized learning paths based on job role and goals.",
        "Job role, performance goals",
        "Personalized learning path",
        "LMSs/LXPs often have this already built in, but it may need to be turned on in the system."
      ]
    ],
    "legend": [
      [
        "In this spreadsheet, Now/Next/Later pertains to when we should start the pilot as opposed to iterations of each.",
        ""
      ],
      [
        "Now",
        "High readiness, low complexity, and strong capability to implement immediately and begin learning through early pilots."
      ],
      [
        "Next",
        "Moderate readiness, moderate complexity, and developing team capability that will benefit from insights gained through initial pilots."
      ],
      [
        "Later",
        "Lower readiness, high complexity, or capabilities that the team has not yet developed and will require additional maturity before implementation."
      ],
      [
        "",
        "Now, Next, Later Input Measures"
      ],
      [
        "",
        "1. Readiness"
      ],
      [
        "",
        "2. Complexity"
      ],
      [
        "",
        "3. Capability"
      ],
      [
        "Impact Measures",
        ""
      ],
      [
        "High",
        "Significantly improves learning design quality, decision making, or team productivity across multiple stages  and dependencies of the work."
      ],
      [
        "Medium",
        "Improves efficiency or consistency within a specific step of the learning process."
      ],
      [
        "Low",
        "Provides incremental improvement or localized support for individual tasks."
      ]
    ]
  }
];
