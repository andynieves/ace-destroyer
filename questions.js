// ACE Destroyer question bank
// Each quiz = one Core level. Quizzes are played in the order of `order`.
// correct = indexes into options (more than one index = "select all that apply").
// Options are shuffled at play time, so the order here doesn't matter.
// keyCheck:true marks an answer key that was inferred from the course text and should be confirmed.

const CHAPTERS = {
  1: "Introduction to IPM",
  2: "Chapter 2",
  3: "Chapter 3",
  4: "Chapter 4",
  5: "Chapter 5",
  6: "Chapter 6",
  7: "Chapter 7",
  8: "Chapter 8",
  9: "Chapter 9",
  10: "Major Structural Pest Groups",
  11: "Problems Beyond the Realm of the PMP",
  12: "ACE Exam Preparation"
};

const QUIZZES = [
  {
    id: "10.flies", chapter: 10, order: 10.9, title: "Flies",
    questions: [
      {
        q: "Which of the following flies are known to occasionally invade human tissue, causing myiasis?",
        options: ["Lesser house flies (Fannia canicularis)", "Blow flies (family Calliphoridae)", "Stable flies (Stomoxys calcitrans)", "Cluster flies (Pollenia rudis)"],
        correct: [0, 1],
        why: "Fannia flies occasionally invade human tissue, and blow flies (like flesh flies) are rarely capable of infesting human or animal tissue. Myiasis is the invasion of tissue by fly larvae."
      },
      {
        q: "What is the primary role of halteres in flies?",
        options: ["To assist with balance and orientation", "To function as a second pair of wings", "To serve as sensory organs", "To aid in feeding"],
        correct: [0],
        why: "Halteres are knob-like remnants of the second pair of wings on the metathorax. They don't power flight but help flies with balance and orientation."
      }
    ]
  },
  {
    id: "11.1", chapter: 11, order: 11.1, title: "Mystery Bites & Delusional Infestations",
    questions: [
      {
        q: "Which pests mentioned require a medical professional for diagnosis?",
        options: ["Lice and scabies", "Fleas", "Bed bugs", "Chiggers"],
        correct: [0],
        why: "Lice and scabies should be diagnosed by medical personnel. Fleas, chiggers and bed bugs can be confirmed by a PMP with traps, inspection and bite patterns."
      },
      {
        q: "Which of the following issues are beyond the expertise of a Pest Management Professional (PMP)?",
        options: ["Head lice infestations", "Dry skin", "Environmental irritants", "Scabies"],
        correct: [0, 3],
        keyCheck: true,
        why: "Once head lice are diagnosed, the problem belongs to a medical professional, and the same holds for body lice and scabies mites. (Dry skin and irritants are causes of illusional infestations, which are also medical issues.)"
      },
      {
        q: "What actions should a PMP take when dealing with mystery bite complaints?",
        options: ["Conduct a thorough inspection to rule out pests", "Diagnose medical conditions related to the complaints", "Use monitors and documentation to confirm pest presence or absence", "Assure the customer about non-existent phantom pests"],
        correct: [0, 2],
        keyCheck: true,
        why: "The PMP's most important role is to rule out an overlooked pest problem with a thorough inspection. Monitors and careful documentation confirm whether pests are present. Diagnosing medical conditions is for medical professionals."
      },
      {
        q: "What actions should a PMP take when dealing with a client who believes they are experiencing delusional infestations?",
        options: ["Apply pesticides immediately to ease the client's concerns", "Recommend that the client see a physician or dermatologist", "Use sticky cards to monitor for actual pests in the home", "Confirm the client's belief that they have an infestation without evidence"],
        correct: [1, 2],
        why: "Place sticky cards (ideally for at least a week) to check for real pests, and refer the client to a physician, dermatologist or allergist. Don't apply pesticides without justification."
      },
      {
        q: "Which of the following pests are mentioned as potentially causing bites or skin irritations?",
        options: ["Chiggers", "Cockroaches", "Bed bugs", "Mosquitoes"],
        correct: [0, 2, 3],
        why: "Chiggers, bed bugs and mosquitoes are all on the list of likely mystery-bite pests. Cockroaches are not biting pests."
      },
      {
        q: "What actions should a PMP take when dealing with a client who insists they have an infestation despite no evidence of pests?",
        options: ["Apply pesticides to satisfy the client's demands", "Recommend that the client see a physician or dermatologist", "Use a stereoscope to examine sticky cards placed around the home", "Laugh off the situation to ease the client's anxiety"],
        correct: [1, 2],
        why: "Examine sticky-card catches under a stereoscope and document results, and refer the client to a physician or dermatologist. Never laugh or make light of it; the client is still suffering."
      },
      {
        q: "What actions should a PMP take when dealing with a customer who insists on pesticide applications despite no evidence of pests?",
        options: ["Apply insecticides to satisfy the customer's demands", "Advise the customer to visit a physician or dermatologist", "Recommend throwing out furniture and personal belongings", "Explain that insecticides will not help and may worsen symptoms"],
        correct: [1, 3],
        why: "It's usually best not to comply. Explain that insecticides won't help and may make symptoms worse if over-applied, and advise a visit to a physician, dermatologist or allergist."
      },
      {
        q: "What should a PMP do if no arthropod specimens can be found and delusory parasitosis is suspected?",
        options: ["Recommend that the individual see a physician or a dermatologist", "Prescribe and administer treatment themselves", "Establish a relationship with a medical professional who understands the condition", "Refer the individual to a psychiatrist for entomophobia"],
        correct: [0, 2],
        why: "Recommend a physician or dermatologist, and build a relationship with a local medical professional who understands delusory parasitosis so you can make good referrals. Entomophobia is a different condition (an irrational fear of insects)."
      }
    ]
  },
  {
    id: "12.1", chapter: 12, order: 12.1, title: "Introduction to ACE Exam Preparation",
    questions: [
      {
        q: "What are the prerequisites for applying to the ACE and ACE-International certifications?",
        options: ["At least five years of experience and an applicator's license for ACE", "A degree in entomology is required for both ACE and ACE-International", "At least five years of experience, but no applicator's license is needed for ACE-International", "ACE is for non-U.S. residents only"],
        correct: [0, 2],
        why: "ACE (U.S. residents) needs five years of experience plus an applicator's license that allows unsupervised application. ACE-I (non-U.S.) needs five years but no license; pesticide knowledge is tested by a second exam instead."
      },
      {
        q: "What are some recommended strategies for preparing for the ACE exam?",
        options: ["Cramming for a week with caffeine and late-night study sessions", "Forming a study group to discuss confusing topics and questions", "Using the NPMA Field Guide to Structural Pests and webinar series", "Relying solely on a review course without additional self-study"],
        correct: [1, 2],
        why: "Study groups and the NPMA Field Guide plus its webinar series are recommended. The exam is a body-of-knowledge test that can't be crammed, and a review course is no substitute for self-study."
      },
      {
        q: "What is the recommended minimum amount of self-study time to prepare for the ACE exam?",
        options: ["15 minutes a day", "40 hours", "1 week of late-night cram sessions", "20 years"],
        correct: [1],
        why: "The Certification Board recommends a minimum of 40 hours of self-study, however long you've been in the industry. (15 minutes a day is a tip for fitting those hours in.)"
      },
      {
        q: "Which of the following pests are mentioned as examples in the ACE exam preparation text?",
        options: ["Carpenter ants (Camponotus spp.)", "Asian tiger mosquito (Aedes albopictus)", "German cockroach (Blattella germanica)", "Emerald ash borer (Agrilus planipennis)"],
        correct: [0, 2],
        keyCheck: true,
        why: "Carpenter ants and the German cockroach are named examples in the content outline's pest groups. Mosquitoes are listed only as a family (Culicidae), and the emerald ash borer isn't a structural pest."
      },
      {
        q: "What is the primary purpose of the ACE Code of Ethics (COE)?",
        options: ["To manage expectations of performance and ethics for ACE professionals", "To provide a list of all pests covered by the ACE exam", "To serve as a terms and conditions agreement for software use", "To guide ACE professionals in their obligations to society, the public, the profession, employers, clients, and fellow professionals"],
        correct: [0, 3],
        why: "The COE is a guiding principle for managing expectations of performance and ethics, and it addresses obligations to society, the public, the profession, employers and clients, and fellow professionals."
      },
      {
        q: "What is the purpose of including scientific names in the ACE exam?",
        options: ["To ensure universal communication among professionals", "To test the memorization of scientific names", "To differentiate between closely related insects", "To confuse the exam takers"],
        correct: [0, 2],
        why: "Scientific names are universal and tell closely related insects apart, so the exam lists them after the common name for clarity. You don't need to memorize them."
      },
      {
        q: "What is the role of the proctor during the exam process?",
        options: ["To supervise the exam", "To provide pest management knowledge", "To assist with technical issues", "To explain the meaning of questions"],
        correct: [0, 2],
        why: "The proctor is a supervisor, not an instructor. They can help with setup, internet issues and contacting ESA if the exam malfunctions, but never with the content of a question."
      },
      {
        q: "What are the obligations addressed by the Code of Ethics (COE) for ACE applicants?",
        options: ["Society", "Personal financial gain", "The profession", "Fellow professionals"],
        correct: [0, 2, 3],
        why: "The COE addresses obligations to society, the public, the profession, employers and clients, and fellow professionals. Personal financial gain is not one of them."
      }
    ]
  }
];
