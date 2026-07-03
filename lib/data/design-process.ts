import {
  BrainCircuit,
  CodeXml,
  PencilRuler,
  PenLine,
  ShieldCheck,
} from "lucide-react"
import type { ProcessStep } from "@/types"

// Langkah-langkah proses desain (halaman about)
export const DESIGN_PROCESS_STEPS: ProcessStep[] = [
  {
    icon: BrainCircuit,
    stepNumber: "01",
    title: "Strategize",
    description:
      "To create something awesome, one must first talk about the details. Planning is essential.",
  },
  {
    icon: PenLine,
    stepNumber: "02",
    title: "Wireframe",
    description:
      "After hashing out the details of the website, it's easy to throw the ideas onto pen & paper.",
  },
  {
    icon: PencilRuler,
    stepNumber: "03",
    title: "Design",
    description:
      "The most fun part of all - adding pizzaz to the wirefreames and bring it to life.",
  },
  {
    icon: CodeXml,
    stepNumber: "04",
    title: "Development",
    description:
      "The design may be final but it needs to be functional and practical. Development is key.",
  },
  {
    icon: ShieldCheck,
    stepNumber: "05",
    title: "Quality Assurance",
    description:
      "Website load times, SEO, file optimization, etc., weigh in to the quality of the site.",
  },
]
