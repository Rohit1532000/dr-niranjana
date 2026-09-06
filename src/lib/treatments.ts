export type Treatment = {
  slug: string;
  title: string;
  tagline: string;
  /** short card copy, reused on the services grid */
  summary: string;
  /** long-form intro paragraphs for the detail page */
  intro: string[];
  symptoms: string[];
  approach: { title: string; text: string }[];
  recovery: string;
};

export const brainTreatments: Treatment[] = [
  {
    slug: "brain-aneurysm-treatment",
    title: "Brain Aneurysm Treatment",
    tagline: "Microsurgical clipping & multimodality aneurysm care",
    summary:
      "Microsurgical clipping and multimodality management of complex, giant and multiple aneurysms, including mirror and basilar tip aneurysms.",
    intro: [
      "A brain aneurysm is a weakened, balloon-like bulge in the wall of a blood vessel supplying the brain. Most remain silent, but a rupture causes bleeding around the brain (subarachnoid haemorrhage) and is a life-threatening emergency.",
      "Dr. Niranjana Rajagopal has managed complex, giant, multiple and mirror aneurysms as part of a 3,000+ case neurosurgical experience, and completed a dedicated microvascular surgery fellowship at Fujita Health University, Japan. Each aneurysm is assessed individually before recommending clipping, endovascular coiling or careful observation.",
    ],
    symptoms: [
      "Sudden, severe 'worst headache of my life' (thunderclap headache)",
      "Neck stiffness, vomiting or sensitivity to light",
      "Drooping eyelid, double vision or a dilated pupil",
      "Seizure or brief loss of consciousness",
      "Sudden weakness or numbness on one side",
    ],
    approach: [
      {
        title: "Detailed vascular imaging",
        text: "CT angiography, MR angiography and digital subtraction angiography (DSA) to map the aneurysm's size, neck, shape and relationship to surrounding vessels.",
      },
      {
        title: "Microsurgical clipping",
        text: "A titanium clip is placed across the neck of the aneurysm under high-magnification microscopy, permanently excluding it from circulation.",
      },
      {
        title: "Multimodality decision-making",
        text: "Where coiling or flow diversion suits the anatomy better, treatment is planned jointly with the neurointervention team.",
      },
      {
        title: "Neuro-ICU vasospasm care",
        text: "Post-bleed care with protocol-driven monitoring for vasospasm, hydrocephalus and electrolyte disturbance.",
      },
    ],
    recovery:
      "Unruptured aneurysm surgery usually means 4–6 days in hospital and a return to desk work in 4–6 weeks. After a rupture, recovery depends on the initial bleed severity and often involves a period of neuro-ICU care followed by structured rehabilitation.",
  },
  {
    slug: "brain-tumor-surgery",
    title: "Brain Tumor Surgery",
    tagline: "Precision microsurgical & skull base tumour removal",
    summary:
      "Precision microsurgical and skull-base removal of brain tumours, pituitary lesions and meningiomas with a focus on preserving function.",
    intro: [
      "Brain tumours may be benign or malignant, and can arise from the brain itself, its coverings, the pituitary gland or spread from elsewhere in the body. The goal of surgery is maximal safe removal while protecting speech, movement, vision and memory.",
      "Dr. Niranjana's practice combines microsurgical technique with skull base training and 50+ complex skull base cases, alongside recognition from the World Federation of Skull Base Societies for her research.",
    ],
    symptoms: [
      "Persistent early-morning headache, often with vomiting",
      "New-onset seizures in an adult",
      "Progressive weakness, numbness or clumsiness",
      "Vision loss, double vision or hormonal changes",
      "Personality, memory or speech changes",
    ],
    approach: [
      {
        title: "Tumour board planning",
        text: "Imaging, histology probability and patient goals are reviewed jointly with oncology and radiation oncology before surgery.",
      },
      {
        title: "Image-guided microsurgery",
        text: "Neuronavigation and the operating microscope allow the smallest safe corridor to the tumour with real-time anatomical guidance.",
      },
      {
        title: "Skull base & endoscopic approaches",
        text: "Endoscopic transnasal surgery for pituitary lesions and dedicated skull base corridors for meningiomas and deep-seated tumours.",
      },
      {
        title: "Function preservation",
        text: "Intraoperative monitoring protects motor, visual and cranial nerve pathways during removal.",
      },
    ],
    recovery:
      "Most patients are mobilised within 24–48 hours and discharged in 5–8 days. Adjuvant radiotherapy or chemotherapy is planned once the final histopathology report is available, with structured imaging follow-up thereafter.",
  },
  {
    slug: "headache-migraine-treatment",
    title: "Headache / Migraine Treatment",
    tagline: "Finding the cause behind chronic headache",
    summary:
      "Detailed neurological evaluation to identify underlying causes of chronic headache and migraine, with targeted medical and surgical care.",
    intro: [
      "Most headaches are primary — migraine, tension-type or cluster headache — and never need surgery. A small but important group are secondary, caused by raised pressure, a tumour, an aneurysm, hydrocephalus or a CSF leak.",
      "A neurosurgical consultation is about separating those two groups confidently, so that treatable causes are not missed and unnecessary surgery is avoided.",
    ],
    symptoms: [
      "Headache that is worst in the early morning or wakes you from sleep",
      "New headache pattern after the age of 50",
      "Headache with vomiting, blurred vision or seizure",
      "Headache with weakness, numbness or unsteadiness",
      "Sudden thunderclap headache — a medical emergency",
    ],
    approach: [
      {
        title: "Structured neurological assessment",
        text: "A detailed history of pattern, triggers and red flags, with a full neurological and fundus examination.",
      },
      {
        title: "Targeted imaging",
        text: "MRI brain with angiography or venography is advised only when clinical features suggest a secondary cause.",
      },
      {
        title: "Medical management",
        text: "Acute and preventive medication, trigger identification, sleep and posture correction for primary headache disorders.",
      },
      {
        title: "Surgical care where indicated",
        text: "Treatment of the underlying cause — hydrocephalus, tumour, Chiari malformation or aneurysm — when imaging identifies one.",
      },
    ],
    recovery:
      "Primary headache management is outpatient, with review at 4–6 weeks to assess response. Where a structural cause is treated surgically, headache relief usually follows within weeks of the procedure.",
  },
  {
    slug: "hydrocephalus-treatment",
    title: "Hydrocephalus Treatment",
    tagline: "ETV and shunt surgery for all age groups",
    summary:
      "Endoscopic third ventriculostomy (ETV) and shunt procedures for all forms of hydrocephalus, including tuberculous and paediatric cases.",
    intro: [
      "Hydrocephalus is a build-up of cerebrospinal fluid inside the brain's ventricles, raising pressure on surrounding brain tissue. It may be congenital, or follow infection, haemorrhage, tumour or head injury.",
      "Dr. Niranjana treats hydrocephalus across all age groups, including complex tuberculous hydrocephalus and hydrocephalus associated with achondroplasia, using both endoscopic and shunt techniques.",
    ],
    symptoms: [
      "Enlarging head size and bulging fontanelle in infants",
      "Headache, vomiting and drowsiness",
      "Downward-fixed gaze ('sunsetting' eyes) in children",
      "Unsteady walking, memory loss and urinary incontinence in adults",
      "Blurred or double vision",
    ],
    approach: [
      {
        title: "Endoscopic third ventriculostomy (ETV)",
        text: "A scarless endoscopic bypass that restores natural CSF flow without implanting any hardware — ideal for obstructive hydrocephalus.",
      },
      {
        title: "Ventriculoperitoneal shunt",
        text: "A programmable valve system that diverts excess fluid to the abdomen, with pressure settings tailored to the patient.",
      },
      {
        title: "Treating the cause",
        text: "Where infection, tumour or haemorrhage is responsible, the underlying condition is addressed alongside CSF diversion.",
      },
      {
        title: "Long-term surveillance",
        text: "Regular clinical and imaging review to detect shunt malfunction or ETV closure early.",
      },
    ],
    recovery:
      "ETV patients typically go home within 3–4 days. Shunt patients need lifelong awareness of malfunction symptoms — returning headache, vomiting or drowsiness warrants immediate review.",
  },
  {
    slug: "head-injury-treatment",
    title: "Head Injury Treatment",
    tagline: "Emergency and definitive traumatic brain injury care",
    summary:
      "Emergency and definitive neurosurgical care for traumatic brain injury, diffuse axonal injury and post-traumatic complications.",
    intro: [
      "Head injury ranges from concussion to severe traumatic brain injury with bleeding, swelling and skull fractures. The first hours matter enormously — timely imaging and surgery when needed change long-term outcomes.",
      "Dr. Niranjana has managed high-volume trauma neurosurgery through her years at SSSIHMS and CDSIMER, where she established emergency neurosurgical and neuro-critical care pathways.",
    ],
    symptoms: [
      "Loss of consciousness, however brief, after impact",
      "Repeated vomiting or worsening headache",
      "Confusion, drowsiness or difficulty waking",
      "Clear fluid or blood from the nose or ear",
      "Seizure, weakness or unequal pupils",
    ],
    approach: [
      {
        title: "Rapid triage & CT imaging",
        text: "Immediate assessment of consciousness level with urgent CT to identify haematoma, contusion or fracture.",
      },
      {
        title: "Surgical evacuation",
        text: "Craniotomy or decompressive craniectomy for extradural, subdural and intracerebral haematomas causing brain compression.",
      },
      {
        title: "Neuro-intensive care",
        text: "Intracranial pressure control, ventilation support and prevention of secondary brain injury.",
      },
      {
        title: "Reconstruction & rehabilitation",
        text: "Cranioplasty where required, with physiotherapy, speech and cognitive rehabilitation planning.",
      },
    ],
    recovery:
      "Mild injuries recover fully within weeks with graded return to activity. Severe injuries need months of rehabilitation; recovery continues for up to two years and is supported by structured follow-up.",
  },
  {
    slug: "blood-clot-in-brain-treatment",
    title: "Blood Clot in Brain Treatment",
    tagline: "Timely evacuation of intracranial haematomas",
    summary:
      "Timely surgical evacuation of intracranial haematomas and clots, with protocol-driven stroke and critical care pathways.",
    intro: [
      "A blood clot inside the skull — extradural, subdural or intracerebral — compresses the brain and raises pressure. Chronic subdural haematoma in older adults can develop weeks after a minor, sometimes forgotten, fall.",
      "Treatment ranges from a small burr-hole drainage under local anaesthesia to a full craniotomy, depending on the clot's age, size and location.",
    ],
    symptoms: [
      "Progressive headache over days or weeks",
      "Gradual weakness of one arm or leg",
      "Confusion, memory loss or personality change in the elderly",
      "Unsteady gait or repeated falls",
      "Rapid drowsiness after a head injury",
    ],
    approach: [
      {
        title: "Urgent CT assessment",
        text: "Non-contrast CT identifies the clot type, volume and degree of midline shift, guiding the urgency of surgery.",
      },
      {
        title: "Burr-hole drainage",
        text: "Chronic subdural collections are drained through small openings, often under local anaesthesia, with rapid symptom relief.",
      },
      {
        title: "Craniotomy evacuation",
        text: "Acute extradural and subdural haematomas are removed through a formal craniotomy to relieve brain compression.",
      },
      {
        title: "Cause correction",
        text: "Review of blood thinners, blood pressure and clotting disorders to reduce the risk of recurrence.",
      },
    ],
    recovery:
      "Burr-hole patients often improve within 24–48 hours and go home in 3–5 days. Recovery after craniotomy for an acute clot depends on the pre-operative neurological state and usually includes physiotherapy.",
  },
  {
    slug: "brain-tumor-care",
    title: "Brain Tumor Care",
    tagline: "Diagnosis, surgery and long-term tumour follow-up",
    summary:
      "Comprehensive tumour board evaluation, image-guided surgery and structured post-operative follow-up for benign and malignant tumours.",
    intro: [
      "Brain tumour care extends well beyond the operation. It begins with an accurate diagnosis, continues through surgery and adjuvant treatment, and needs years of structured imaging surveillance.",
      "Dr. Niranjana coordinates this pathway end to end — from the first MRI to survivorship follow-up — so that patients and families always know the next step.",
    ],
    symptoms: [
      "Headache that is progressive rather than episodic",
      "First seizure in adult life",
      "Gradual limb weakness, speech or visual disturbance",
      "Hearing loss or facial numbness on one side",
      "Unexplained hormonal or menstrual changes",
    ],
    approach: [
      {
        title: "Accurate characterisation",
        text: "Advanced MRI sequences — spectroscopy, perfusion and tractography — help predict tumour type and its relationship to critical pathways.",
      },
      {
        title: "Multidisciplinary tumour board",
        text: "Neurosurgery, medical oncology, radiation oncology and pathology agree a plan before any intervention.",
      },
      {
        title: "Surgery or biopsy",
        text: "Maximal safe resection where feasible, or stereotactic biopsy when the lesion is deep or diffuse.",
      },
      {
        title: "Structured surveillance",
        text: "A defined imaging schedule with clear thresholds for re-intervention, plus support for seizure and steroid management.",
      },
    ],
    recovery:
      "Post-operative imaging within 48 hours confirms the extent of removal. Adjuvant therapy usually begins 3–4 weeks after surgery, with follow-up scans every 3–6 months depending on tumour grade.",
  },
  {
    slug: "stroke-treatment",
    title: "Stroke Treatment",
    tagline: "Apex stroke pathway — assess, intervene, rehabilitate",
    summary:
      "Apex stroke-care program pioneered at CDSIMER — rapid assessment, intervention and rehabilitation for ischaemic and haemorrhagic stroke.",
    intro: [
      "Stroke is a time-critical emergency: brain tissue is lost every minute that blood flow is interrupted. Ischaemic stroke is caused by a blocked artery, haemorrhagic stroke by a bleed.",
      "Dr. Niranjana pioneered an apex stroke treatment program at CDSIMER, building the protocols, team and pathways that shorten door-to-treatment time.",
    ],
    symptoms: [
      "Sudden facial droop on one side",
      "Sudden weakness or numbness of an arm or leg",
      "Slurred speech or inability to find words",
      "Sudden loss of vision or double vision",
      "Sudden severe headache with vomiting or collapse",
    ],
    approach: [
      {
        title: "FAST triage and imaging",
        text: "Immediate CT and CT angiography distinguish ischaemic from haemorrhagic stroke and identify large-vessel occlusion.",
      },
      {
        title: "Reperfusion therapy",
        text: "Thrombolysis within the treatment window, and referral for mechanical thrombectomy where a large vessel is blocked.",
      },
      {
        title: "Surgical decompression",
        text: "Decompressive craniectomy for malignant infarction, and clot evacuation for significant intracerebral haemorrhage.",
      },
      {
        title: "Secondary prevention",
        text: "Blood pressure, diabetes, lipid and rhythm management to prevent a second stroke, alongside rehabilitation.",
      },
    ],
    recovery:
      "Rehabilitation begins in the first days after stabilisation. Most functional recovery occurs in the first 3–6 months, with continued gains for up to a year through physiotherapy, occupational and speech therapy.",
  },
];

export const spineTreatments: Treatment[] = [
  {
    slug: "back-pain-treatment",
    title: "Back Pain Treatment",
    tagline: "Stepwise, evidence-based care for chronic back pain",
    summary:
      "Systematic diagnosis and stepwise care for chronic back pain — from conservative management to minimally invasive surgical options.",
    intro: [
      "Back pain is extremely common and the large majority of patients never need surgery. The value of a specialist consultation lies in identifying which pain is mechanical, which is nerve-related, and which signals something more serious.",
      "Dr. Niranjana follows a stepwise approach: accurate diagnosis first, conservative care next, and surgery only where there is a clear structural cause with matching symptoms.",
    ],
    symptoms: [
      "Pain radiating from the back down the leg (sciatica)",
      "Numbness, tingling or weakness in a limb",
      "Pain that worsens on walking and eases on sitting",
      "Night pain, fever or unexplained weight loss",
      "Loss of bladder or bowel control — a surgical emergency",
    ],
    approach: [
      {
        title: "Clinical diagnosis",
        text: "Detailed history and examination to localise the pain generator before ordering imaging.",
      },
      {
        title: "Targeted imaging",
        text: "X-rays with dynamic views and MRI where symptoms suggest nerve compression, infection or instability.",
      },
      {
        title: "Conservative programme",
        text: "Structured physiotherapy, core strengthening, posture and ergonomic correction, and medication for a defined trial period.",
      },
      {
        title: "Minimally invasive surgery",
        text: "Endoscopic or tubular decompression when a clear structural cause persists despite conservative treatment.",
      },
    ],
    recovery:
      "Most patients improve significantly within 6–8 weeks of a structured conservative programme. Where minimally invasive surgery is needed, patients usually walk the same day and return to desk work within 2–3 weeks.",
  },
  {
    slug: "cervical-spine-surgery",
    title: "Cervical Spine Surgery",
    tagline: "Anterior and posterior neck surgery with precision fixation",
    summary:
      "Anterior and posterior cervical procedures for disc prolapse, myelopathy and instability, with precision screw-placement techniques.",
    intro: [
      "The cervical spine houses the spinal cord in a narrow canal, so compression here can affect the arms, legs, balance and bladder. Cervical disc prolapse, spondylotic myelopathy and instability are the commonest indications for surgery.",
      "Untreated myelopathy tends to progress in a stepwise fashion, which is why timely decompression matters more here than anywhere else in the spine.",
    ],
    symptoms: [
      "Neck pain radiating into the shoulder, arm or fingers",
      "Numbness or tingling in the hands",
      "Clumsiness — dropping objects, difficulty buttoning a shirt",
      "Unsteady, wide-based walking",
      "Weakness of grip or arm muscles",
    ],
    approach: [
      {
        title: "ACDF and disc replacement",
        text: "Anterior cervical discectomy with fusion or artificial disc replacement, chosen according to age, levels involved and alignment.",
      },
      {
        title: "Posterior decompression",
        text: "Laminectomy or laminoplasty for multilevel canal stenosis and ossified posterior longitudinal ligament.",
      },
      {
        title: "Precision instrumentation",
        text: "Lateral mass and pedicle screw fixation performed with meticulous technique for instability and deformity.",
      },
      {
        title: "Cord monitoring",
        text: "Intraoperative neuromonitoring safeguards spinal cord function throughout the procedure.",
      },
    ],
    recovery:
      "Hospital stay is typically 2–4 days. Arm pain often improves immediately; cord-related symptoms recover more gradually over 6–12 months. Driving usually resumes at 3–4 weeks.",
  },
  {
    slug: "degenerative-disc-disease",
    title: "Degenerative Disc Disease",
    tagline: "Motion-preserving and fusion options for worn discs",
    summary:
      "Individualised treatment of disc degeneration, spondylolisthesis and nerve compression using motion-preserving and fusion techniques.",
    intro: [
      "Discs lose water content and height with age, which can narrow the space available for nerves and shift load onto the facet joints. Degeneration on a scan is common and not always the cause of pain — the clinical picture must match.",
      "Treatment is therefore individualised: many patients need only a structured rehabilitation programme, while those with nerve compression or instability benefit from surgery.",
    ],
    symptoms: [
      "Deep, aching back pain worse on sitting or bending",
      "Pain radiating into the buttock and leg",
      "Morning stiffness that eases with movement",
      "Episodic flare-ups with increasing frequency",
      "Leg heaviness or weakness on prolonged walking",
    ],
    approach: [
      {
        title: "Matching symptoms to imaging",
        text: "Only degenerative levels that explain the clinical picture are considered for intervention.",
      },
      {
        title: "Rehabilitation first",
        text: "Core stabilisation, weight management and activity modification form the foundation of treatment.",
      },
      {
        title: "Motion-preserving surgery",
        text: "Disc replacement or dynamic stabilisation where preserving movement at the segment is advantageous.",
      },
      {
        title: "Fusion for instability",
        text: "TLIF/PLIF with pedicle screw fixation for spondylolisthesis and segmental instability.",
      },
    ],
    recovery:
      "Non-surgical patients usually see meaningful improvement over 8–12 weeks. After fusion, walking begins the next day, bracing may be advised for 6 weeks, and bony fusion completes over 6–9 months.",
  },
  {
    slug: "disc-replacement-surgery",
    title: "Disc Replacement Surgery",
    tagline: "Artificial disc surgery that preserves spinal motion",
    summary:
      "Artificial disc replacement for suitable candidates — restoring spinal motion while relieving nerve root and cord compression.",
    intro: [
      "Artificial disc replacement removes a damaged disc and replaces it with a mobile implant, relieving nerve compression while preserving movement at that level. Unlike fusion, it aims to reduce extra stress on neighbouring discs.",
      "Careful patient selection is what makes this operation successful — good alignment, preserved facet joints and single or two-level disease are the key criteria.",
    ],
    symptoms: [
      "Arm or leg pain from a single-level disc prolapse",
      "Numbness or weakness in a specific nerve distribution",
      "Persistent symptoms despite 6+ weeks of conservative care",
      "Preserved spinal alignment on imaging",
      "Younger, active patients wanting to retain motion",
    ],
    approach: [
      {
        title: "Candidate assessment",
        text: "Dynamic X-rays, MRI and facet joint evaluation confirm whether motion preservation is appropriate.",
      },
      {
        title: "Complete decompression",
        text: "The disc and any compressive fragments or osteophytes are removed under the microscope before implantation.",
      },
      {
        title: "Implant sizing and placement",
        text: "The prosthesis is sized and centred precisely under fluoroscopy to reproduce natural movement.",
      },
      {
        title: "Early mobilisation",
        text: "No prolonged bracing is needed; movement is encouraged early to maintain implant mobility.",
      },
    ],
    recovery:
      "Most patients walk within hours and go home in 2–3 days. Desk work resumes at 2–3 weeks and unrestricted activity, including sport, at around 3 months.",
  },
  {
    slug: "scoliosis-treatment",
    title: "Scoliosis Treatment",
    tagline: "Deformity assessment and correction surgery",
    summary:
      "Evaluation and deformity-correction surgery for scoliosis and spinal alignment disorders in adolescents and adults.",
    intro: [
      "Scoliosis is a sideways curvature of the spine, often with rotation. Adolescent curves may progress rapidly during growth spurts, while adult degenerative scoliosis develops from asymmetric disc and joint wear.",
      "Treatment depends on the curve magnitude, the patient's remaining growth, and whether the curve causes pain, imbalance or nerve compression.",
    ],
    symptoms: [
      "Uneven shoulders, waist or hip position",
      "One shoulder blade more prominent than the other",
      "Leaning to one side or a visible rib hump on bending forward",
      "Back pain and fatigue on prolonged standing",
      "Leg pain or numbness in adult degenerative curves",
    ],
    approach: [
      {
        title: "Full-length imaging",
        text: "Standing whole-spine radiographs with Cobb angle measurement, plus MRI to exclude underlying cord anomalies.",
      },
      {
        title: "Observation and bracing",
        text: "Growth-phase monitoring at 4–6 month intervals; bracing for moderate curves in skeletally immature patients.",
      },
      {
        title: "Correction and fusion",
        text: "Pedicle screw instrumentation with derotation manoeuvres to correct the curve and restore balance.",
      },
      {
        title: "Decompression in adults",
        text: "Degenerative curves with nerve compression are decompressed alongside alignment correction.",
      },
    ],
    recovery:
      "Hospital stay after correction is typically 5–7 days. Walking begins within 2–3 days, school or desk work resumes at 4–6 weeks, and contact sport is usually deferred for 9–12 months.",
  },
  {
    slug: "spinal-stenosis-surgery",
    title: "Spinal Stenosis Surgery",
    tagline: "Decompression that restores comfortable walking distance",
    summary:
      "Decompression and stabilisation for lumbar and cervical stenosis, relieving pain, numbness and walking difficulty.",
    intro: [
      "Spinal stenosis is narrowing of the spinal canal, usually from thickened ligaments, bulging discs and enlarged facet joints. The classic symptom is neurogenic claudication — leg pain and heaviness after walking a short distance, relieved by sitting or bending forward.",
      "Decompression is one of the most reliably satisfying operations in spine surgery when the diagnosis is correct, restoring walking distance and independence.",
    ],
    symptoms: [
      "Leg pain, heaviness or cramping on walking",
      "Relief on sitting, bending forward or leaning on a trolley",
      "Progressively shorter walking distance",
      "Numbness or pins-and-needles in both legs",
      "Balance difficulty in cervical stenosis",
    ],
    approach: [
      {
        title: "Confirming the diagnosis",
        text: "MRI correlated with symptoms, and vascular assessment where claudication could be circulatory in origin.",
      },
      {
        title: "Tubular / endoscopic decompression",
        text: "Muscle-sparing decompression through a small port, preserving the midline structures and spinal stability.",
      },
      {
        title: "Open laminectomy",
        text: "Wide decompression for multilevel, severe stenosis where a broader exposure is required.",
      },
      {
        title: "Selective fusion",
        text: "Instrumented fusion added only where there is proven instability or spondylolisthesis.",
      },
    ],
    recovery:
      "Patients typically walk the same evening and go home within 2–4 days. Walking distance improves progressively over 6–12 weeks with a graded walking programme.",
  },
  {
    slug: "atlanto-axial-dislocation-treatment",
    title: "Atlanto-Axial Dislocation Treatment",
    tagline: "Complex craniovertebral junction surgery and C1–C2 fixation",
    summary:
      "Complex craniovertebral junction (CVJ) surgery with C1–C2 fixation for atlanto-axial dislocation and instability.",
    intro: [
      "Atlanto-axial dislocation is instability between the first two neck vertebrae, at the junction where the skull meets the spine. It may be congenital, post-traumatic, or the result of rheumatoid arthritis or infection.",
      "Because the spinal cord at this level controls all four limbs and breathing, surgery here demands precise technique. Dr. Niranjana has trained specifically in craniovertebral junction and deformity-correction techniques.",
    ],
    symptoms: [
      "Persistent neck pain with restricted head movement",
      "Weakness or clumsiness of all four limbs",
      "Tingling in the hands and feet",
      "Unsteady walking and frequent falls",
      "Difficulty swallowing or breathing in severe cases",
    ],
    approach: [
      {
        title: "Dynamic CVJ imaging",
        text: "Flexion-extension radiographs, CT with reconstruction and MRI define reducibility and cord compression.",
      },
      {
        title: "Reduction and realignment",
        text: "Intraoperative distraction and realignment of C1 on C2 restores the space available for the cord.",
      },
      {
        title: "C1–C2 fixation and fusion",
        text: "Goel-Harms lateral mass and pars screw fixation with bone grafting for durable stability.",
      },
      {
        title: "Transoral / posterior decompression",
        text: "Additional decompression where the dislocation is irreducible and the cord remains compressed.",
      },
    ],
    recovery:
      "Hospital stay is usually 5–7 days with a cervical collar for 6–12 weeks. Neurological recovery continues over 6–12 months, with fusion confirmed on CT at around 6 months.",
  },
  {
    slug: "spinal-tuberculosis-treatment",
    title: "Spinal Tuberculosis Treatment",
    tagline: "Medical therapy, decompression and reconstruction",
    summary:
      "Medical and surgical management of spinal TB — decompression, deformity correction and reconstruction of infected vertebrae.",
    intro: [
      "Spinal tuberculosis (Pott's spine) is the commonest form of skeletal TB in India. It destroys vertebral bodies and discs, forms abscesses, and can cause severe kyphotic deformity and paralysis if untreated.",
      "Most patients respond to anti-tubercular therapy alone. Surgery is reserved for neurological deficit, instability, severe deformity or failure of medical treatment.",
    ],
    symptoms: [
      "Persistent localised back pain, often worse at night",
      "Low-grade evening fever, weight loss and loss of appetite",
      "A visible sharp angular hump in the back",
      "Weakness or numbness of the legs",
      "Bladder or bowel disturbance in advanced disease",
    ],
    approach: [
      {
        title: "Confirming the diagnosis",
        text: "MRI, CT-guided biopsy, GeneXpert and culture to confirm TB and detect drug resistance before treatment.",
      },
      {
        title: "Anti-tubercular therapy",
        text: "A supervised multi-drug regimen for 12–18 months with regular monitoring of response and liver function.",
      },
      {
        title: "Decompression and drainage",
        text: "Surgical debridement of infected tissue and drainage of abscesses compressing the spinal cord.",
      },
      {
        title: "Reconstruction and stabilisation",
        text: "Cage or bone graft reconstruction with instrumentation to correct kyphosis and restore stability.",
      },
    ],
    recovery:
      "Pain and fever typically improve within 4–8 weeks of starting therapy. Post-surgical patients mobilise within days with bracing, while medication continues for the full prescribed course.",
  },
  {
    slug: "endoscopic-removal-of-spinal-tumors",
    title: "Endoscopic Removal of Spinal Tumors",
    tagline: "Keyhole spinal tumour surgery with faster recovery",
    summary:
      "Minimally invasive and endoscopic (UBE) techniques for spinal tumour removal — smaller incisions, faster recovery, less pain.",
    intro: [
      "Spinal tumours may arise within the cord, from its coverings, from the nerve roots, or spread to the vertebrae from elsewhere. Traditionally these required wide open exposures with extensive muscle stripping.",
      "Dr. Niranjana holds fellowships in minimally invasive and endoscopic (UBE — unilateral biportal endoscopic) spine surgery, allowing selected tumours to be removed through small portals with far less tissue disruption.",
    ],
    symptoms: [
      "Persistent back pain unrelated to activity, often worse at night",
      "Progressive weakness or numbness in the limbs",
      "A band-like tightness around the chest or abdomen",
      "Unsteady gait or loss of coordination",
      "Bladder or bowel dysfunction",
    ],
    approach: [
      {
        title: "Precise tumour localisation",
        text: "Contrast MRI with whole-spine screening determines the tumour's compartment and the safest corridor.",
      },
      {
        title: "Biportal endoscopic removal",
        text: "Two small portals provide continuous irrigation, magnified visualisation and full instrument freedom without muscle stripping.",
      },
      {
        title: "Tubular microsurgery",
        text: "Muscle-splitting tubular retractors for intradural and nerve sheath tumours needing microsurgical dissection.",
      },
      {
        title: "Stability preservation",
        text: "Facet joints and posterior ligaments are preserved wherever possible, often avoiding the need for fusion.",
      },
    ],
    recovery:
      "Blood loss is minimal and most patients mobilise the same day, with discharge in 2–3 days. Return to light work is typically 2–3 weeks, compared to 6–8 weeks after equivalent open surgery.",
  },
];

export const allTreatments = [...brainTreatments, ...spineTreatments];

export function findTreatment(
  category: "brain" | "spine",
  slug: string,
): Treatment | undefined {
  const list = category === "brain" ? brainTreatments : spineTreatments;
  return list.find((t) => t.slug === slug);
}
