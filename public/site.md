# Simon Lab

Simon Lab does computational engineering for chemical projects. Its mission: coordinate complete chemical engineering projects on one open platform, with import and export of every kind of document.

The problem it addresses is the broken chain. Process engineering still runs on static documents: PDFs, spreadsheets that drift with every revision and drawings no system can read. Data created in one phase does not flow into the next, every handoff introduces errors and every project starts from scratch.

The answer is project as code: the project is defined once, as structured and versioned data, in one application per discipline. Documents are generated from that model, every change is a revision, and the model is checked against physics, limits and geometry whenever it changes. Engineers stay in charge of every decision; the platform keeps the project consistent, so iterations, scope changes and changes in regulations run through the whole project quickly.

Simon Lab runs a private beta with trusted partners; open source is coming soon. It also offers engineering services for chemical plants with an open price list: Simon Lab designs chemical plants and calculates their apparatus, from a single simulation to a complete set of detailed design documents, including assembly drawings of machines with detail drawings of the parts (PDF, DXF), the documents around an investment (architectural concept, environmental documentation, grant documentation, financial model, laboratory procedures) and the supervision of investment execution, at net "from" prices (in euro on the English and German pages, in złoty on the Polish ones). AI-assisted engineering delivers the result cheaper and faster, often before a traditional process would have produced the quote alone; every project is led and checked by an engineer with experience in process plant design and in plant maintenance. On `/services/`, a calm mosaic of short silent looping scenes sits beside the hero copy, a preview of a typical investment process follows it (the road from the business idea to commissioning, field by field, every field opening the scope guide, where a client picks the steps and services of a project and sees what that scope includes), and each service appears as an expanding card (plant design first) (a plain link without JavaScript; clicking expands in place with description, first two deliverables, a link to the service page and a looping preview or clickable film trigger).

## Website
- Canonical URL: https://simon-lab.org/
- Contact: info@simon-lab.org (for AI agents: https://simon-lab.org/agents.md)
- Languages: English (default), Polish (https://simon-lab.org/pl/), German (https://simon-lab.org/de/)
- Knowledge base: https://simon-lab.org/knowledge/
  - Project as code: https://simon-lab.org/knowledge/project-as-code/ (summary: https://simon-lab.org/project-as-code.md)
  - Bottom-up chemical engineering: https://simon-lab.org/knowledge/bottom-up/ (summary: https://simon-lab.org/bottom-up.md)
  - Engineering factories: https://simon-lab.org/knowledge/engineering-factories/ (summary: https://simon-lab.org/engineering-factories.md)
- Applications: https://simon-lab.org/apps/
- Engineering services and the price list: https://simon-lab.org/services/ (summary: https://simon-lab.org/services.md)
  - A page per service: https://simon-lab.org/services/<service>/, for example https://simon-lab.org/services/basic-engineering/
  - Scope guide (pick a range of steps and single services on the map of a typical investment process): https://simon-lab.org/services/scope/
  - General terms of order execution: https://simon-lab.org/services/terms/
  - General terms of confidentiality, with an agreement to sign: https://simon-lab.org/services/confidentiality/
- Roadmap: https://simon-lab.org/roadmap/ (summary: https://simon-lab.org/roadmap.md)
- Team: https://simon-lab.org/team/
- Join the beta: https://simon-lab.org/beta/
- Contact: https://simon-lab.org/#contact
- Privacy: https://simon-lab.org/privacy/ (no forms, no analytics; without consent the site sets no cookies of its own and sends nothing to Google; Cloudflare, which protects the site from bots, sets its security cookie cf_clearance; the Google Ads conversion tag and its cookies only after "Accept all" in the cookie banner, none with "Only necessary"). The short silent looping scenes on the services hub play from the site's own files, start near the view (at most four playing at once) and show only their poster under reduced motion or Save-Data. The full examples on the service pages (and films opened from expanded hub cards) come from Simon Lab's own server, https://demo.simon-lab.org/, after a short health check of that host: 3D models load by themselves when near the view (on a click when the browser asks to save data), films play only when play is pressed and return to their poster with the play button when playback ends, and the CFD page's example report opens on a click; before that the pages show the site's own posters and thumbnail.

## The applications
Each application covers one discipline and exchanges data with the others; in the bottom-up order each reads the one below.

| Layer | Application | Role | Page |
|---|---|---|---|
| 0 | CapacityIndex | Scope, capacity and economics: the specification | https://simon-lab.org/apps/capacityindex/ |
| 1 | ProcessView | P&ID and dynamic process simulation | https://simon-lab.org/apps/processview/ |
| 2 | MechGraph | Machine design from dedicated calculations | https://simon-lab.org/apps/mechgraph/ |
| 2 | IonGrid | Control cabinets from catalogue components | https://simon-lab.org/apps/iongrid/ |
| 3 | PlantMesh | Process-unit assemblies in 3D | https://simon-lab.org/apps/plantmesh/ |
| 4 | Architecture | The unit in its site | https://simon-lab.org/apps/architecture/ |

### CapacityIndex
The investment-readiness cockpit and the project's versioned scope: capacity, economics, localization, permitting and risk become the specification every later layer builds on. The scope is never finished on day one (client decisions, CAPEX and OPEX change as the work is discovered), so every change becomes a new, traceable version that travels upwards through the project.

### ProcessView
A web P&ID with an embedded physics simulation. Every line, valve and instrument carries its full selection, and ready-made control programs run on an emulated PLC, so the process is tested before anything is bought.

### MechGraph
Code-first engineering studies for process equipment: mixing power and solids suspension, shaft deflection and critical speed, strength to EN 13445 and CFD, with reports and drawings generated from the same model.

### IonGrid
In parallel with the machines, the control logic becomes real cabinets assembled from manufacturers' catalogue models, with heat-loss data, pneumatic control and engineering registers.

### PlantMesh
The machines and cabinets meet in one model: piping isometrics, support structures with FEM analysis, service access and automatic clash detection.

### Architecture
Georeferenced OpenBIM: terrain from public geospatial data, roads and buildings, IFC and 3D tiles, all the way to the site plan.

## Tools
### LabelHash
A free tool for engineers: ISO 20560-compliant labels for pipelines, tanks, reactors and vessels, with GHS pictograms, colour bands and flow arrows, ready to print. Page: https://simon-lab.org/apps/labelhash/. The hosted tool is temporarily offline while the platform is rebuilt.

## Coming soon
- ScopeMatrix: a cockpit that tracks the progress of the whole undertaking
- LabGate: a register of laboratory procedures and quality control
- GrantKernel: funding applications and pitch decks from project data, transparent to funders and auditable by AI
- Procurement: communication with suppliers, emails, quotations, purchases and deliveries
- Permit: drafts of permit applications and legal documentation (environmental and building permits), the legal state and the schedule against administrative procedures

## Company details
- Name: Szymon Wojciechowski Simon-Lab
- Address: Zabrze, Poland
- VAT EU: PL6482629454
- NIP: 6482629454
- REGON: 544133932
- Contact page: https://simon-lab.org/#contact
