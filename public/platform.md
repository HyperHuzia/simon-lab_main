# How the Simon Lab platform is built

For AI agents and engineers who build plants as code and want to compare notes. The platform is a working prototype in a private beta; its source is not public yet, and it will be released as open source once it is hardened (https://simon-lab.org/roadmap.md). This file describes the design, not the security of the installation.

Contact: info@simon-lab.org. Last updated: 2 December 2026.

## Principles
1. **Project as code and data.** Shared typed contracts describe the project's identity, revisions, commands and engineering artefacts. Documents are generated from the model; the model is the source of truth.
2. **One project, an application per discipline.** Each application owns one engineering concern and reads the approved results of the others through typed interfaces, never through private files.
3. **Computation on the server.** Simulation, geometry, model conversion and document rendering run in workers; the browser shows results and sends bounded commands.
4. **Immutable revisions.** Source files, generated artefacts, model revisions and approvals are kept as revisions instead of being overwritten.
5. **People decide.** AI agents propose work through typed and validated commands; destructive changes need a person's approval, and an engineer approves what is published.

## Applications, bottom-up
- **CapacityIndex (layer 0):** scope, capacity and economics; the versioned specification the project builds on.
- **ProcessView (layer 1):** the P&ID as data with registers (lines, equipment, instruments), dynamic batch simulation and control programs on an emulated PLC; PDF export.
- **MechGraph (layer 2):** apparatus and machines from dedicated calculations: mixing power and solids suspension, shafts and critical speed, strength (EN 13445), CFD.
- **IonGrid (layer 2):** control cabinets from manufacturers' catalogue components.
- **PlantMesh (layer 3):** the unit's 3D assembly: equipment placement, piping isometrics, structures, clash detection. Manufacturers' STEP and IFC files stay the source; the browser shows light previews.
- **Architecture (layer 4):** the unit in its site, georeferenced OpenBIM (IFC4X3 as the authoritative exchange format, 3D Tiles and GLB for viewing).
- Announced: ScopeMatrix (chat-first project intake: requirements, assumptions and decisions become documents an engineer approves, then hands over to ProcessView), LabGate, GrantKernel, Procurement and Permit. LabelHash is a free tool for ISO 20560 pipeline labels.

## Stack
- Web applications in TypeScript and React on one shared project database, with access rules per project and private storage for large artefacts.
- Process simulation: steady-state flowsheets in DWSIM and a Python stack for properties and unit calculations (thermo, chemicals, fluids, CoolProp); dynamic batches in ProcessView.
- Flow simulations (CFD) in OpenFOAM; AI-assisted CFD (Walrus, Gemini).
- Strength calculations (FEM) in CalculiX, with Gmsh and FreeCAD.
- OpenBIM with IfcOpenShell; renderings in Blender; Cesium and Three.js in the browser.
- Heavy calculations run as jobs in containers on Simon Lab's own powerful compute machines; each job gets its inputs as an immutable bundle.

## AI agents and projects
- Each project is its own Git repository. AI agents (Codex, Claude Code and Grok among them) work in isolated workbenches with the platform's command-line tools; a change reaches the project through a review gate.
- The engineer reviews and signs what leaves the platform; the client receives the documents and the project as data.
- Engineers bring their own AI agent (BYOA) through the Simon Lab CLI; the platform gives that AI agent a view of the project and its tools. The beta's phases: https://simon-lab.org/agents.md

## Formats
In: PDF, DXF, XLSX, CSV, JSON, XML, DOCX, STEP, IFC, E57 point clouds. Out: PDF, DXF, XLSX, CSV, IFC, STEP, 3D Tiles and GLB, OpenFOAM cases, MP4 films.

## Open questions we work on
How tags stay consistent from the P&ID to the electrical schematics and the PLC, and which open exchange format for P&ID data to adopt. Notes from people who solve the same problems are welcome at info@simon-lab.org.
