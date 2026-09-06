import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "When should I see a neurosurgeon for back pain?",
    a: "Most back pain resolves with medication and physiotherapy. You should consult a neurosurgeon if your pain radiates down the arm or leg, is accompanied by numbness, tingling or weakness, if you have difficulty walking, loss of bladder or bowel control, or if pain persists beyond 4–6 weeks despite treatment. Dr. Niranjana always begins with the most conservative effective option and recommends surgery only when clearly indicated.",
  },
  {
    q: "What are the warning signs of a brain aneurysm?",
    a: "An unruptured aneurysm often causes no symptoms and may be found on a scan done for another reason. A sudden, severe 'thunderclap' headache — often described as the worst headache of one's life — along with neck stiffness, vomiting, blurred vision or loss of consciousness can indicate a ruptured aneurysm and is a medical emergency. Call emergency services immediately.",
  },
  {
    q: "Is brain tumour surgery safe?",
    a: "Modern neurosurgery uses operating microscopes, neuronavigation, intraoperative monitoring and endoscopic techniques that make brain tumour surgery significantly safer than in the past. Outcomes depend on the tumour's type, size and location. Dr. Niranjana has extensive microsurgical and skull-base experience and will discuss the expected benefits and risks for your specific case in detail before any decision is made.",
  },
  {
    q: "What is minimally invasive spine surgery?",
    a: "Minimally invasive and endoscopic (MISS/UBE) spine surgery treats disc prolapse, stenosis and even spinal tumours through very small incisions using tubular retractors and endoscopes. Benefits include less muscle damage, reduced blood loss, shorter hospital stay and faster return to normal activity. Dr. Niranjana holds dedicated fellowships in minimally invasive and endoscopic spine surgery.",
  },
  {
    q: "What is hydrocephalus and how is it treated in children?",
    a: "Hydrocephalus is a build-up of cerebrospinal fluid within the brain. In children it may be present at birth or develop after infections, haemorrhage or tumours. Treatment is usually surgical — either a shunt that drains the fluid, or an endoscopic third ventriculostomy (ETV), a scarless endoscopic procedure that creates a natural bypass. Dr. Niranjana has performed 150+ paediatric neurosurgical cases.",
  },
  {
    q: "Do all spinal problems need surgery?",
    a: "No — the large majority do not. Conditions like disc degeneration, mild stenosis and most back pain respond well to medication, physiotherapy, posture correction and lifestyle changes. Surgery is advised only when there is progressive neurological weakness, severe stenosis, instability, deformity, or pain that fails conservative treatment.",
  },
  {
    q: "What should I bring to my first consultation?",
    a: "Please bring all previous medical records, MRI/CT scans (films or CD/links), current prescriptions, and a list of your symptoms with their duration. If you have diabetes, blood pressure, or take blood thinners, please mention this. Reports in any language are fine — Dr. Niranjana speaks Tamil, English, Hindi, Kannada, Telugu and Malayalam.",
  },
  {
    q: "How do I book an appointment with Dr. Niranjana?",
    a: "You can book a consultation by calling +91 63633 08821, emailing niranjana.rajagopal@gmail.com, or filling the appointment form on this page. OPD consultations are at Bangalore Baptist Hospital, Bangalore. For urgent neurological emergencies, proceed directly to the hospital emergency department.",
  },
];

export function Faq() {
  return (
    <section id="faqs" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.28em] text-teal uppercase">
              FAQs
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-deep sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-muted-foreground">
              Answers to the questions patients ask most often about brain and
              spine conditions, surgery and appointments. If your question
              isn't covered here, please reach out — every query is answered
              personally.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-deep px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy"
            >
              Ask a Question
            </a>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="mb-3 rounded-2xl border border-border bg-card px-6 data-[state=open]:border-teal/40 data-[state=open]:shadow-lg data-[state=open]:shadow-navy/5"
              >
                <AccordionTrigger className="py-5 text-left text-sm font-bold text-navy-deep hover:text-teal hover:no-underline sm:text-base">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
