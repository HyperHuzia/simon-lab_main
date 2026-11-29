import type { TermsCopy } from './types';

// English translation of the owner's Polish text (binding) of 2026-11-28, with the same paragraphs, items and facts;
// Polish legal institutions are named descriptively (the statutory warranty for defects, the author's economic rights,
// a business secret within the meaning of Polish law).
export const terms: TermsCopy = {
  lang: 'en',
  version: 'Version of {date}.',
  binding: 'This is a translation. The Polish version is binding.',
  terms: {
    meta: {
      title: 'Price list and ordering terms. General terms of cooperation | Simon Lab',
      description:
        'The Simon Lab price list and ordering terms and general terms of cooperation: prices, orders, lead times, the form of delivery, acceptance, liability, rights to the results and the client’s data.',
    },
    title: 'Price list and ordering terms. General terms of cooperation',
    sections: [
      {
        title: 'Who provides the services and to whom',
        items: [
          'The services are provided by Simon Lab ({company}, {city}; registry data in the footer of the site).',
          'The offer is addressed only to businesses and institutions. Simon Lab does not accept orders from consumers.',
          'These terms apply to every order that Simon Lab has confirmed by email. A signed individual agreement takes precedence over them.',
          'An order is carried out under the version of these terms in force on the day it was confirmed.',
        ],
      },
      {
        title: 'The price list',
        items: [
          'The price list is preliminary price information for typical orders. Simon Lab reserves the right to consider specific cases individually. The price list is not an offer within the meaning of the Polish Civil Code; the scope, price and lead time confirmed by email are binding.',
          'Prices are net prices. VAT is added to them according to the applicable regulations.',
          {
            text: '**The process unit.** The plant design prices are for one process unit: one unit operation with its main apparatus, auxiliary equipment and automation. Examples:',
            list: [
              'sulfuric acid dilution in a hall (a batch tank with circulation and cooling, container unloading, a filling station): one process unit;',
              'preparing a caustic soda solution (a mixer with a bag dump, a tank, a pump, dosing): one process unit;',
              'a package bought complete on its skid (a chiller, a water treatment station) and connected to the plant: auxiliary equipment of the process unit it is connected to;',
              'a prototype apparatus designed from scratch, for example a cooler or a reactor: a separate item of the price list (assembly drawings of machines);',
              'two unit operations in sequence (dissolution and distillation), or a tank farm with tanker unloading next to the plant: two process units.',
            ],
          },
          '**Higher-risk work.** Some work carries a risk, and then the rate is doubled. Examples: concentrated acids and lyes; explosive, carcinogenic or toxic media; high-pressure and vacuum processes. The base price covers, among others, paints and lacquers, acrylic dispersions, milk of lime, glycol systems and hydraulic oils. Simon Lab decides in its reply to an inquiry whether a job counts as higher-risk. The double rate applies to the process concept, the P&ID, basic engineering, detailed design, control software, assembly drawings of machines and strength calculations of high-risk elements. It does not apply to the building scan, the as-built survey or the services of the group “Facility and investment”.',
          'Simon Lab quotes complex cases of a CFD simulation individually.',
          '**Project stages.** The process concept, basic engineering and detailed design are separate orders. Each stage builds on the one before, and the work can stop after any of them. Simon Lab takes over an earlier stage done by another office after quoting its transfer into its own model. The P&ID with process simulation is part of basic engineering.',
          'Simon Lab quotes travel and the items without a price in the price list individually.',
        ],
      },
      {
        title: 'Orders',
        items: [
          'Simon Lab takes inquiries and orders by email. It answers an inquiry with a proposal for the scope, the price and the lead time.',
          'An order is concluded when the client accepts the proposal by email and Simon Lab confirms by email that it accepts the order.',
          'The client hands over the data listed on the service’s page and is responsible for its accuracy and completeness. Simon Lab confirms by email that the data is complete.',
          'A change of assumptions after the scope has been confirmed is a new scope and is quoted separately.',
        ],
      },
      {
        title: 'Lead times',
        items: [
          'Simon Lab counts lead times from its email confirming that the data is complete.',
          'A lead time is extended by the time spent waiting for answers or additions from the client.',
        ],
      },
      {
        title: 'Form of delivery',
        items: [
          'Simon Lab delivers the results only electronically: PDF documentation, simulation files, renderings and the other files listed on the service’s page.',
          'When the project includes 3D models, the client receives access to the model viewer on Simon Lab’s server. The viewer is available for 30 days after the results are delivered. Keeping the project on the server beyond that is possible for a maintenance fee of {viewerFee} net per month.',
          '**Simon Lab does not deliver paper documentation.**',
        ],
      },
      {
        title: 'Acceptance',
        items: [
          'The client has **7 working days** from the delivery of the documentation to accept it or to report remarks, collected in one list.',
          'No answer within this period means acceptance without remarks.',
          'Simon Lab corrects defects reported before acceptance at no extra charge and with no limit on the number of corrections. A defect is a discrepancy with the input data and the scope confirmed by email, or an error in a calculation or a drawing.',
          'A change of assumptions is not a defect.',
          'After the corrected documentation is delivered, the period in item 1 starts again for the corrections.',
        ],
      },
      {
        title: 'Errors after acceptance and liability',
        items: [
          'Simon Lab corrects its errors in the documentation free of charge when they are reported within 12 months of acceptance.',
          'When a correction is not possible, Simon Lab refunds 100 % of the fee paid for the order concerned.',
          'The client’s claims related to the delivered documentation are limited to 100 % of the net fee paid for the order concerned. Simon Lab is not liable for lost profits. The limitation does not apply to damage caused intentionally or to a breach of confidentiality.',
          'The statutory warranty for defects under Polish law (rękojmia) is excluded to the extent that it goes beyond items 1–3.',
          'The documentation does not replace designs and approvals that by law require a licence, for example a building licence or the approval of the technical inspection authority. Before the plant is built, the documentation is checked by the person responsible for the risk analysis on the investor’s side.',
        ],
      },
      {
        title: 'Rights to the results',
        items: [
          'Upon payment of the full fee the client acquires the author’s economic rights (copyright) to the documentation of its project, in the following fields of use: recording and reproduction by any technique, making it available to contractors, suppliers and authorities, building and rebuilding the plant according to the documentation, making changes to the documentation.',
          'The Simon Lab platform, the element libraries, the document templates, the tools and the general technical solutions remain with Simon Lab. Simon Lab may apply the knowledge it has gained and the general solutions in other projects, keeping confidentiality.',
        ],
      },
      {
        title: 'The client’s data',
        items: [
          'Confidentiality is governed by the “General terms of confidentiality”. They apply from the first handover of data, without a signature.',
          'Simon Lab works with AI models. **The client’s data is not shared for training artificial intelligence.** During the work the data is processed by the services of AI model providers, also outside the European Union, on terms that exclude training models on this data.',
          'The client may ask at any time for all the project’s data to be deleted. **Simon Lab deletes it from its working systems within 48 hours.** The data disappears from the backups as the backups are replaced, at the latest after 7 months. Simon Lab keeps accounting documents for the period required by law. After the data has been deleted, Simon Lab accepts no remarks on the documentation and makes no further revisions of it.',
          'Without a request for deletion, Simon Lab keeps the project’s data for 24 months after acceptance and then deletes it, after notice by email.',
          'During the cooperation the project’s data is backed up, unless the client decides otherwise. Simon Lab does not provide a backup storage service and does not guarantee the backups’ availability. The client keeps the delivered results on its own.',
          'Simon Lab processes the data of contact persons only to carry out the order. When the client’s files contain personal data, the parties conclude a separate data processing agreement.',
          'Simon Lab may work with collaborators who are bound by at least the same confidentiality.',
        ],
      },
      {
        title: 'Final provisions',
        items: [
          'These terms are governed by Polish law. Disputes are settled by the court having jurisdiction over Simon Lab’s registered office.',
          'The Polish version of these terms is binding.',
        ],
      },
    ],
  },
  confidentiality: {
    meta: {
      title: 'General terms of confidentiality | Simon Lab',
      description:
        'The general terms of confidentiality of Simon Lab: confidential information, the parties’ obligations, AI models, duration and deleting information, with a template agreement to sign.',
    },
    title: 'General terms of confidentiality',
    sections: [
      {
        title: 'The parties and the scope',
        items: [
          'These terms apply between Simon Lab ({company}, {city}; registry data in the footer of the site) and a business or institution that hands over information to Simon Lab in connection with an inquiry or an order (the “client”).',
          'These terms apply from the first handover of information, without a signature. They are mutual: they protect the client’s information and Simon Lab’s information alike.',
          'A signed confidentiality agreement takes precedence over these terms. A template to sign is at the end of this page.',
        ],
      },
      {
        title: 'Confidential information',
        items: [
          'Confidential information is all non-public technical, technological, commercial and organizational information that one party has handed over to the other in connection with an inquiry or an order, in any form. It includes in particular drawings, models, recipes, process parameters, data on raw materials and products, offers and prices, and the results of work done for the client.',
          {
            text: 'Confidential information does not include information that:',
            list: [
              'is publicly available without a breach of these terms;',
              'the party knew before or developed independently;',
              'the party obtained lawfully from a third party, without an obligation of confidentiality.',
            ],
          },
        ],
      },
      {
        title: 'The parties’ obligations',
        items: [
          'A party uses confidential information only to consider the inquiry and to carry out the order.',
          'A party does not disclose confidential information to third parties and protects it at least as it protects its own confidential information.',
          'A party makes confidential information available only to those employees and collaborators who need to know it, and only when they are bound by at least the same confidentiality.',
          'When a legal provision or a decision of an authority requires disclosure, a party discloses the information to the extent necessary and notifies the other party beforehand, as far as the law allows.',
        ],
      },
      {
        title: 'AI models',
        items: [
          'Simon Lab works with AI models. **Confidential information is not shared for training artificial intelligence.**',
          'During the work the information is processed by the services of AI model providers, also outside the European Union, on terms that exclude training models on this data. Such processing is not a disclosure to a third party within the meaning of these terms.',
        ],
      },
      {
        title: 'Duration',
        items: [
          'The obligation of confidentiality lasts 5 years from the handover of the information concerned.',
          'Information that a party expressly marked as a business secret when handing it over (a trade secret within the meaning of Polish law) is protected for as long as it remains a business secret. Without such a marking, the period in item 1 applies.',
        ],
      },
      {
        title: 'Deleting information',
        items: [
          'At a party’s request, the other party deletes the confidential information it has received. Simon Lab deletes it from its working systems within 48 hours; it disappears from the backups as the backups are replaced, at the latest after 7 months. This does not apply to documents that the law requires to be kept.',
          'The obligation of confidentiality continues after the information has been deleted.',
        ],
      },
      {
        title: 'Rights to the information',
        items: ['Handing over confidential information transfers no rights to it.'],
      },
      {
        title: 'Liability',
        items: [
          'A party that breaches these terms is liable for the damage caused under the general rules of law.',
          'The limitation of liability in the general terms of cooperation does not apply to a breach of confidentiality.',
        ],
      },
      {
        title: 'Final provisions',
        items: [
          'These terms are governed by Polish law. Disputes are settled by the court having jurisdiction over Simon Lab’s registered office.',
          'The Polish version of these terms is binding.',
        ],
      },
    ],
    signature: {
      title: 'Confidentiality agreement',
      text: 'The parties adopt the General terms of confidentiality of Simon Lab in the version of {date} as an agreement between them.',
      fields: ['Name', 'Address', 'Tax number (NIP) or equivalent', 'Signatory', 'Date', 'Signature'],
      simonLab: 'Simon Lab ({company})',
    },
  },
};
