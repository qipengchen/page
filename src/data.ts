
import { ProfileData } from './types';

// Use the external Google Scholar image as requested
const avatarImage = "https://scholar.googleusercontent.com/citations?view_op=medium_photo&user=8qSJ1GYAAAAJ&citpid=1";

export const PROFILE: ProfileData = {
  name: "Qipeng Chen",
  title: "Ph.D. Student",
  department: "Educational Research Methods",
  university: "University of Alabama",
  email: "qchen23@crimson.ua.edu",
  avatar: avatarImage,
  socials: {
    github: "https://github.com/qipengchen",
    orcid: "https://orcid.org/0000-0003-3126-2487",
    researchgate: "https://www.researchgate.net/profile/Qipeng-Chen-4",
    googleScholar: "https://scholar.google.com/citations?user=8qSJ1GYAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/qipeng-chen-604528271/"
  },
  scholar: {
    citations: 100,
    hIndex: 6,
    i10Index: 3
  },
  bio: "Hi! I am a Ph.D. researcher at the University of Alabama, specializing in Educational Research Methods. My work centers on leveraging process data to enhance test security and provide deeper assessment insights.",
  interests: [
    "Process Data Applications",
    "Aberrant Response Behaviors",
    "Longitudinal Modeling",
    "Psychometrics"
  ],
  education: [
    {
      degree: "Ph.D. Student",
      major: "Educational Research Methods",
      institution: "University of Alabama",
      location: "Tuscaloosa, AL, USA",
      period: "Aug 2024 – Present",
      advisor: "Advisor: Prof. Kaiwen Man"
    },
    {
      degree: "Master of Education",
      major: "Education",
      institution: "Zhejiang Normal University",
      location: "Jinhua, Zhejiang, China",
      period: "Sep 2020 – Jun 2023",
      advisor: "Advisor: Prof. Peida Zhan"
    },
    {
      degree: "Bachelor of Education",
      major: "Education",
      institution: "Hunan Normal University",
      location: "Changsha, Hunan, China",
      period: "2014 – 2019"
    }
  ],
  experience: [
    {
      role: "Teaching Assistant",
      company: "The University of Alabama",
      type: "Part-time",
      period: "Aug 2025 - Present",
      location: "Tuscaloosa, AL, USA",
      description: "Developed tutorial materials and data examples for BER 345: Educational Statistics, supporting undergraduate students in statistical concepts and applied data analysis."
    }
  ],
  publications: [
    {
      id: "p0",
      year: 2026,
      title: "Multi-source Process Data Boosts Bayesian Item Compromise Detection: Integrating Responses, Response Times, and Fixation Counts",
      citation: "**Chen, Q.**, Man, K., Zhang, S., & Harring, J. R. (2026). Multi-source process data boosts Bayesian item compromise detection: Integrating responses, response times, and fixation counts. *Psychometrika*. Advance online publication.",
      doi: "https://doi.org/10.1017/psy.2026.10168"
    },
    {
      id: "p1",
      year: 2024,
      title: "Longitudinal joint modeling for assessing parallel interactive development",
      citation: "Zhan, P., **Chen, Q.**, Wang, S., & Zhang, X. (2024). Longitudinal joint modeling for assessing parallel interactive development of latent ability and processing speed using responses and response times. *Behavior Research Methods*, *56*, 1656–1677.",
      doi: "https://doi.org/10.3758/s13428-023-02113-5",
      jcr: "Q1"
    },
    {
      id: "p2",
      year: 2023,
      title: "Binary modeling of action sequences in problem-solving tasks",
      citation: "Fu, Y., **Chen, Q.**, & Zhan, P. (2023). Binary modeling of action sequences in problem-solving tasks: One- and two-parameter action sequence model. *Acta Psychologica Sinica*, *55*(8), 1383–1396.",
      doi: "https://doi.org/10.3724/SP.J.1041.2023.01383"
    },
    {
      id: "p3",
      year: 2026,
      title: "Implementing cognitive component constraints in short-form Raven's APM",
      citation: "Zhan, P., **Chen, Q.**, Man, K., & Hao, N. (2026). Implementing cognitive component constraints in the development and validation of short-form Raven's Advanced Progressive Matrices based on item response theory. *Current Psychology*, *45*(4), Article 418. *[Co-first author]*",
      doi: "https://doi.org/10.1007/s12144-026-09075-9",
      jcr: "Q1"
    },
    {
      id: "p4",
      year: 2025,
      title: "Tracking the development of L2 reading subskills using longitudinal CDM",
      citation: "Chen, H., Lin, Z., **Chen, Q.**, & Zhan, P. (2025). Tracking the development of L2 reading subskills using longitudinal cognitive diagnosis models. *Language Assessment Quarterly*, *22*(2), 219–241.",
      doi: "https://doi.org/10.1080/15434303.2025.2497821",
      jcr: "Q2"
    },
    {
      id: "p5",
      year: 2025,
      title: "Key-action coding incorporating misconceptions in process data",
      citation: "Zhan, P., Gao, F., & **Chen, Q.** (2025). Key-action coding incorporating misconceptions and its application in diagnostic classification analysis of process data. *Journal of Psychological Science*, *48*(2), 481–494.",
      doi: "https://doi.org/10.16719/j.cnki.1671-6981.20250220"
    },
    {
      id: "p6",
      year: 2024,
      title: "Improvement and application of back random response detection",
      citation: "Li, Y., **Chen, Q.**, Gao, Y., & Liu, T. (2024). Improvement and application of back random response detection: Based on cumulative sum and change point analysis. *Behavior Research Methods*, *56*, 8640–8657.",
      doi: "https://doi.org/10.3758/s13428-024-02495-0",
      jcr: "Q1"
    },
    {
      id: "p7",
      year: 2024,
      title: "Development and validation of two shortened ASI-3 scales",
      citation: "Luo, Y., **Chen, Q.**, Chen, J., & Zhan, P. (2024). Development and validation of two shortened anxiety sensitive index-3 scales based on item response theory. *Humanities and Social Sciences Communications*, *11*, 1078.",
      doi: "https://doi.org/10.1057/s41599-024-03615-z",
      jcr: "Q1"
    },
    {
      id: "p8",
      year: 2024,
      title: "Joint modeling of action sequences and action time",
      citation: "Fu, Y., Zhan, P., **Chen, Q.**, & Jiao, H. (2024). Joint modeling of action sequences and action time in computer-based interactive tasks. *Behavior Research Methods*, *56*, 4293–4310.",
      doi: "https://doi.org/10.3758/s13428-023-02178-2",
      jcr: "Q1"
    },
    {
      id: "p9",
      year: 2023,
      title: "Multi-strategy eye-tracking psychometric model for Raven's APM",
      citation: "Liu, Y., Zhan, P., Fu, Y., **Chen, Q.**, Man, K., & Luo, Y. (2023). Using a multi-strategy eye-tracking psychometric model to measure intelligence and identify cognitive strategy in Raven's Advanced Progressive Matrices. *Intelligence*, *100*, 101782.",
      doi: "https://doi.org/10.1016/j.intell.2023.101782",
      jcr: "Q1"
    },
    {
      id: "p10",
      year: 2023,
      title: "Don't worry about the anchor-item setting in longitudinal LDA",
      citation: "Yu, X., Zhan, P., & **Chen, Q.** (2023). Don't worry about the anchor-item setting in longitudinal learning diagnostic assessments. *Frontiers in Psychology*, *14*, 1112463.",
      doi: "https://doi.org/10.3389/fpsyg.2023.1112463",
      jcr: "Q1"
    },
    {"id": "p11", "category": "in-press", "title": "Detecting back random responding with change point analysis: An iterative purification perspective", "citation": "Li, Y., **Chen, Q.**, Zhou, Z., & Li, Z. (in press). Detecting back random responding with change point analysis: An iterative purification perspective. *Acta Psychologica Sinica*.", "doi": "https://doi.org/10.3724/SP.J.1041.2026.110"},
    {"id": "p12", "year": 2026, "category": "chapter", "title": "Detection of aberrant responding", "citation": "Man, K., Toton, S., Gorney, K., & **Chen, Q.** (2026). Detection of aberrant responding. In *Reference Module in Social Sciences* [Online reference chapter]. Elsevier.", "doi": "https://doi.org/10.1016/B978-0-443-26629-4.00150-7"},
    {"id":"p13","year":2024,"title":"Longitudinal Item Response Times Models for Assessing Change in Latent Processing Speed","citation":"**Chen, Q.**, & Zhan, P. (2024). Longitudinal item response times models for assessing change in latent processing speed. *Chinese Journal of Applied Psychology*, *30*(1), 86. [In Chinese]","url":"https://www.appliedpsy.cn/CN/abstract/abstract443.shtml"},
    {"id":"p14","year":2023,"title":"Nonparametric Diagnostic Classification for Polytomous Attributes: A Comparison of 18 Distance Discriminant Methods","citation":"Xu, H., **Chen, Q.**, Liu, Y., & Zhan, P. (2023). Nonparametric diagnostic classification for polytomous attributes: A comparison of 18 distance discriminant methods. *Journal of Psychological Science*, *46*(6), 1486–1494. [In Chinese]","doi":"https://doi.org/10.16719/j.cnki.1671-6981.20230627"},
    {"id":"p15","year":2023,"title":"Longitudinal Hamming Distance Discrimination: Developmental Tracking of Latent Attributes","citation":"Liu, Y., **Chen, Q.**, Xu, H., & Zhan, P. (2023). Longitudinal Hamming distance discrimination: Developmental tracking of latent attributes. *Journal of Psychological Science*, *46*(3), 742–751. [In Chinese]","doi":"https://doi.org/10.16719/j.cnki.1671-6981.20230329"},
    {"id":"p16","year":2022,"title":"The Measurement of Problem-Solving Competence Using Process Data","citation":"Liu, Y., Xu, H., **Chen, Q.**, & Zhan, P. (2022). The measurement of problem-solving competence using process data. *Advances in Psychological Science*, *30*(3), 522–535. [In Chinese]","doi":"https://doi.org/10.3724/SP.J.1042.2022.00522"}
  ],
  projects: [],
  workshops: [
    "Man, K., Toton, S., Gorney, K., & **Chen, Q.** (2025, April). *Applying Data Mining Methods to Detect Test Fraud* [Workshop]. NCME 2025 Annual Meeting, Denver, CO, United States.",
    "Man, K., Toton, S., Gorney, K., Li, J., & **Chen, Q.** (2026, April 8). *Applying Data Mining in Multi-Agent Systems for Test Fraud Detection* [Four-hour training session]. NCME 2026 Annual Meeting, Los Angeles, CA, United States."
  ],
  presentations: [
    "**Chen, Q.**, Man, K., & Li, J. (2027, April). *Importance-weighted autoencoder estimation of multidimensional mixture hierarchical models for detecting aberrant responding* [Paper presentation; accepted]. NCME 2027 Annual Meeting, Toronto, ON, Canada.",
    "**Chen, Q.**, Man, K., Zhang, S., & Harring, J. R. (2026, April 9). *Multi-source process data boosts item compromise detection* [Paper presentation]. NCME 2026 Annual Meeting, Los Angeles, CA, United States.",
    "Man, K., **Chen, Q.**, & Li, J. (2026, April 10). *Assessing pre-knowledge cheating via innovative measures* [Paper presentation]. NCME 2026 Annual Meeting, Los Angeles, CA, United States.",
    "Zhan, P., Chu, G., & **Chen, Q.** (2026, July 21). *Teamwork cognitive diagnostic modeling for dyadic agreement-accuracy responses* [Symposium presentation; co-author]. International Meeting of the Psychometric Society, Seoul, Republic of Korea.",
    "Li, J., **Chen, Q.**, & Man, K. (2026, October 7). *PsyMAS: A human-in-the-loop multi-agent system for auditable test security* [Paper presentation]. NCME AIME-Con, Pittsburgh, PA, United States.",
  ],
  awards: [
    "AERA Cognition and Assessment SIG Travel Award (2026) — $600.",
    "Graduate Council Fellowship (2024–2025), The University of Alabama — University-level merit fellowship awarded via departmental nomination, providing full tuition scholarship and competitive stipend for exceptional research potential."
  ],
  skills: [
    { category: "Python", items: ["pymc", "numpy", "numpyro", "seaborn"] },
    { category: "R", items: ["mirt", "gdina", "ggplot2"] },
    { category: "Database", items: ["SQL"] }
  ]
};
