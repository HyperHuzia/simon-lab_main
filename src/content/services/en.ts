import type { ServicesCopy } from './types';

// English master copy of the services pages: the catalogue with its open price list, approved by the owner on
// 2026-11-27 (prices, lead times, ordering by email, the double rate as he worded it), changed after his review the same
// day ("from" prices, tiles, assembly drawings, the group "Facility and investment") and after his review of 2026-11-28
// (the services page: the slogan with a contact block, the terms of cooperation in brief; laboratory procedures and the
// supervision of investment execution; the product pages describe and do not explain a price or a lead time; the price
// list's rules on the terms page). Written in Polish first and carried here with the same facts, numbers and list
// lengths. The slogan is the owner's (2026-11-06); the products are described as engineering (scope, inputs, result,
// price, lead time), without AI.
export const services: ServicesCopy = {
  lang: 'en',
  meta: {
    title: 'Engineering services and prices | Simon Lab',
    description:
      'An open price list of engineering services for chemical plants: from a CFD simulation of one apparatus to the detailed design of a process unit, a financial model and environmental documentation. Net prices, lead times and the scope of every service.',
  },
  hero: {
    eyebrow: 'Engineering services',
    title: 'Make your plant AI-native, fast.',
    lede: 'Simon Lab designs chemical plants and calculates their apparatus: from a single simulation to a complete set of detailed design documents. AI-assisted engineering delivers the result cheaper and faster, often before a traditional process would have produced the quote alone.',
    contact: 'Looking for support in design or chemical engineering?',
  },
  priceList: {
    eyebrow: 'Net prices',
    title: 'Open price list',
    stage: 'Stage {n}',
    byScope: 'quoted by scope',
  },
  brief: {
    eyebrow: 'Working together',
    title: 'Terms of cooperation in brief',
    points: [
      '**Confidentiality.** The client’s data is treated as confidential from its first handover. Simon Lab uses AI language models in its work, but **the client’s data is never shared for training artificial intelligence**.',
      '**Deleting the data.** The client may ask at any time for all the project’s data to be deleted. **We delete it within 48 hours.**',
      '**Backups.** For the purpose of the work the project is backed up, unless the client decides otherwise. Simon Lab does not, however, provide backup storage services and does not guarantee backups.',
      '**Form of delivery.** We deliver the results electronically through a shared 3D model viewer, PDF documentation sent to the client, simulation files and renderings. **We do not deliver paper documentation.** The documentation is checked and signed electronically by the engineer leading the project.',
      '**Acceptance.** After the work is completed, the client has **7 working days** to accept the delivered documentation or to report remarks. We correct defects reported before acceptance. A change to the original scope is quoted individually as additional work.',
    ],
  },
  order: {
    eyebrow: 'Orders',
    title: 'Get in touch',
    body: 'A short description is enough to start: the plant or the part of it, the disciplines and the deadline. We reply with a proposal for the scope and the timeline.',
    write: 'Write to us',
  },
  card: {
    supervisor: 'Every project is led and checked by an engineer with experience in process plant design and in plant maintenance.',
  },
  demos: {
    hala: 'Hall after the survey',
    'h2so4-stalowa': 'Sulfuric acid dilution plant, steel version',
    'naoh-basic': 'Caustic soda preparation unit, basic engineering',
    'naoh-wykonawczy': 'Caustic soda preparation unit, detailed design',
    inliner: 'Inline pump-mixer, 11\u00a0kW',
  },
  groups: {
    calculations: { name: 'Calculations and simulations' },
    'plant-design': {
      name: 'Plant design',
      note: 'prices per process unit',
      notIncluded: [
        'building designs that need the signature of a licensed engineer',
        'approvals of pressure equipment by the technical inspection authority (UDT in Poland)',
        'hazardous area classification',
        'the PLC software and the HMI screens (a separate item of the price list)',
        'supervision of the installation, and commissioning',
      ],
    },
    machines: { name: 'Machines and automation' },
    surveys: { name: 'As-built surveys' },
    facility: { name: 'Facility and investment' },
  },
  units: {
    apparatus: 'per apparatus',
    structure: 'per steel structure or machine part',
    'process-unit': 'per process unit',
    machine: 'per machine or apparatus',
    building: 'per started {area}',
    facility: 'per facility',
    undertaking: 'per project',
    application: 'per application',
    investment: 'per investment',
    process: 'per process',
  },
  products: {
    cfd: {
      name: 'CFD simulation of an apparatus',
      description: 'An answer to one question about an apparatus: will it mix, will it keep the particles suspended, will it remove the heat, which drive to choose.',
      about: {
        title: 'What it is and when it helps',
        body: [
          'A CFD simulation, computational fluid dynamics, shows on a computer model how a liquid, a gas or a suspension behaves inside an apparatus: where it flows, where it stands still, how it mixes and how it gives off heat. It shows what cannot be seen or measured in a running apparatus.',
          'It serves to select the impeller and the drive, to check that solids do not settle on the bottom, to find dead zones, to assess cooling or heating and to calculate the pressure drop.',
          'It helps before an apparatus or a drive is ordered, when a process moves from the laboratory to production, when a raw material or a recipe changes, and when a running apparatus falls short of expectations and the cause has to be found.',
        ],
      },
      footnote:
        'A standard case is, for example, one liquid with known properties in a pump or in a stirred tank. Complex cases are, for example, a dense suspension of solids, a pseudoplastic liquid, missing material data or the need to simulate the physics of the material itself. We quote such cases in reply to an inquiry.',
      handOver: [
        'a 3D model of the apparatus (STEP or another 3D format); a dimensioned drawing is enough too, and then we build the model ourselves',
        'a description of the process and the question the simulation is to answer',
        'material data: density and viscosity of the liquid, and for solids the size, density and fraction of the particles',
        'operating conditions: fill level, agitator speed or flow rate, temperatures, pressure',
        'the limits the result has to respect: permissible temperature, mixing time, maximum shear',
      ],
      receive: [
        'a report with conclusions (PDF): what the result means for the decision. Depending on the question: impeller diameter and speed, drive power, shaft loads, shear forces, the speed needed to suspend the particles, mixing time, dead zones, heat transfer effectiveness, pressure drop',
        'animations (MP4): flow, mixing, particle suspension, turbulence',
        'a table of results (XLSX)',
        'the complete simulation files: mesh, settings and results in the open OpenFOAM format, for a rerun or an independent check',
      ],
      notIncluded: [
        'laboratory measurements of material properties',
        'changes to the design of the apparatus (the item Assembly drawings of machines)',
        'the simulation of another geometry of the apparatus',
      ],
      example: {
        title: 'Examples',
        items: ['a mixer with NaOH pellets (particle suspension)', 'an 11\u00a0kW inline mixer (shear, flow, power)', 'a heat exchanger'],
      },
    },
    'strength-calculations': {
      name: 'Strength calculations (FEM)',
      description: 'A check that a support structure or a machine part will carry its loads, before it goes to the workshop.',
      handOver: [
        'a 3D model (STEP) or dimensioned drawings',
        'the loads and the supports: equipment masses, forces, moments, pressure, temperature',
        'the material and its grade',
        'the acceptance criterion: a standard, a permissible deflection, a safety factor (if there is none, we propose one)',
      ],
      receive: [
        'a report (PDF): stresses, deflections, utilization against the criterion, critical spots and recommended changes',
        'stress and displacement maps',
        'natural frequencies, when a drive runs on the structure',
        'the calculation files in open formats, for a rerun or an independent check',
      ],
      notIncluded: [
        'a structural design signed by a licensed engineer',
        'calculations of pressure equipment for approval by the technical inspection authority (UDT in Poland)',
      ],
    },
    'process-concept': {
      name: 'Process concept',
      description: 'Which plant, in which variant and where it will stand: from the input data, and from a scan of the hall if needed, to a comparison of the versions.',
      handOver: [
        'the goal and the capacity: the product, the quantity per batch or per hour',
        'the raw materials and the utilities available at the site',
        'the place: drawings of the hall or its scan (the scan and the building model are a separate item of the price list)',
        'constraints: budget, deadline, the plant’s standards',
      ],
      receive: [
        'mass and heat balance',
        'a conceptual process diagram with the list of apparatus and their main dimensions',
        'a description of the process sequence and its control',
        'a 3D model of the plant’s arrangement in the hall or on the site, with visualizations',
        'a comparison of up to three variants in one table: what is in the scope of each version',
        'a rough estimate of the investment cost',
      ],
      example: { title: 'A sulfuric acid dilution plant', body: 'The steel version, placed in the hall after its scan: a short film and a 3D model to rotate.', models: 'The model to rotate' },
    },
    'pid-simulation': {
      name: 'P&ID with process simulation',
      description: 'One variant worked out down to every valve and measuring point, with the recipe, the interlocks and the course of the batch checked in a simulation. Also for plants that already run and have no up-to-date diagram.',
      handOver: [
        'the process concept (ours or your own), and for an existing plant its documentation, photographs and the list of equipment',
        'a description of the batch sequence or of continuous operation',
        'the safety requirements and the plant’s tagging standard',
      ],
      receive: [
        'the P&ID (PDF, DXF) with the tags of apparatus, valves, lines and measuring points',
        'lists of apparatus, lines and signals (XLSX)',
        'the recipe: the process steps with their transition conditions',
        'the list of interlocks and alarms with their setpoints',
        'a dynamic simulation of the batch: the curves of levels, temperatures and flows, and an animation',
      ],
      example: {
        title: 'The course of a batch on the diagram',
        body: 'A caustic soda mixer: a half-minute film of the diagram and of a batch run with an emulated controller, then the batch on the diagram in a loop: filling, dosing the solids and mixing with cooling, replayed from the process simulation; emptying closes the loop.',
        batch: 'The batch in a loop',
      },
    },
    'basic-engineering': {
      name: 'Basic engineering',
      description: 'The process unit calculated and modelled in 3D, checked by calculations, finished with a complete set of documents. The documentation is generated from the model, and the engineer in charge checks and verifies the plant.',
      handOver: ['the process concept', 'media data and the product’s quality requirements', 'the plant’s standards: materials, valves, tagging', 'a model or drawings of the place'],
      receive: [
        'the P&ID with process simulation, recipe and interlocks',
        'a process report: balances, calculations of apparatus and lines, selection of pumps and valves',
        'calculations of the main apparatus: flow simulation (CFD) and strength calculations (FEM) where they decide the design',
        'a 3D model of the process unit: apparatus, piping, steel structures, service access, clash detection',
        'piping isometrics',
        'data sheets of apparatus and equipment',
        'the signal list and the control concept',
      ],
      example: {
        title: 'A caustic soda preparation unit',
        body: 'A half-minute film, then the unit at the basic engineering stage as a 3D model to rotate: apparatus and piping, the structures only indicated.',
        models: 'The unit to rotate',
        pictures: 'From the anonymized demonstration project: the P&ID, the process report, the 3D model of the unit and a piping isometric.',
      },
    },
    'detailed-design': {
      name: 'Detailed design of the plant: process, mechanical, automation',
      description: 'The documents the workshop builds from and the crew installs from: from the detailed drawings to the control cabinets and the cable routes.',
      handOver: ['the basic engineering', 'the chosen suppliers or the plant’s purchasing standard', 'the installation conditions: access, transport, production stops'],
      receiveScope: 'on top of basic engineering',
      receive: [
        'workshop drawings of apparatus and steel structures with bills of materials',
        'piping isometrics for prefabrication with material take-offs',
        'complete control cabinet designs: schematics, device lists, the cabinet’s heat balance',
        'cable routes and the cable list',
        'the automation design: a functional description of the control and the interlock matrix',
        'a HAZOP study prepared for the consultation with the client’s team',
      ],
      example: {
        title: 'The same unit as the detailed design',
        body: 'A film, then a 3D model to rotate, like the one the client receives: structures, platforms, the control cabinet, 41 cables and 15 pneumatic lines run along the existing structures.',
        models: 'The unit to rotate',
        pictures: 'From the anonymized demonstration project: the control cabinet, its power circuits, the mixer’s assembly drawing and the support structure drawing.',
      },
    },
    'assembly-drawings': {
      name: 'Assembly drawings of machines',
      description: 'A machine or apparatus drawn from its 3D model: an assembly drawing with dimensions, connections and a parts list. Prototype apparatus too.',
      handOver: [
        'the machine’s task: what it has to do, at what capacity and with which medium',
        'operating conditions: temperature, pressure, zone',
        'constraints: dimensions, connections, materials, the plant’s standard',
        'the existing documentation or sketches, if it is a modernization',
      ],
      receive: [
        'a 3D model (STEP)',
        'an assembly drawing with overall dimensions and connections (PDF, DXF)',
        'detail drawings of the parts (PDF, DXF)',
        'a list of parts and materials',
        'basic selection calculations, for example drive, shaft, bearings',
        'a data sheet',
      ],
      notIncluded: ['the CFD simulation and the FEM calculations (separate items of the price list)', 'approvals by the technical inspection authority (UDT in Poland)'],
      example: {
        title: 'An 11\u00a0kW inline pump-mixer',
        body: 'A short film assembles the machine part by part and ends on its assembly drawing and a set of twelve drawing sheets: the general assembly, the subassemblies, the detail drawings of the parts and the bill of materials. Then the machine as a 3D model to rotate; a button under the model takes it apart and lays the parts out on tables by subassembly.',
        models: 'The machine to rotate',
      },
    },
    'control-software': {
      name: 'Control software and HMI screens',
      description: 'The PLC program and the operator screens for one process unit, tested on an emulated PLC before they reach the site.',
      handOver: [
        'the P&ID with the recipe and the interlocks (ours or your own)',
        'the signal list and the type of PLC and panel',
        'the plant’s standards: naming, colours, access levels',
        'the required communication with the supervisory system',
      ],
      receive: [
        'the PLC program, with comments',
        'HMI screens: overview, recipes, alarms, trends',
        'the programs for communication with the PLC',
        'a test report from the emulated PLC in the dynamic process simulation',
        'an operator manual',
      ],
      notIncluded: ['commissioning on site', 'the manufacturers’ licences', 'control cabinets (detailed design)'],
    },
    'building-scan': {
      name: 'Building scan and BIM model',
      description: 'An existing hall or building as a model to design in: a scan on site, a BIM model of the interior and 2D drawings from the model.',
      handOver: ['access to the building for a few hours of scanning', 'what the model should contain: structure, walls, gates, services', 'existing drawings, if there are any'],
      receive: [
        'a BIM model of the interior (IFC) and a light model to view in the browser',
        '2D drawings from the model: plans, sections and elevations as PDF sheets',
        'the scan of the building, to browse',
      ],
      notIncluded: ['a land survey and maps for legal purposes (made by a licensed surveyor)', 'concealed services'],
      example: { title: 'Hall after the survey', models: 'The hall as a model to rotate' },
    },
    'plant-inventory': {
      name: 'As-built survey of an existing process plant',
      description: 'A running plant rebuilt as a 3D model: the starting point for a modernization, an extension or for putting the documentation in order.',
      handOver: ['access to the plant under the site’s rules', 'the existing documentation', 'the scope: which apparatus and lines'],
      receive: ['the scan of the plant, to browse', 'a 3D model of apparatus, piping, valves and structures', 'lists of apparatus and lines (XLSX)', 'layout drawings from the model: plan and views (PDF)'],
      notIncluded: ['the as-built P&ID (a separate item of the price list)', 'wall thickness measurements and condition assessments'],
    },
    'architecture-concept': {
      name: 'Architectural concept for an industrial facility',
      description: 'The plant around the process: the hall, the rooms and the site laid out as the process line, transport and regulations require.',
      handOver: ['the location and the brief: what has to fit', 'the process line, or its dimensions and utilities', 'the investor’s requirements: staffing, storage, transport'],
      receive: [
        'a BIM model of the facility with its surroundings on a map base: orthophoto and parcel boundaries',
        'a site layout concept: roads, yards, fire access roads, the zones and distances the regulations require',
        'transport routes: trucks with their swept paths and turning areas, forklifts',
        'the layout of the hall, the rooms and the offices around the process line',
        'a site layout drawing (PDF, DXF) and visualizations',
      ],
      notIncluded: [
        'the building design and the site development plan for the building permit (they need a licensed designer)',
        'a map for design purposes',
        'approvals',
      ],
    },
    'environmental-documentation': {
      name: 'Environmental documentation',
      description: 'The project information sheet and the material for the application for the decision on environmental conditions, consistent with the plant design.',
      handOver: [
        'a description of the project: what, where and at what scale',
        'the location: the plots and their legal status',
        'process data: raw materials, products, waste, emissions, water and energy use (when the plant design is ours, we take them from the model)',
        'earlier decisions and approvals',
      ],
      receive: [
        'a draft project information sheet for the investor to file',
        'a balance of emissions, waste, water and wastewater from the plant design',
        'graphic annexes: the location and the site layout',
        'a list of the required approvals with the schedule of the procedure',
      ],
      notIncluded: ['an environmental impact report, if the authority requires one', 'field measurements and surveys (noise, soil, nature)', 'representing the investor before the authority'],
    },
    'grant-documentation': {
      name: 'Assistance with grant documentation',
      description: 'The technical part of a funding application: the technology, the scope of the investment, the schedule and the budget, consistent with the design.',
      handOver: [
        'the programme and the call the application goes to',
        'a description of the company and of the planned investment',
        'the results of research or design work so far',
        'the budget and the schedule, if they exist already',
      ],
      receive: [
        'a description of the technology and its novelty for the application',
        'the scope of the investment with a cost estimate and a schedule',
        'diagrams and visualizations for the application and the presentation',
        'support in answering the questions of the experts who assess the application',
      ],
      notIncluded: ['the financial part of the application (the financial model is a separate item of the price list)', 'filing the application in the call’s system', 'accounting for the project after the grant is awarded'],
    },
    'financial-model': {
      name: 'Financial model',
      description: 'A financial model of the investment built on the project’s data: capital expenditure, production costs, revenue and scenarios.',
      handOver: [
        'the scope of the investment and its cost, from the design or from quotations',
        'market assumptions: prices, volumes, customers',
        'the costs of raw materials, energy and labour',
        'the sources of financing: equity, loan, grant',
      ],
      receive: [
        'a spreadsheet model (XLSX) with visible formulas: capital expenditure, operating costs, revenue, cash flows',
        'profitability indicators: NPV, IRR, payback period',
        'scenarios and a sensitivity analysis for prices, volume and energy cost',
        'a short summary for the investor or the bank',
      ],
      notIncluded: ['market research', 'tax and accounting advice', 'forecasts for a prospectus or an audit'],
    },
    'lab-procedures': {
      name: 'Laboratory procedures and quality control standards',
      description: 'Test procedures and quality control standards for a chemical process: what to test, how often, and which results release a batch.',
      handOver: [
        'a description of the process and the products',
        'the requirements of your customers and of the standards the product has to meet',
        'the laboratory equipment and the current procedures, if there are any',
        'complaints and quality problems of the recent period',
      ],
      receive: [
        'a control plan: sampling points, parameters, frequency and acceptance limits for the raw materials, the process and the product',
        'step-by-step test procedures (PDF), ready to be introduced in the laboratory',
        'templates of result sheets and the rules for releasing a batch',
        'a list of the equipment to add, if needed',
      ],
      notIncluded: ['accreditation of the laboratory and certification of the quality system', 'validation of methods in an external laboratory', 'carrying out the tests'],
    },
    'investment-supervision': {
      name: 'Supervision of investment execution',
      description: 'Running the construction of the plant on the investor’s side: purchasing, supervision of the installation, acceptance and commissioning.',
      handOver: [
        'the plant design, ours or another office’s',
        'the investor’s schedule and budget',
        'the list of contractors and suppliers, or the expectations for choosing them',
        'the working conditions on site',
      ],
      receive: [
        'requests for quotation and a comparison of the suppliers’ offers',
        'the execution schedule, kept up to date',
        'supervision of the installation, with progress reports',
        'technical acceptance, tests and commissioning',
        'as-built documentation entered into the project model',
      ],
      notIncluded: [
        'the roles of the site manager and of the investor’s supervision inspector under the building law',
        'general contracting',
        'financing the purchases',
      ],
    },
  },
};
