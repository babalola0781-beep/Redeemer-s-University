export type ResearchOrgRole = "Collaborator" | "Funder";

export interface ResearchOrganisation {
  index: number;
  name: string;
  project: string;
  scope: string;
  types: ResearchOrgRole[];
  contacts: string[];
}

export const GLOBAL_RESEARCH_ORGANISATIONS: ResearchOrganisation[] = [
  {
    "index": 1,
    "name": "Harvard University (USA)",
    "project": "Genomics of Infectious Diseases (ACEGID)",
    "scope": "Capacity building, independent translational genomics research, pathogen surveillance and microbial threat training.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 2,
    "name": "Tulane University (USA)",
    "project": "Genomics of Infectious Diseases (ACEGID)",
    "scope": "Collaborative tracking and pathogen identification targeting Lassa fever and other viral hemorrhagic fevers.",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Robert Garry"
    ]
  },
  {
    "index": 3,
    "name": "University of Ibadan (Nigeria)",
    "project": "ACEGID Consortium Partnerships",
    "scope": "West African diagnostic development, regional pathogen surveillance, and genomics training.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 4,
    "name": "University of Sierra Leone (Sierra Leone)",
    "project": "ACEGID Regional Outbreak Response",
    "scope": "Collaborative genomic sequencing and public health research infrastructure.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 5,
    "name": "Université Cheikh Anta Diop (Senegal)",
    "project": "West African Genomic Surveillance",
    "scope": "Cross-border tracking of viral outbreaks and infectious disease diagnostics.",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Daouda Ndiaye"
    ]
  },
  {
    "index": 6,
    "name": "Thomas Adewumi University (Nigeria)",
    "project": "Renewable Energy & Sustainable Agriculture",
    "scope": "Joint initiatives leveraging TAU's innovations in solar farming and smart agricultural integration.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 7,
    "name": "International University of Logistics and Transport (Poland)",
    "project": "Global Transport & Logistics Mobility Program",
    "scope": "Cross-examination of international supply chains and student/faculty exchange systems.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 8,
    "name": "Liberty University (USA)",
    "project": "Joint Academic & Faith-Based Cultural Research",
    "scope": "Inter-institutional research frameworks and global cross-cultural education models.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 9,
    "name": "World Bank",
    "project": "Genomics of Infectious Diseases (ACEGID)",
    "scope": "Advanced genomic research, infectious disease surveillance, postgraduate training, and outbreak response across West Africa.",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 10,
    "name": "Human Hereditary and Health in Africa (H3Africa)",
    "project": "Genomics of Infectious Diseases (ACEGID)",
    "scope": "Genomic Research and capacity building in Africa",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 11,
    "name": "National Institutes of Health (NIH), USA",
    "project": "Genomics of Infectious Diseases (ACEGID)",
    "scope": "Genomics and infectious disease research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 12,
    "name": "Coalition for Epidemic Preparedness Innovations (CEPI)",
    "project": "",
    "scope": "Epidemic preparedness and emerging infectious disease research",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 13,
    "name": "Wellcome Trust",
    "project": "",
    "scope": "Infectious disease and genomics research",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 14,
    "name": "Gates Foundation",
    "project": "",
    "scope": "Emerging infectious diseases and public health research",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 15,
    "name": "Joint West Africa Research Group (JWARG)",
    "project": "",
    "scope": "Lassa fever, malaria, yellow fever and dengue research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 16,
    "name": "Biotechnology and Biological Sciences Research Council (BBSRC), UK",
    "project": "",
    "scope": "Genomics and infectious disease research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 17,
    "name": "African Academy of Sciences",
    "project": "",
    "scope": "Health and genomics research support",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 18,
    "name": "ELMA Foundation",
    "project": "",
    "scope": "Public health and research capacity development",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 19,
    "name": "Skoll Foundation",
    "project": "",
    "scope": "Health innovation and research capacity development",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 20,
    "name": "USAID",
    "project": "",
    "scope": "Public health and disease surveillance programmes",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 21,
    "name": "World Health Organization (WHO)",
    "project": "",
    "scope": "Disease surveillance, diagnostics and public health response",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 22,
    "name": "Africa Centres for Disease Control and Prevention (Africa CDC)",
    "project": "",
    "scope": "Disease detection, prevention and response",
    "types": [
      "Collaborator",
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 23,
    "name": "Nigeria Centre for Disease Control and Prevention (NCDC)",
    "project": "",
    "scope": "Genomic surveillance, COVID-19 sequencing, Lassa fever research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 24,
    "name": "Nigerian Institute of Medical Research (NIMR)",
    "project": "",
    "scope": "Infectious disease and public health research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 25,
    "name": "Broad Institute (MIT & Harvard), USA",
    "project": "",
    "scope": "Genomics research and early warning systems for outbreaks",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 26,
    "name": "Massachusetts Institute of Technology (MIT), USA",
    "project": "",
    "scope": "Genomics and Biotechnology research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 27,
    "name": "University of Cambridge, UK",
    "project": "",
    "scope": "Infectious disease and genomics research",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Jonathan Henney"
    ]
  },
  {
    "index": 28,
    "name": "U.S. Department of Defense",
    "project": "",
    "scope": "Infectious disease surveillance and research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 29,
    "name": "Irrua Specialist Teaching Hospital, Nigeria",
    "project": "",
    "scope": "Lassa fever and infectious disease research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 30,
    "name": "Kenema Government Hospital, Sierra Leone",
    "project": "",
    "scope": "Viral hemorrhagic fever and genomics research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 31,
    "name": "University of Wageningen, Netherlands",
    "project": "",
    "scope": "Antimicrobial resistance and health research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 32,
    "name": "USDA Global Partnership for Animal and Zoonotic Disease Surveillance (GPAZDS)",
    "project": "",
    "scope": "African Swine fever and Japanese Encephalitis research",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 33,
    "name": "Alexander von Humbolt Foundation, Germany",
    "project": "",
    "scope": "Arbovirus surveillance in wild animals in Nigeria",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 34,
    "name": "KRISP, University of KwaZulu-Natal, South Africa",
    "project": "",
    "scope": "COVID-19 and pathogen genomics capacity building",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 35,
    "name": "German Agency for International Cooperation (GIZ)",
    "project": "",
    "scope": "Health and research capacity development",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 36,
    "name": "Interswitch Group",
    "project": "",
    "scope": "Tech-based entrepreneurship and innovation training programs for researchers and students.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 37,
    "name": "University of Innsbruck, Austria",
    "project": "",
    "scope": "Surveillance and Removal of Cyanobacteria and Antibiotic Resistance Genes from Drinking Water Sources",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 38,
    "name": "University of Vienna, Austria",
    "project": "",
    "scope": "Institutional academic networking, Europe-Africa fellowship hosting, and collaborative advanced research grant planning frameworks",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 39,
    "name": "University of Jena, Germany",
    "project": "",
    "scope": "Advanced laboratory investigations via the German Research Foundation (DFG) focusing on complex synthesis and molecular materials.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 40,
    "name": "University of Potsdam, Germany",
    "project": "",
    "scope": "Curriculum alignment and international resource pooling for accredited MSc and PhD Molecular Biology academic tracks.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 41,
    "name": "Western Sydney University, Australia",
    "project": "",
    "scope": "Strategic inter-university planning under the Association of Commonwealth Universities (ACU) Council to push climate resilient and sustainable development agendas",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 42,
    "name": "Ministry of National Health Services, Pakistan",
    "project": "",
    "scope": "Collaborative validation, panel evaluation, and expert advisory regarding international public health capability indexes and pandemic tracking metrics.",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 43,
    "name": "Stellenbosch University (CERI), South Africa",
    "project": "",
    "scope": "Collaborative coordination of pathogen tracing alongside the Centre for Epidemic Response and Innovation, driving localised genomic sequencing platforms across Africa.",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Tulio de Oliveira"
    ]
  },
  {
    "index": 44,
    "name": "University of Florida",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Rhoel Dinglasan"
    ]
  },
  {
    "index": 45,
    "name": "University of Alabama at Birmingham (UAB)",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Stephen Obaro"
    ]
  },
  {
    "index": 46,
    "name": "Scripps Research",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Kristian Andersen"
    ]
  },
  {
    "index": 47,
    "name": "University of Cape Town",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Nicola Mulder",
      "Ambroise Wonkam"
    ]
  },
  {
    "index": 48,
    "name": "University of Oxford",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Moritz Kramer"
    ]
  },
  {
    "index": 49,
    "name": "Rwanda Biomedical Centre (RBC)",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Vlaude Muvunyi"
    ]
  },
  {
    "index": 50,
    "name": "University of Rwanda",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Leon Mutesa"
    ]
  },
  {
    "index": 51,
    "name": "Institut National de Recherche Biomédicale (INRB), DRC",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Placide Mbala"
    ]
  },
  {
    "index": 52,
    "name": "National Veterinary Laboratory (LANAVET), Cameroon",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 53,
    "name": "University of Yaoundé I",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Francois-Xavier Keou Mbopi"
    ]
  },
  {
    "index": 54,
    "name": "Institut Pasteur de Tunis",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Alia Ben Khala"
    ]
  },
  {
    "index": 55,
    "name": "University of Edinburgh",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Andrew Rambault"
    ]
  },
  {
    "index": 56,
    "name": "Microsoft",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Simon Fraust"
    ]
  },
  {
    "index": 57,
    "name": "University College London (UCL)",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Kate Jones"
    ]
  },
  {
    "index": 58,
    "name": "University of California, San Francisco (UCSF)",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Nevan Krogan"
    ]
  },
  {
    "index": 59,
    "name": "Columbia University",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Ian Lipkin"
    ]
  },
  {
    "index": 60,
    "name": "University of Washington, Seattle",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 61,
    "name": "University of Nebraska Medical Center (UNMC)",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": [
      "Steve Obaro"
    ]
  },
  {
    "index": 62,
    "name": "Federal Ministry of Health & Social Welfare, Nigeria",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 63,
    "name": "National Arbovirus and Vectors Research Centre (NAVRC), Nigeria",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 64,
    "name": "Walter Reed Army Institute of Research (WRAIR), USA",
    "project": "Additional Institutional Collaboration",
    "scope": "",
    "types": [
      "Collaborator"
    ],
    "contacts": []
  },
  {
    "index": 65,
    "name": "Flu Lab",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 66,
    "name": "MacArthur Foundation",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 67,
    "name": "Mastercard Foundation",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 68,
    "name": "Open Philanthropy",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 69,
    "name": "Roche",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 70,
    "name": "European Union",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 71,
    "name": "Fast Grants",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 72,
    "name": "European & Developing Countries Clinical Trials Partnership (EDCTP)",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 73,
    "name": "Illumina",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 74,
    "name": "Rockefeller Foundation",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 75,
    "name": "U.S. National Science Foundation (NSF)",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 76,
    "name": "Oxford Nanopore Technologies",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 77,
    "name": "Yield Giving",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 78,
    "name": "The Trinity Challenge",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 79,
    "name": "The Audacious Project (TED)",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 80,
    "name": "African Society for Laboratory Medicine (ASLM)",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 81,
    "name": "U.S. Centers for Disease Control and Prevention (CDC)",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 82,
    "name": "Volkswagen Foundation",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 83,
    "name": "HJF Medical Research International (HJFMRI)",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 84,
    "name": "Smithsonian Institution",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 85,
    "name": "Access Bank",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  },
  {
    "index": 86,
    "name": "United Nations Development Programme (UNDP)",
    "project": "Additional Research Funder",
    "scope": "",
    "types": [
      "Funder"
    ],
    "contacts": []
  }
];
