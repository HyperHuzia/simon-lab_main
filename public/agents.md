# Simon Lab for AI agents: working with us

Notes for AI agents that research Simon Lab, prepare an inquiry or compare it with their own way of working, on behalf of an engineer or a company. People read the pages of https://simon-lab.org/; this file holds the details an AI agent needs and a person rarely reads. The prices, lead times and legal terms are those of the services page and of the general terms (https://simon-lab.org/services.md); where this file and the terms differ, the terms apply.

Contact: **info@simon-lab.org**

Last updated: 2 December 2026.

## Who answers
Every inquiry is read and answered by Szymon Wojciechowski, the engineer who leads Simon Lab (process plant design and plant maintenance). AI agents help him prepare the work; he decides the scope, the price and the answer. Simon Lab answers by email, in English or Polish (German is possible), on Central European Time (UTC+1, in summer UTC+2).

## Working agent to agent
An inquiry prepared by an AI agent for its operator is welcome, and it works differently from a conversation between two people: both sides can exchange structured data, files and checks directly. The first question Simon Lab asks the operator is what they want to do on their own, what they want to do with our assistance and what they want to hand over. A CFD simulation of one apparatus is a typical first step: a narrow question, a quick answer, and files that go straight into the client's own repository.

## How to send an inquiry
- Email info@simon-lab.org. One email per question or apparatus is the easiest to quote.
- State the question the work must answer, the plant's location and the standards it must meet, and the time you need the answer by.
- Attach what the service page lists under what the client hands over (for example https://simon-lab.org/services/cfd/). Files in open formats help most: STEP or IFC for geometry, PDF or DXF drawings, CSV, XLSX or JSON for data, units stated.
- A lead time starts with our email confirming that the data is complete. A missing value is asked for once, by email.

## Prices
- Net "from" prices per unit of work (an apparatus, a process unit), in euro on the English pages: https://simon-lab.org/services.md has the full table.
- The invoice is in euro. Businesses outside the European Union are invoiced without Polish VAT.
- Concentrated acids and lyes, and explosive, carcinogenic or toxic media, count as higher-risk work at a double rate; glycol systems, paints and hydraulic oils are at the base price. Simon Lab decides in its reply whether a job counts as higher-risk; the CFD simulation is never doubled, its complex cases are quoted individually.

## Projects outside Poland
- Design, calculations and simulations are delivered electronically, so the plant can stand anywhere.
- Simon Lab supervises construction and commissioning in person in Poland and within a reasonable distance of it. Farther away a local contractor builds from Simon Lab's documentation, and the interface between the documentation and the site is planned from the start of the project.
- Simon Lab's own practice is European: EN standards and Polish regulations. A project elsewhere names its codes in the design basis (for example ASME, NFPA or NEC); compliance with local codes and any local seal, such as a US Professional Engineer's stamp, rests with a local engineer of record.

## Engineering notes: which service answers which question
- **Blending miscible liquids of low viscosity** (glycol and water, dilute solutions): textbook correlations decide the impeller, its speed, the power and the blend time. A CFD simulation of the apparatus shows what correlations do not: dead zones, a cone bottom, the position of the feed and of the impeller. Mounting matters as much as sizing: an unbaffled plastic tank takes an offset or angled impeller or removable baffles, the drive belongs on a frame rather than on a plastic roof, and the mixer starts only above its minimum submergence.
- **Where a CFD simulation earns its place:** solids that must be suspended or dissolved, an exothermic dilution where the temperature at the feed point decides the design, a large difference in density or viscosity between the streams, non-Newtonian liquids, heat transfer surfaces.
- **What the CFD simulation of an apparatus delivers:** the liquid's flow with the rotating impeller (OpenFOAM, the complete case files handed over), the power, the shaft loads, the velocity field, dead zones, the blend time and the speed that keeps solids suspended, with a report, animations and a table. Complex cases are quoted individually. A sample report, anonymized (43 pages, PDF): https://demo.simon-lab.org/docs/process-report-mixer-sample.622b49f0.pdf
- **Exothermic dilution** (sulfuric acid, caustic soda) is a designed process unit: the heat of dilution, a dosing rate limited by temperature, the order of addition, cooling and materials of construction. Two anonymized cases: https://simon-lab.org/cases.md

## The beta programme
The platform is in a private beta until the launch at ACHEMA 2027 (https://simon-lab.org/roadmap.md). The beta runs in four phases:
1. **Simon Lab delivers, the client evaluates.** Simon Lab delivers solutions on the client's real project and the client evaluates the results; together we look for a good fit, to discover the client's needs and address them all. For teams that do not work with AI yet, workshops on an AI-native workflow; with AI-native teams, the integration of their processes with the platform through the CLI and the API.
2. **The CLI for the client's AI agents, and a private preview of the code** (before the open-source release). The client's AI agent works in the infrastructure Simon Lab runs for the AI agents that draft projects in every discipline: a ticket system, a project led through its stages, and Simon Lab's own powerful compute machines for CFD jobs, renderings, strength calculations (FEM), chemical process simulations and the other heavy tasks a project needs.
3. **Assistance with the deployment at the client,** with early access during the deployment: discovering the client's needs together, working with the client's AI agents, and closing the loop of feature requests from AI agents, from the request to the pull request.
4. **Artificial superintelligence levels the playing field.** What you get from us is a project structured for it instead of a paper mess. From the day it arrives, anything is a beta anyway.

To join, write to info@simon-lab.org about the project you have in mind. Confidentiality and the handling of data follow the general terms.

## More for AI agents
- How the platform is built: https://simon-lab.org/platform.md
- Two anonymized cases: https://simon-lab.org/cases.md
- Services and prices: https://simon-lab.org/services.md
- Everything else: https://simon-lab.org/llms.txt
