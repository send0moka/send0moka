import { Sparkle } from "lucide-react"
import AnimateOnScroll from "../animate-on-scroll"
import { DESIGN_PROCESS_STEPS } from "@/lib/data/design-process"
import type { ProcessStep as ProcessStepData } from "@/types"

// Kartu satu langkah proses desain
const ProcessStep = ({
  icon: Icon,
  stepNumber,
  title,
  description,
}: ProcessStepData) => (
  <AnimateOnScroll delay={0.6} duration={0.6}>
    <div className="flex flex-col gap-3 sm:gap-4 !border !border-text-secondary/50 !p-4 sm:!p-5 md:!p-6 rounded-2xl sm:rounded-3xl w-full min-w-0 sm:w-80">
      <Icon
        size={44}
        className="text-highlight-primary design-step-icon-bg !p-3 sm:!p-4 rounded-full border-2 design-step-icon-border sm:w-[52px] sm:h-[52px] w-11 h-11"
      />
      <p className="text-text-primary text-lg sm:text-xl md:text-2xl font-medium tracking-tight">
        {stepNumber}. {title}
      </p>
      <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
        {description}
      </p>
    </div>
  </AnimateOnScroll>
)

// Section proses desain di halaman About
export default function DesignSection() {
  return (
    <AnimateOnScroll delay={0.4} duration={0.6}>
      <section className="py-10 sm:py-14 lg:py-16 flex flex-col gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-6">
        {/* Label, judul, deskripsi */}
        <aside className="container max-screen">
          <AnimateOnScroll delay={0} duration={0.6}>
            <div className="mb-3 sm:mb-4 flex w-fit items-center gap-1.5 sm:gap-2 text-highlight-primary">
              <Sparkle size={16} className="sm:size-[18px]" />
              <p className="shimmer word-spacing font-clash-display text-xs sm:text-sm uppercase leading-none text-highlight-primary">
                Steps I follow
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2} duration={0.6}>
            <h2 className="!my-3 sm:!my-4 font-clash-display !text-3xl sm:!text-4xl lg:!text-5xl !font-medium text-text-primary">
              My Design Process
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.4} duration={0.6}>
            <p className="mb-6 sm:mb-8 max-w-2xl text-xs sm:text-sm leading-relaxed text-text-secondary">
              I have worked with some of the most innovative industry leaders to
              help build their top-notch products.
            </p>
          </AnimateOnScroll>
        </aside>

        {/* Grid kartu langkah */}
        <aside className="container max-screen grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl w-full">
          {DESIGN_PROCESS_STEPS.map((step) => (
            <ProcessStep
              key={`${step.stepNumber}-${step.title}`}
              icon={step.icon}
              stepNumber={step.stepNumber}
              title={step.title}
              description={step.description}
            />
          ))}
        </aside>
      </section>
    </AnimateOnScroll>
  )
}
