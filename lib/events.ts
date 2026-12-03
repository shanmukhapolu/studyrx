import { MessageSquareText, Pill, Smile, Heart, Apple, SpellCheck2, SquareActivity, Stethoscope, Library, Earth, Calculator } from "lucide-react";

export interface HosaEvent {
  id: string;
  name: string;
  description: string;
  icon: any;
  questionBankFile: string;
  published: boolean;
}

export const HOSA_EVENTS: HosaEvent[] = [
  {
    id: "medical-terminology",
    name: "Medical Terminology",
    description: "Assess knowledge of medical vocabulary, including prefixes, suffixes, root words, and their application across clinical settings",
    icon: MessageSquareText,
    questionBankFile: "/questions/medical-terminology.json",
    published: true,
  },
  {
    id: "medical-spelling",
    name: "Medical Spelling",
    description: "Assess knowledge of accurate spelling and recognition of complex medical terms derived from prefixes, suffixes, and root words",
    icon: SpellCheck2,
    questionBankFile: "/questions/medical-spelling.json",
    published: true,
  },
  {
    id: "respiratory-therapy",
    name: "Respiratory Therapy",
    description: "Assess knowledge of respiratory system anatomy, diseases, diagnostic methods, and therapeutic interventions in patient care.",
    icon: SquareActivity,
    questionBankFile: "/questions/respiratory-therapy.json",
    published: true,
  },
  {
    id: "world-health-and-disparities",
    name: "World Health & Disparities",
    description: "Assess knowledge of global health issues, epidemiology, social determinants of health, and healthcare disparities.",
    icon: Earth,
    questionBankFile: "/questions/world-health-and-disparities.json",
    published: false,
  },
  {
    id: "anatomy-and-physiology",
    name: "Anatomy & Physiology",
    description: "Assess knowledge of the structure and function of human body systems, including organization, homeostasis, and the interactions necessary for maintaining life.",
    icon: Stethoscope,
    questionBankFile: "/questions/anatomy-and-physiology.json",
    published: true,
  },
  {
    id: "health-informatics",
    name: "Health Informatics",
    description: "Assess knowledge of health information systems, data management, electronic health records, and the use of technology to improve patient care, safety, and healthcare outcomes",
    icon: Library,
    questionBankFile: "/questions/health-informatics.json",
    published: true,
  },
  {
    id: "medical-math",
    name: "Medical Math",
    description: "Assess knowledge of dosage calculations, unit conversions, IV flow rates, and other mathematical applications in healthcare.",
    icon: Calculator,
    questionBankFile: "/questions/medical-math.json",
    published: false,
  },
  {
    id: "pathophysiology",
    name: "Pathophysiology",
    description: "Assess knowledge of disease processes, cellular changes, and the pathophysiology of disorders affecting major body systems.",
    icon: Stethoscope,
    questionBankFile: "/questions/pathophysiology.json",
    published: true,
  },
  {
    id: "dental-science",
    name: "Dental Science",
    description: "Assess knowledge of dental anatomy, oral pathology, tooth morphology, infection control, dental instruments, radiology, and emergencies.",
    icon: Smile,
    questionBankFile: "/questions/dental-science.json",
    published: true,
  },
  {
    id: "clinical-laboratory-science",
    name: "Clinical Laboratory Science",
    description: "Assess knowledge of clinical laboratory professions, laboratory safety, hematology, immunology, urinalysis, clinical chemistry, microbiology, and parasitology.",
    icon: Library,
    questionBankFile: "/questions/clinical-laboratory-science.json",
    published: true,
  },
  {
    id: "behavioral-health",
    name: "Behavioral Health",
    description: "Assess knowledge of psychology, behavioral health conditions, prevention, recovery, wellness, and the systems supporting behavioral healthcare.",
    icon: Heart,
    questionBankFile: "/questions/behavioral-health.json",
    published: true,
  },
  {
    id: "human-growth-and-development",
    name: "Human Growth & Development",
    description: "Assess knowledge of human development across the lifespan, including prenatal development, childhood, adolescence, adulthood, aging, and social influences.",
    icon: Apple,
    questionBankFile: "/questions/human-growth-and-development.json",
    published: true,
  },
  {
    id: "forensic-science",
    name: "Forensic Science",
    description: "Assess knowledge of forensic science principles, evidence handling, forensic anthropology, entomology, DNA analysis, and forensic psychology.",
    icon: Library,
    questionBankFile: "/questions/forensic-science.json",
    published: true,
  },
  {
    id: "math-for-health-professionals",
    name: "Math For Health Professionals",
    description: "Assess mathematical concepts used in healthcare, including conversions, measurement, percentages, ratios, and medical terminology.",
    icon: Calculator,
    questionBankFile: "/questions/math-for-health-professionals.json",
    published: true,
  }/*,
  {
    id: "nutrition",
    name: "Nutrition",
    description: "Assess knowledge of nutrients, dietary principles, metabolism, and their role in health, disease prevention, and patient care",
    icon: Apple,
    questionBankFile: "/questions/nutrition.json"
  },
  {
    id: "pharmacology",
    name: "Pharmacology",
    description: "Assess knowledge of drug classifications, mechanisms of action, therapeutic uses, side effects, and safe medication practices",
    icon: Pill,
    questionBankFile: "/questions/pharmacology.json"
  },
  {
    id: "dental-terminology",
    name: "Dental Terminology",
    description: "Assess knowledge of dental anatomy, procedures, diseases, and terminology used in oral health care",
    icon: Smile,
    questionBankFile: "/questions/dental-terminology.json"
  }*/
];

export const HOSA_EVENTS_DISPLAY_ORDER: HosaEvent[] = [...HOSA_EVENTS].sort((a, b) => {
  if (a.published === b.published) return 0;
  return a.published ? -1 : 1;
});

export function getEventById(eventId: string): HosaEvent | undefined {
  return HOSA_EVENTS.find((event) => event.id === eventId);
}

export function getEventName(eventId: string): string {
  const event = getEventById(eventId);
  return event?.name || eventId;
}

export function isEventPublished(eventId: string): boolean {
  const event = getEventById(eventId);
  return Boolean(event?.published);
}
