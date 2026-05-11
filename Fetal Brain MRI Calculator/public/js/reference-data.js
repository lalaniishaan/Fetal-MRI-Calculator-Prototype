export const APP_NOTICE =
  "Concept build only. Several normative curves are seeded placeholders from the design document and must be replaced with extracted peer-reviewed coefficients/tables before clinical use.";

export const SOURCE_STATUS = {
  demo: "Seeded demo curve",
  doc: "Design-doc coefficient",
  threshold: "Consensus threshold"
};

export const PARAMETERS = [
  {
    id: "skull_bpd",
    group: "global",
    label: "Skull BPD",
    fullName: "Skull biparietal diameter",
    unit: "mm",
    reportSection: "Global brain and skull growth",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Placeholder curve pending Tilea 2009 / Kyriakopoulou 2017 extraction",
    model: { type: "polynomial", mean: [-0.05, 5.5, -42], sd: [0.03, 2.5] },
    tooltip: {
      definition: "Distance between the parietal bones on a standard axial fetal head plane.",
      measure: "Measure in the axial plane at the thalami and cavum septum pellucidum; use a consistent caliper convention.",
      significance: "Supports assessment of head growth and screening for microcephaly or macrocephaly."
    }
  },
  {
    id: "skull_ofd",
    group: "global",
    label: "Skull OFD",
    fullName: "Skull occipito-frontal diameter",
    unit: "mm",
    reportSection: "Global brain and skull growth",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Placeholder curve pending Tilea 2009 extraction",
    model: { type: "polynomial", mean: [-0.065, 7.05, -53], sd: [0.04, 3.1] },
    tooltip: {
      definition: "Longest front-to-back measurement of the fetal skull.",
      measure: "Measure from the frontal to occipital outer table at the widest diameter.",
      significance: "Used with BPD to assess head size and cephalic index."
    }
  },
  {
    id: "brain_bpd",
    group: "global",
    label: "Brain BPD",
    fullName: "Brain biparietal diameter",
    unit: "mm",
    reportSection: "Global brain and skull growth",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Prototype centile table shaped after Kyriakopoulou 2017 schema",
    model: {
      type: "centileTable",
      data: [
        { ga: 18, p5: 30.6, p50: 35.2, p95: 39.8 },
        { ga: 20, p5: 37.4, p50: 42.0, p95: 46.6 },
        { ga: 22, p5: 43.8, p50: 48.4, p95: 53.0 },
        { ga: 24, p5: 50.2, p50: 54.8, p95: 59.4 },
        { ga: 26, p5: 55.4, p50: 60.0, p95: 64.6 },
        { ga: 28, p5: 60.6, p50: 65.2, p95: 69.8 },
        { ga: 30, p5: 65.4, p50: 70.0, p95: 74.6 },
        { ga: 32, p5: 69.8, p50: 74.4, p95: 79.0 },
        { ga: 34, p5: 73.8, p50: 78.4, p95: 83.0 },
        { ga: 36, p5: 77.4, p50: 82.0, p95: 86.6 },
        { ga: 38, p5: 80.6, p50: 85.2, p95: 89.8 },
        { ga: 40, p5: 83.4, p50: 88.0, p95: 92.6 }
      ]
    },
    tooltip: {
      definition: "Maximal brain width from side to side.",
      measure: "Measure in the axial plane at the thalami and CSP, using the widest brain diameter.",
      significance: "Helps distinguish primary skull size abnormality from smaller brain volume."
    }
  },
  {
    id: "brain_ofd",
    group: "global",
    label: "Brain OFD",
    fullName: "Brain occipito-frontal diameter",
    unit: "mm",
    reportSection: "Global brain and skull growth",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Prototype centile table shaped after Kyriakopoulou 2017 schema",
    model: {
      type: "centileTable",
      data: [
        { ga: 18, p5: 43.2, p50: 49.8, p95: 56.4 },
        { ga: 20, p5: 51.4, p50: 58.0, p95: 64.6 },
        { ga: 22, p5: 59.2, p50: 65.8, p95: 72.4 },
        { ga: 24, p5: 66.8, p50: 73.4, p95: 80.0 },
        { ga: 26, p5: 73.6, p50: 80.2, p95: 86.8 },
        { ga: 28, p5: 80.0, p50: 86.6, p95: 93.2 },
        { ga: 30, p5: 85.4, p50: 92.0, p95: 98.6 },
        { ga: 32, p5: 90.4, p50: 97.0, p95: 103.6 },
        { ga: 34, p5: 95.6, p50: 102.2, p95: 108.8 },
        { ga: 36, p5: 100.0, p50: 106.6, p95: 113.2 },
        { ga: 38, p5: 104.0, p50: 110.6, p95: 117.2 },
        { ga: 40, p5: 107.4, p50: 114.0, p95: 120.6 }
      ]
    },
    tooltip: {
      definition: "Longest front-to-back measurement of the fetal brain.",
      measure: "Measure on the transverse plane at the widest frontal-occipital brain span.",
      significance: "Used with brain BPD for brain cephalic index and brain-skull discordance."
    }
  },
  {
    id: "left_atrium",
    group: "ventricular",
    label: "Left Atrium",
    fullName: "Left atrial ventricular diameter",
    unit: "mm",
    reportSection: "Ventricular system",
    validGa: [18, 40],
    sourceStatus: "threshold",
    source: "Ventriculomegaly threshold from fetal neurosonography consensus",
    model: { type: "constant", mean: 6.5, sd: 1.35 },
    thresholds: { high: 10, criticalHigh: 15 },
    tooltip: {
      definition: "Width of the left lateral ventricular atrium.",
      measure: "Measure inner-to-inner at the glomus of the choroid plexus, perpendicular to the ventricle axis.",
      significance: "Atrial diameter >=10 mm triggers ventriculomegaly assessment."
    }
  },
  {
    id: "right_atrium",
    group: "ventricular",
    label: "Right Atrium",
    fullName: "Right atrial ventricular diameter",
    unit: "mm",
    reportSection: "Ventricular system",
    validGa: [18, 40],
    sourceStatus: "threshold",
    source: "Ventriculomegaly threshold from fetal neurosonography consensus",
    model: { type: "constant", mean: 6.5, sd: 1.35 },
    thresholds: { high: 10, criticalHigh: 15 },
    tooltip: {
      definition: "Width of the right lateral ventricular atrium.",
      measure: "Measure inner-to-inner at the glomus of the choroid plexus, perpendicular to the ventricle axis.",
      significance: "Used for ventriculomegaly severity and side-to-side asymmetry."
    }
  },
  {
    id: "corpus_callosum",
    group: "midline",
    label: "Corpus Callosum",
    fullName: "Corpus callosum length",
    unit: "mm",
    reportSection: "Midline structures",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Placeholder curve pending Harreld 2011 / Corroenne 2023 extraction",
    model: { type: "polynomial", mean: [-0.01, 1.8, -13], sd: [0.015, 1.95] },
    tooltip: {
      definition: "Length of the main commissural tract connecting the cerebral hemispheres.",
      measure: "Measure on a midsagittal fetal brain image from the anterior to posterior corpus callosum.",
      significance: "A short or nonvisualized corpus callosum prompts evaluation for dysgenesis or agenesis."
    }
  },
  {
    id: "csp_width",
    group: "midline",
    label: "CSP Width",
    fullName: "Cavum septum pellucidum width",
    unit: "mm",
    reportSection: "Midline structures",
    validGa: [18, 40],
    sourceStatus: "threshold",
    source: "Kertes 2021 pending coefficient extraction; absolute width thresholds implemented",
    model: { type: "polynomial", mean: [-0.015, 0.96, -10.4], sd: [0.0, 1.2] },
    thresholds: { low: 1, high: 10 },
    tooltip: {
      definition: "Width of the fluid-filled cavum septum pellucidum.",
      measure: "Measure inner-to-inner between septal leaflets at the widest point.",
      significance: "Absent, very narrow, or markedly enlarged CSP can signal midline developmental anomalies."
    }
  },
  {
    id: "third_ventricle",
    group: "midline",
    label: "Third Ventricle",
    fullName: "Third ventricle width",
    unit: "mm",
    reportSection: "Midline structures",
    validGa: [18, 40],
    sourceStatus: "threshold",
    source: "Hertzberg 1997 / Birnbaum 2018 threshold scaffold",
    model: { type: "linear", mean: [0.04, 0.7], sd: [0.0, 0.55] },
    thresholds: { high: 3.5 },
    tooltip: {
      definition: "Width of the midline third ventricle.",
      measure: "Measure across the widest part of the third ventricle between the thalami.",
      significance: "Width >3.5 mm may indicate third ventricle dilatation."
    }
  },
  {
    id: "tcd",
    group: "posterior",
    label: "TCD",
    fullName: "Transcerebellar diameter",
    unit: "mm",
    reportSection: "Posterior fossa",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Placeholder curve pending Kyriakopoulou 2017 / Vatansever 2013 extraction",
    model: { type: "polynomial", mean: [-0.01, 1.8, -12], sd: [0.025, 1.3] },
    tooltip: {
      definition: "Widest distance across the cerebellar hemispheres.",
      measure: "Measure on the axial posterior fossa plane across the maximum cerebellar width.",
      significance: "Low percentile suggests cerebellar hypoplasia or posterior fossa abnormality."
    }
  },
  {
    id: "vermian_height",
    group: "posterior",
    label: "Vermian Height",
    fullName: "Cerebellar vermian cranio-caudal height",
    unit: "mm",
    reportSection: "Posterior fossa",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Placeholder curve pending Katorza 2016 / Vatansever 2013 extraction",
    model: { type: "polynomial", mean: [-0.005, 1.05, -9], sd: [0.015, 1.15] },
    tooltip: {
      definition: "Cranio-caudal height of the cerebellar vermis.",
      measure: "Measure on a true midsagittal image from culmen to uvula.",
      significance: "A low percentile supports vermian hypoplasia or Dandy-Walker spectrum evaluation."
    }
  },
  {
    id: "vermian_ap",
    group: "posterior",
    label: "Vermian AP",
    fullName: "Cerebellar vermian antero-posterior diameter",
    unit: "mm",
    reportSection: "Posterior fossa",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Placeholder curve pending Katorza 2016 / Vatansever 2013 extraction",
    model: { type: "polynomial", mean: [-0.0025, 0.525, -3], sd: [0.01, 0.75] },
    tooltip: {
      definition: "Antero-posterior diameter of the cerebellar vermis.",
      measure: "Measure on the midsagittal plane from fastigium to posterior vermian margin.",
      significance: "Complements vermian height when screening for vermian hypoplasia."
    }
  },
  {
    id: "pons_ap",
    group: "brainstem",
    label: "Pons AP",
    fullName: "Pons antero-posterior diameter",
    unit: "mm",
    reportSection: "Brainstem",
    validGa: [18, 40],
    sourceStatus: "demo",
    source: "Placeholder curve pending Dovjak 2021 extraction",
    model: { type: "linear", mean: [0.25, -1], sd: [0.01, 0.5] },
    tooltip: {
      definition: "Anterior-posterior diameter of the pons.",
      measure: "Measure at mid-pons on a midsagittal T2-weighted image, perpendicular to the brainstem axis.",
      significance: "Low percentile prompts evaluation for pontocerebellar hypoplasia or brainstem maldevelopment."
    }
  },
  {
    id: "cisterna_magna",
    group: "extensions",
    label: "Cisterna Magna",
    fullName: "Cisterna magna depth",
    unit: "mm",
    reportSection: "Posterior fossa extensions",
    validGa: [18, 40],
    sourceStatus: "threshold",
    source: "Phase 1 extension threshold from design doc",
    model: { type: "constant", mean: 5.0, sd: 1.6 },
    thresholds: { high: 10 },
    tooltip: {
      definition: "Depth of the retrocerebellar cerebrospinal fluid space.",
      measure: "Measure posterior to the cerebellum on the posterior fossa plane.",
      significance: "Depth >10 mm triggers mega cisterna magna, Blake pouch cyst, and arachnoid cyst differential."
    }
  },
  {
    id: "tva",
    group: "extensions",
    label: "TVA",
    fullName: "Tegmento-vermian angle",
    unit: "deg",
    reportSection: "Posterior fossa extensions",
    validGa: [18, 40],
    sourceStatus: "threshold",
    source: "Phase 1 extension threshold from design doc",
    model: { type: "constant", mean: 12.0, sd: 4.0 },
    thresholds: { high: 23 },
    tooltip: {
      definition: "Angle between the dorsal brainstem tegmentum and the ventral vermis.",
      measure: "Measure on a strict midsagittal posterior fossa image.",
      significance: "A high angle can indicate persistent vermian rotation or Dandy-Walker spectrum."
    }
  },
  {
    id: "tdpf",
    group: "chiari",
    label: "TDPF",
    fullName: "Maximum transverse diameter of the posterior fossa",
    unit: "mm",
    reportSection: "Chiari II / neural tube defect screen",
    validGa: [21, 37],
    sourceStatus: "doc",
    source: "Woitek 2014 coefficients as specified in design doc Section 6.5.2",
    model: { type: "polynomial", mean: [-0.01307, 2.55571, -21.71], sd: [0.06716, 0.547] },
    tooltip: {
      definition: "Widest transverse diameter of the posterior cranial fossa.",
      measure: "Measure in the axial or coronal plane at the widest posterior fossa extent between inner bony margins.",
      significance: "A small posterior fossa paired with low CSA supports Chiari II / open neural tube defect screening."
    }
  },
  {
    id: "csa",
    group: "chiari",
    label: "CSA",
    fullName: "Clivus-supraocciput angle",
    unit: "deg",
    reportSection: "Chiari II / neural tube defect screen",
    validGa: [21, 37],
    sourceStatus: "doc",
    source: "Woitek 2014 coefficients as specified in design doc Section 6.5.2",
    model: { type: "polynomial", mean: [-0.04767, 4.20404, 1.73], sd: [0.01814, 5.821] },
    tooltip: {
      definition: "Angle between the dorsal clivus and inner supraocciput.",
      measure: "Measure on a strict midsagittal image along the clivus and inner supraocciput.",
      significance: "A reduced CSA is a shape marker associated with Chiari II malformation."
    }
  }
];

export const GROUPS = [
  { id: "global", title: "Global Brain / Skull Growth" },
  { id: "ventricular", title: "Ventricular System" },
  { id: "midline", title: "Midline Structures" },
  { id: "posterior", title: "Posterior Fossa" },
  { id: "brainstem", title: "Brainstem" },
  { id: "extensions", title: "Phase 1 Extension Inputs" },
  { id: "chiari", title: "Chiari II / ONTD Screen" }
];

export const DIFFERENTIAL_LIBRARY = {
  mild_vm: {
    title: "Mild-to-moderate ventriculomegaly",
    trigger: "Atrial diameter >=10 mm and <15 mm",
    summary: "Mild ventriculomegaly may be isolated or may reflect associated structural, genetic, or infectious pathology.",
    diagnoses: [
      ["Isolated / idiopathic", "~8% neurodevelopmental delay in isolated mild VM cohorts"],
      ["Associated CNS or extracranial anomaly", "Common enough to justify targeted imaging review"],
      ["Chromosomal abnormality", "~5-15% in published series"],
      ["Aqueductal stenosis", "~5-10% obstructive cause"],
      ["Corpus callosum agenesis", "Often associated with ventricular enlargement"],
      ["Congenital infection", "~2-5%; CMV is a key exclusion"]
    ],
    nextSteps: "Dedicated corpus callosum views, follow-up fetal imaging, and CMV/TORCH and genetic evaluation as clinically appropriate.",
    sources: ["Pagani 2014", "SMFM 2018"]
  },
  severe_vm: {
    title: "Severe ventriculomegaly",
    trigger: "Atrial diameter >=15 mm",
    summary: "Severe ventriculomegaly often indicates significant underlying brain pathology and warrants multidisciplinary evaluation.",
    diagnoses: [
      ["Aqueductal stenosis", "~20%; common obstructive etiology"],
      ["Associated CNS or non-CNS anomaly", "High, prognosis depends on associated findings"],
      ["Chromosomal abnormality", "Risk increases with severity"],
      ["Congenital infection", "~1-5%"],
      ["Isolated / idiopathic", "~10-20% after full workup"]
    ],
    nextSteps: "Detailed neurosonography, fetal MRI review, chromosomal microarray, infection screening, and fetal neurology consultation.",
    sources: ["Giorgione 2022", "Carta 2018"]
  },
  ventricular_asymmetry: {
    title: "Ventricular asymmetry",
    trigger: "Left-right atrial difference >2 mm",
    summary: "Asymmetric atrial diameters can be benign when isolated but should prompt search for subtle CNS anomalies.",
    diagnoses: [
      ["Isolated variant", "Often favorable when no dilation or other anomaly is present"],
      ["Progression to ventriculomegaly", "~37-46% in systematic review estimates"],
      ["Associated CNS anomaly", "~24% in selected ventriculomegaly cohorts"],
      ["Genetic or infectious etiology", "Low but clinically relevant"]
    ],
    nextSteps: "Targeted neurosonography, MRI review, and consideration of genetic counseling and infection screening.",
    sources: ["Barzilay 2017", "Meyer 2018"]
  },
  low_tcd: {
    title: "Low transcerebellar diameter",
    trigger: "TCD below 5th percentile",
    summary: "A low TCD is a biometric marker of cerebellar hypoplasia or broader posterior fossa abnormality.",
    diagnoses: [
      ["Chromosomal abnormality or CNV", "~55% in selected cerebellar hypoplasia cohorts"],
      ["Genetic syndrome", "~15-25%"],
      ["Associated CNS/non-CNS anomaly", "~10-20%"],
      ["Congenital infection", "~5-15%"],
      ["Isolated / idiopathic", "~10-20%"]
    ],
    nextSteps: "Detailed posterior fossa assessment, chromosomal microarray, infection screening, and genetic counseling.",
    sources: ["Zou 2018", "Aldinger 2016"]
  },
  vermis_hypoplasia: {
    title: "Vermian hypoplasia / Dandy-Walker spectrum",
    trigger: "Vermian height or AP diameter below 5th percentile",
    summary: "Small vermian measurements can be isolated or part of a Dandy-Walker spectrum abnormality.",
    diagnoses: [
      ["Isolated vermian hypoplasia", "~20-30%"],
      ["Dandy-Walker malformation", "~55% in selected posterior fossa differential framing"],
      ["Chromosomal abnormality", "~15-20%"],
      ["Blake pouch cyst", "~5-10%"],
      ["Genetic syndrome or infection", "Less common but important"]
    ],
    nextSteps: "Multiplanar posterior fossa review, genetic counseling, chromosomal microarray, and infection screening.",
    sources: ["Poretti 2014", "SMFM 2020"]
  },
  small_skull: {
    title: "Small skull size / microcephaly screen",
    trigger: "Skull BPD below 3rd percentile",
    summary: "Low skull biometry can signal microcephaly, but head circumference and the full clinical context are required.",
    diagnoses: [
      ["Genetic etiology", "~50% in selected fetal microcephaly cohorts"],
      ["Congenital infection", "CMV, Zika, and toxoplasmosis remain key considerations"],
      ["Perinatal brain injury", "~15-20%"],
      ["Maternal or environmental exposure", "~5-10%"],
      ["Isolated / idiopathic", "Context-dependent"]
    ],
    nextSteps: "Calculate head circumference when available, review full brain morphology, and consider genetic and infectious workup.",
    sources: ["Wang 2023", "Hanzlik 2017"]
  },
  large_skull: {
    title: "Large skull size / macrocephaly screen",
    trigger: "Skull BPD above 97th percentile",
    summary: "High skull biometry can be familial or may reflect hydrocephalus, megalencephaly, or overgrowth syndromes.",
    diagnoses: [
      ["Benign familial macrocephaly", "~50-60%"],
      ["Megalencephaly", "Context-dependent"],
      ["Hydrocephalus", "~10-20%"],
      ["Genetic overgrowth syndrome", "~5-10%"],
      ["Hemorrhage, collection, or tumor", "Uncommon but important"]
    ],
    nextSteps: "Review ventricular system and family history; consider genetic counseling if additional findings are present.",
    sources: ["Shinar 2023", "Fetal Medicine Foundation"]
  },
  brain_skull_discordance: {
    title: "Brain-skull discordance",
    trigger: "Small brain BPD/OFD with normal skull BPD/OFD",
    summary: "A small brain within a normal-sized skull may indicate brain volume loss or disruptive injury.",
    diagnoses: [
      ["Vascular insult", "~30-40%"],
      ["Congenital infection", "~55% in disruptive injury framing"],
      ["Genetic syndrome", "~10-20%"],
      ["Maternal exposure", "~5-10%"],
      ["Metabolic or idiopathic cause", "Less common"]
    ],
    nextSteps: "Characterize injury pattern, screen for infection, and consider targeted genetic testing.",
    sources: ["Alarcon 2025"]
  },
  absent_csp: {
    title: "Absent or very narrow CSP",
    trigger: "CSP absent or width <1 mm",
    summary: "Absent CSP is rarely isolated and often points to commissural, forebrain, or severe ventriculomegaly-related abnormalities.",
    diagnoses: [
      ["Holoprosencephaly", "~50-60% association framing"],
      ["Corpus callosum agenesis", "~55%"],
      ["Severe hydrocephalus", "~10-20%"],
      ["Septo-optic dysplasia", "~5-10%"],
      ["Schizencephaly or isolated finding", "Uncommon"]
    ],
    nextSteps: "Dedicated coronal and sagittal midline review, fetal MRI correlation, genetic testing, and infection exclusion.",
    sources: ["Malinger 2005", "SMFM 2020"]
  },
  enlarged_csp: {
    title: "Enlarged CSP",
    trigger: "CSP width >10 mm",
    summary: "A dilated CSP is often isolated but can overlap with cavum vergae or other midline cystic structures.",
    diagnoses: [
      ["Isolated finding", "~85-90% in selected reports"],
      ["Cavum vergae", "~5-10%"],
      ["Cavum velum interpositum cyst", "<5%"],
      ["Associated CNS/non-CNS anomaly", "~1-5%"],
      ["Obstructive hydrocephalus", "<1%"]
    ],
    nextSteps: "Confirm anatomy on fetal MRI and rule out associated commissural or cystic midline abnormalities.",
    sources: ["Ding 2019", "Nunes 2024"]
  },
  short_corpus_callosum: {
    title: "Short corpus callosum",
    trigger: "Corpus callosum below 5th percentile",
    summary: "A short or nonvisualized corpus callosum can indicate partial or complete dysgenesis.",
    diagnoses: [
      ["Isolated / idiopathic", "~65-75% favorable outcome in isolated ACC counseling cohorts"],
      ["Monogenic syndrome", "~30% in recent cohorts"],
      ["Chromosomal abnormality or CNV", "~15-20%"],
      ["Associated CNS malformation", "Variable"],
      ["In utero insult", "Possible secondary dysgenesis"]
    ],
    nextSteps: "Confirm on midsagittal imaging, search for associated anomalies, and consider CMA/exome sequencing.",
    sources: ["Sun 2024", "Santo 2012"]
  },
  small_pons: {
    title: "Small pons",
    trigger: "Pons AP diameter below 5th percentile",
    summary: "A small pons raises concern for pontocerebellar hypoplasia or broader brainstem maldevelopment.",
    diagnoses: [
      ["Pontocerebellar hypoplasia type 2", "~40-50% within rare PCH framing"],
      ["Pontocerebellar hypoplasia type 1", "~10-20%"],
      ["Other PCH subtypes", "~10%"],
      ["CASK-related disorder", "~5-10%"],
      ["Tubulinopathy or glycosylation disorder", "<5%"]
    ],
    nextSteps: "Assess brainstem and cerebellum together and consider targeted brain malformation gene panels.",
    sources: ["van Dijk 2018", "Sanchez-Albisua 2014"]
  },
  third_ventricle_dilatation: {
    title: "Third ventricle dilatation",
    trigger: "Third ventricle width >3.5 mm",
    summary: "Third ventricle dilatation is uncommon when isolated and should prompt a search for obstructive or commissural pathology.",
    diagnoses: [
      ["Aqueductal stenosis", "~55%"],
      ["Corpus callosum dysgenesis", "~10-20%"],
      ["Holoprosencephaly spectrum", "~5-15%"],
      ["Interhemispheric or cavum veli interpositi cyst", "~5-10%"],
      ["Isolated variant", "Context-dependent"]
    ],
    nextSteps: "Review aqueduct, lateral ventricles, corpus callosum, and serial change.",
    sources: ["Hertzberg 1997", "Giorgione 2022"]
  },
  mega_cisterna: {
    title: "Mega cisterna magna / posterior fossa cystic differential",
    trigger: "Cisterna magna depth >10 mm",
    summary: "An enlarged retrocerebellar space can represent mega cisterna magna, Blake pouch cyst, arachnoid cyst, or Dandy-Walker spectrum.",
    diagnoses: [
      ["Mega cisterna magna", "Often isolated when vermis and fourth ventricle are normal"],
      ["Blake pouch cyst", "Consider if vermis is rotated with fourth ventricle communication"],
      ["Arachnoid cyst", "Consider with mass effect or noncommunicating cyst"],
      ["Dandy-Walker spectrum", "Consider with vermian hypoplasia or high TVA"]
    ],
    nextSteps: "Assess vermian size, vermian rotation, fourth ventricle communication, and mass effect.",
    sources: ["Design doc Section 4.7"]
  },
  high_tva: {
    title: "Elevated tegmento-vermian angle",
    trigger: "TVA >23 degrees",
    summary: "A high TVA can indicate persistent vermian rotation and supports Dandy-Walker spectrum assessment.",
    diagnoses: [
      ["Persistent vermian rotation", "Strongly associated with abnormal posterior fossa configuration"],
      ["Blake pouch cyst", "Often shows vermian rotation"],
      ["Dandy-Walker spectrum", "Consider with low vermian biometry or enlarged posterior fossa"]
    ],
    nextSteps: "Correlate with vermian height/AP, cisterna magna depth, and fourth ventricle morphology.",
    sources: ["Design doc Section 4.7"]
  },
  chiari_ii: {
    title: "Chiari II / open neural tube defect screen",
    trigger: "TDPF z-score < -2, CSA z-score < -2, and ONTD posterior >0.5",
    summary: "A small posterior fossa with reduced CSA is the cranial signature of Chiari II malformation and should prompt dedicated spine evaluation.",
    diagnoses: [
      ["Chiari II due to open neural tube defect", "~85-90% when both z-scores are below -2 in the design model"],
      ["Closed neural tube defect", "~5-10%"],
      ["Severe vermian hypoplasia / Dandy-Walker spectrum", "~3-5%"],
      ["Benign small posterior fossa", "<1%"],
      ["Rare infection or syndrome", "<2%"]
    ],
    nextSteps: "Add sagittal T2 of the entire spine and axial T2 through any suspicious level; consider fetal surgery referral and genetic counseling.",
    sources: ["Woitek 2014", "Aertsen 2019", "D'Addario 2001"]
  }
};
