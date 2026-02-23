import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DataService {

  getNavLinks() {
    return [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Research', href: '#research' },
      { label: 'Cases', href: '#cases' },
      { label: 'Insights', href: '#insights' },
    ];
  }

  getStats() {
    return [
      { value: 53, suffix: '+', label: 'Deployments' },
      { value: 14, suffix: '+', label: 'Publications' },
      { value: 97, suffix: '%', label: 'Retention' },
    ];
  }

  getExpertise() {
    return [
      'Large Language Models & Fine-tuning',
      'RLHF & Alignment Research',
      'RAG & Knowledge Systems',
      'Multi-Agent Architectures',
      'ML Infrastructure & MLOps',
      'AI Evaluation & Safety',
      'Multimodal Systems',
      'AI Strategy & Governance',
    ];
  }

  getServices() {
    return [
      {
        num: '01', title: 'AI Strategy',
        desc: 'Cut through the noise. Get a clear, defensible roadmap for AI adoption — from opportunity mapping to governance frameworks, with genuine ROI modeling at its core.',
        features: ['Opportunity Assessment', 'Build vs. Buy Analysis', 'AI Governance & Risk', 'Roadmap & Prioritization'],
      },
      {
        num: '02', title: 'MVP Development',
        desc: 'Research-grade engineering in sprint-speed timelines. LLM-powered tools, multi-agent workflows, and RAG systems built to ship — not just to demo.',
        features: ['LLM Application Development', 'Agent & Tool-Use Systems', 'RAG Pipelines', 'Evaluation & Testing'],
      },
      {
        num: '03', title: 'Enterprise Integration',
        desc: 'Connect intelligence to your existing stack. Production-grade pipelines, fine-tuned models, and integrations that respect your data, compliance, and scale requirements.',
        features: ['Fine-tuning & Adaptation', 'MLOps & Infrastructure', 'Data Pipeline Architecture', 'Security & Compliance'],
      },
      {
        num: '04', title: 'Workshops & Training',
        desc: 'Tailored sessions for technical leads and executive teams. Cover the landscape, evaluate your options, and leave with a clear plan — not a slide deck of buzzwords.',
        features: ['Executive AI Literacy', 'Technical Deep-Dives', 'Prompt Engineering', 'AI Safety & Ethics'],
      },
    ];
  }

  getResearch() {
    return [
      {
        year: '2024', venue: 'NeurIPS',
        title: 'Efficient Context Routing in Long-Horizon Transformers',
        abstract: 'A sparse attention routing mechanism reducing quadratic complexity while maintaining semantic fidelity over 128K+ contexts. Evaluated across LongBench and SCROLLS.',
        pdfUrl: '#',
      },
      {
        year: '2024', venue: 'ICML',
        title: 'Preference Learning Under Distribution Shift: Theoretical Guarantees for RLHF',
        abstract: 'Formal stability bounds for reward-trained models deployed under out-of-distribution prompt conditions.',
        pdfUrl: '#',
      },
      {
        year: '2024', venue: 'ICLR',
        title: 'Evaluation Protocols for Multi-Step Tool-Augmented Agent Systems',
        abstract: 'A benchmark suite and meta-evaluation framework for assessing agentic LLM performance across tool-use, planning, and multi-hop reasoning at scale.',
        pdfUrl: '#',
      },
      {
        year: '2023', venue: 'ACL',
        title: 'Calibrated Confidence via Contrastive Decoding in Instruction-Tuned Models',
        abstract: 'Demonstrating that contrastive decoding systematically improves calibration, reducing hallucination rates by 38% on TruthfulQA.',
        pdfUrl: '#',
      },
      {
        year: '2023', venue: 'EMNLP',
        title: 'Compositional Generalization in Chain-of-Thought Reasoning: A Systematic Study',
        abstract: 'Investigating how CoT prompting affects compositional generalization in reasoning tasks, with implications for prompt design at scale.',
        pdfUrl: '#',
      },
    ];
  }

  getCases() {
    return [
      {
        idx: '01', client: 'FinTech · Series C',
        title: 'Intelligent Document Processing at Scale',
        desc: 'Replaced a manual compliance review process with an LLM-powered document intelligence pipeline. Handled 2M+ documents per month with full audit trails and human-in-the-loop escalation.',
        tags: ['LLM', 'RAG', 'Compliance', 'OCR'],
        metrics: [
          { value: 87, suffix: '%', label: 'Accuracy Gain' },
          { value: 12, suffix: '×', label: 'Faster Processing' },
        ],
      },
      {
        idx: '02', client: 'Healthcare · Enterprise',
        title: 'Clinical Note Summarization & ICD Coding',
        desc: 'Domain-adapted LLM for clinical documentation — HIPAA-compliant, processing 40K+ notes daily across 6 hospital networks with physician review integration.',
        tags: ['Fine-tuning', 'HIPAA', 'FHIR', 'Summarization'],
        metrics: [
          { value: 73, suffix: '%', label: 'Time Saved' },
          { value: 40, suffix: 'K', label: 'Notes / Day' },
        ],
      },
      {
        idx: '03', client: 'Legal Tech · Startup',
        title: 'Contract Analysis & Risk Flagging Agent',
        desc: 'Multi-agent system for automated contract review, clause extraction, and risk classification. Covers 28 jurisdictions with 92% recall on critical obligations.',
        tags: ['Agents', 'Legal NLP', 'Risk', 'Multi-jurisdiction'],
        metrics: [
          { value: 6, suffix: '×', label: 'Speed Uplift' },
          { value: 92, suffix: '%', label: 'Recall Rate' },
        ],
      },
    ];
  }

  getBlogPosts() {
    return [
      {
        num: '01', category: 'LLM Architecture', date: '15 Jan 2025', readTime: '8 min read',
        title: 'Why Context Length Is Not the Only Scaling Axis That Matters',
        excerpt: 'Beyond 128K tokens — depth, routing efficiency, and why most real-world problems don\'t need longer windows, they need smarter ones.',
      },
      {
        num: '02', category: 'AI Agents', date: '03 Jan 2025', readTime: '11 min read',
        title: 'Designing Reliable Multi-Agent Systems That Actually Ship',
        excerpt: 'Production patterns for orchestrating LLM agents — error recovery, human-in-the-loop design, and avoiding the compounding failure trap.',
      },
      {
        num: '03', category: 'AI Strategy', date: '18 Dec 2024', readTime: '6 min read',
        title: 'The Enterprise AI Adoption Trap: Why Most Pilots Fail to Scale',
        excerpt: 'Data quality, organizational misalignment, and evaluation debt are quietly killing AI ROI. A framework to break the pattern before it breaks you.',
      },
      {
        num: '04', category: 'Alignment', date: '02 Dec 2024', readTime: '14 min read',
        title: 'RLHF Is Not Alignment: What the Field Gets Wrong About Human Feedback',
        excerpt: 'A critique of how preference data is collected, annotated, and used — and what a more rigorous approach looks like in practice.',
      },
    ];
  }
}
