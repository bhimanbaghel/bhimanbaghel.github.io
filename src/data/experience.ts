export interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  duration: string;
  location: string;
  logo: string;
  description: string[];
}

// Experience data
export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    company: "Amazon",
    position: "Applied Scientist II Intern",
    duration: "May 2026 – August 2026",
    location: "Seattle, WA, USA",
    logo: "/amazon.png",
    description: [
      "Designed and built Arbiter end to end. The plug-in meta-agent decides when to resolve clarification requests and handoff errors internally in a multi-agent system or escalate them to a human.",
      "Post-trained a 4B policy on multiple GPUs using GRPO in verl after prototyping with TRL. Used online and offline RL and a primal-dual setup to reduce human queries by up to 9.1% while maintaining task success.",
      "Built a trajectory collection pipeline that recorded multi-agent action sequences for Arbiter’s policy training.",
    ],
  },
  {
    id: 2,
    company: "Amazon",
    position: "Applied Scientist II Intern",
    duration: "October 2025 – January 2026",
    location: "Seattle, WA, USA",
    logo: "/amazon.png",
    description: [
      "Developed GEAR, a training-free framework that extracts compositional rules from agent failures through single-pass meta-reasoning and distills them into inference prompts across 78 API domains.",
      "Outperformed a state-of-the-art automatic prompt optimization method on Qwen3-4B with a 38.8% relative gain in tool-use step accuracy at 4.1× lower total cost.",
    ],
  },
  {
    id: 3,
    company: "University of Pittsburgh",
    position: "Graduate Research Assistant",
    duration: "August 2024 – September 2025",
    location: "Pittsburgh, PA, USA",
    logo: "/pitt.png",
    description: [
      "Engineered a plug-and-play iterative editing pipeline that improved edit success by 38 percentage points over prior state of the art on LLaMA-3/2 and GPT-J without full-model fine-tuning.",
      "Designed and implemented STRIVE to generate and evaluate event sets for psycholinguistic studies. Test-time reasoning and evaluator feedback increased GPT-5.1’s rate of high-quality event sets 4.5×.",
      "Built STRIVE’s LLM judge and validated it via human agreement and the alternative annotator test.",
      "Audited GPT-3.5 and BART summaries over 19,579 student reflections, using Jensen–Shannon divergence to reveal a 10% male-topic skew and under-represented female topics.",
    ],
  },
  {
    id: 4,
    company: "Samsung Research",
    position: "Lead NLP Engineer",
    duration: "June 2019 – August 2023",
    location: "Bangalore, India",
    logo: "/samsung.png",
    description: [
      "Spearheaded CoSMIC, a BERT-based multi-intent NLU engine shipped to 100M+ SmartThings devices; achieved 96% intent accuracy and reduced live NLU errors by 67%.",
      "Re-engineered Korean tokenization, improving intent-slot F1 by 25%. Led cross-site localization and architected production models for intent, slot, and out-of-domain detection.",
    ],
  },
  {
    id: 5,
    company: "IBM",
    position: "Machine Learning Intern",
    duration: "May 2018 – July 2018",
    location: "Bangalore, India",
    logo: "/ibm.png",
    description: [
      "• Prototyped an LSTM-based anomaly-prediction engine that monitors 33 infrastructure health metrics and launches auto-remediation scripts, forecasting critical failures with 97% precision",
    ],
  },
];
