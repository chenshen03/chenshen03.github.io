import avatarImg from '../assets/avatar.webp';
import paper2025ICMLEffort from '../assets/paper/2025-ICML-Effort.webp';
import paper2025CVPRVLFFD from '../assets/paper/2025-CVPR-VLFFD.webp';
import paper2025IJCVHDP from '../assets/paper/2025-IJCV-HDP.webp';
import paper2025IJCVMPSL from '../assets/paper/2025-IJCV-MPSL.webp';
import paper2024NeurIPSDF40 from '../assets/paper/2024-NeurIPS-DF40.webp';
import paper2024DiffusionFake from '../assets/paper/2024-NeurIPS-DiffusionFake.webp';
import paper2024ECCVFFDN from '../assets/paper/2024-ECCV-FFDN.webp';
import paper2022CVPRRECCE from '../assets/paper/2022-CVPR-RECCE.webp';
import paper2021AAAILRL from '../assets/paper/2021-AAAI-LRL.webp';
import paper2020IJCVHMOH from '../assets/paper/2020-IJCV-HMOH.webp';
import paper2020TIPSOH from '../assets/paper/2020-TIP-SOH.webp';
import paper2026ICMLGenShield from '../assets/paper/2026-ICML-GenShield.webp';
import paper2026ACMMMForgeryVCR from '../assets/paper/2026-ACMMM-ForgeryVCR.webp';

import paper2027ICLRCCTTD from '../assets/paper/2027-ICLR-CCTTD.webp';
import paper2027ICLRForensicCPN from '../assets/paper/2027-ICLR-ForensicCPN.webp';
import paper2027AAAISAME from '../assets/paper/2027-AAAI-SAME.webp';

const iclr2027Titles = {
  confidenceCalibration: {
    en: "Know What You Don't Know: Confidence-Calibrated MLLMs for Tampering Text Detection",
    zh: "Know What You Don't Know：用于篡改文本检测的置信度校准多模态大模型"
  },
  forensicCPN: {
    en: "ForensicCPN: Towards Self-Evolving Forensic Skill for Image Forgery Detection and Localization",
    zh: "ForensicCPN：面向图像伪造检测与定位的自演化取证技能"
  }
};

const same2027Title = {
  en: "SAME: Semantically Aligned Mask Annotation for Generative Editing",
  zh: "SAME：面向生成式编辑的语义对齐掩码标注"
};

export const profileData = {
  name: {
    en: "Shen Chen",
    zh: "陈燊"
  },
  title: {
    en: "Senior Algorithm Researcher",
    zh: "高级算法研究员"
  },
  university: {
    en: "Tencent Youtu Lab",
    zh: "腾讯优图实验室"
  },
  avatar: avatarImg,
  about: {
    en: [
      [{ text: "Security Forensics Algorithm Owner at Tencent Youtu Lab, working on multimedia forensics, AIGC detection, multimodal large language models, AI agents, and self-evolving." }],
      [
        { text: "I lead a 10+ member team (full-time researchers and interns) and own the end-to-end technical stack — data, modeling, and deployment — for security forensics algorithms. My work powers Tencent Cloud's commercial products including " },
        { text: "Text Image Authentication", url: "https://cloud.tencent.com/product/tiauth" },
        { text: " and " },
        { text: "FaceID", url: "https://cloud.tencent.com/product/faceid?Is=sdk-topnav" },
        { text: ", and I open-sourced " },
        { text: "TFace", url: "https://github.com/Tencent/TFace" },
        { text: " (1,523 stars)." }
      ],
      [{ text: "I have published 20+ papers at top venues including CVPR, ICCV, ECCV, AAAI, ICML, and IJCV, with 3,600 citations on Google Scholar. In the image forensics community, I have earned 2 first-place finishes and 4 runner-up awards in international competitions, including the Deepfake Detection and Deepfake Attribution challenges." }]
    ],
    zh: [
      [{ text: "腾讯优图实验室安全鉴伪算法负责人，主要研究方向为多媒体取证、AIGC 检测、多模态大模型、智能体及自进化。" }],
      [
        { text: "带领 10+ 人团队（含正式员工与实习生），推动安全鉴伪算法的前沿研究与业务落地，主导构建数据、模型、部署全链路技术能力建设。相关技术落地支撑腾讯云" },
        { text: "文本图像鉴伪", url: "https://cloud.tencent.com/product/tiauth" },
        { text: "、" },
        { text: "人脸核身", url: "https://cloud.tencent.com/product/faceid?Is=sdk-topnav" },
        { text: "等商业化产品，开源" },
        { text: "TFace", url: "https://github.com/Tencent/TFace" },
        { text: "项目（1,523 stars）。" }
      ],
      [{ text: "在 CVPR、ICCV、ECCV、AAAI、ICML、IJCV 等顶级会议和期刊发表论文 20 余篇，Google Scholar 引用量为 3600 次。在图像取证领域累计获得 2 次国际竞赛冠军、4 次竞赛亚军，包括 Deepfake 检测、Deepfake 溯源等赛事冠军。" }]
    ]
  },
  interests: {
    en: ["Multimedia Forensics", "AIGC Detection", "MLLM", "Agent", "Self-Evolving"],
    zh: ["多媒体取证", "AIGC 检测", "多模态大模型", "智能体", "自进化"]
  },
  education: [
    {
      school: {
        en: "Tencent Youtu Lab",
        zh: "腾讯优图实验室"
      },
      degree: {
        en: "Senior Algorithm Researcher",
        zh: "高级算法研究员"
      },
      year: {
        en: "2021 - Present",
        zh: "2021 - 至今"
      }
    },
    {
      school: {
        en: "Xiamen University",
        zh: "厦门大学"
      },
      degree: {
        en: "M.S. in Computer Science",
        zh: "计算机科学硕士"
      },
      year: "2018 - 2021",
      lab: { name: "MAC Lab", url: "https://mac.xmu.edu.cn/" },
      supervisor: { name: "Rongrong Ji", url: "https://mac.xmu.edu.cn/rrji/" }
    },
    {
      school: {
        en: "Fuzhou University",
        zh: "福州大学"
      },
      degree: {
        en: "B.S. in Computer Science",
        zh: "计算机科学学士"
      },
      year: "2014 - 2018"
    }
  ],
  social: {
    email: "chenshen003@gmail.com",
    github: "https://github.com/chenshen03/",
    scholar: "https://scholar.google.com/citations?user=xMpvoLMAAAAJ&hl=en"
  }
};

export const activities = [
  {
    id: 15,
    date: "2026.12",
    title: {
      en: "2 papers accepted at ICLR 2027",
      zh: "2 篇论文被 ICLR 2027 接收"
    },
    papers: [iclr2027Titles.confidenceCalibration, iclr2027Titles.forensicCPN]
  },
  {
    id: 18,
    date: "2026.12",
    title: {
      en: "1 paper accepted at AAAI 2027",
      zh: "1 篇论文被 AAAI 2027 接收"
    },
    papers: [same2027Title]
  },
  {
    id: 14,
    date: "2026.07",
    title: {
      en: "1 paper accepted by ACM MM 2026 (Outstanding Paper Award 🏆)",
      zh: "1 篇论文被 ACM MM 2026 接收（杰出论文奖 🏆）"
    },
    papers: [
      {
        en: "ForgeryVCR: Visual-Centric Reasoning via Efficient Forensic Tools in MLLMs for Image Forgery Detection and Localization",
        zh: "ForgeryVCR：通过 MLLM 中高效取证工具进行视觉中心推理的图像伪造检测与定位"
      }
    ]
  },
  {
    id: 5,
    date: "2026.04",
    title: {
      en: "1 paper accepted by ICML 2026",
      zh: "1 篇论文被 ICML 2026 接收"
    },
    papers: [
      {
        en: "GenShield: Unified Detection and Artifact Correction for AI-Generated Images",
        zh: "GenShield：面向 AI 生成图像的统一检测与伪影修正"
      }
    ]
  },
  {
    id: 4,
    date: "2025.11",
    title: {
      en: "2 papers accepted by AAAI 2026",
      zh: "2 篇论文被 AAAI 2026 接收"
    },
    papers: [
      {
        en: "TripleFDS: Triple Feature Disentanglement and Synthesis for Scene Text Editing",
        zh: "TripleFDS：三特征解耦和合成用于场景文本编辑"
      },
      {
        en: "Zooming In on Fakes: A Novel Dataset for Localized AI-Generated Image Detection with Forgery Amplification Approach",
        zh: "聚焦于伪造：一个用于局部AI生成图像检测的新数据集，采用伪造放大方法"
      }
    ]
  },
  {
    id: 1,
    date: "2025.07",
    title: {
      en: "1 paper accepted by ACM MM 2025",
      zh: "1 篇论文被 ACM MM 2025 接收"
    },
    papers: [
      {
        en: "DITL2: Dual-Stage Invariance Transfer Learning for Generalizable Document Image Tampering Localization",
        zh: "DITL2：双阶段不变性迁移学习用于通用文档图像篡改定位"
      }
    ]
  },
  {
    id: 2,
    date: "2025",
    title: {
      en: "1 paper accepted by TCSVT 2025",
      zh: "1 篇论文被 TCSVT 2025 接收"
    },
    papers: [
      {
        en: "Generalized Document Tampering Localization via Color and Semantic Disentanglement",
        zh: "通过颜色和语义解耦的通用文档篡改定位"
      }
    ]
  },
  {
    id: 3,
    date: "2025",
    title: {
      en: "1 paper accepted by TIP 2025",
      zh: "1 篇论文被 TIP 2025 接收"
    },
    papers: [
      {
        en: "Faces Blind Your Eyes: Unveiling the Content-Irrelevant Synthetic Artifacts for Deepfake Detection",
        zh: "人脸蒙蔽双眼：揭示深度伪造检测中与内容无关的合成伪影"
      }
    ]
  },
  {
    id: 16,
    date: "2025.05",
    title: {
      en: "1 paper accepted by ICML 2025",
      zh: "1 篇论文被 ICML 2025 接收"
    },
    papers: [
      {
        en: "Effort: Efficient Orthogonal Modeling for Generalizable AI-Generated Image Detection",
        zh: "Effort：高效正交建模用于通用AI生成图像检测"
      }
    ]
  },
  {
    id: 17,
    date: "2025.02",
    title: {
      en: "2 papers accepted by CVPR 2025",
      zh: "2 篇论文被 CVPR 2025 接收"
    },
    papers: [
      {
        en: "Generalizing Deepfake Video Detection with Plug-and-Play: Video-Level Blending and Spatiotemporal Adapter Tuning",
        zh: "通过即插即用泛化深度伪造视频检测：视频级混合和时空适配器调优"
      },
      {
        en: "Towards General Visual-Linguistic Face Forgery Detection",
        zh: "面向通用视觉-语言人脸伪造检测"
      }
    ]
  },
  {
    id: 6,
    date: "2025",
    title: {
      en: "2 papers accepted by IJCV 2025",
      zh: "2 篇论文被 IJCV 2025 接收"
    },
    papers: [
      {
        en: "Continual Face Forgery Detection via Historical Distribution Preserving",
        zh: "通过保留历史分布进行持续人脸伪造检测"
      },
      {
        en: "Rethinking open-world deepfake attribution with multi-perspective sensory learning",
        zh: "利用多视角感知学习重新思考开放世界深度伪造归因"
      }
    ]
  },
  {
    id: 7,
    date: "2024.09",
    title: {
      en: "2 papers accepted by NeurIPS 2024",
      zh: "2 篇论文被 NeurIPS 2024 接收"
    },
    papers: [
      {
        en: "DF40: Toward Next-Generation Deepfake Detection",
        zh: "DF40：迈向下一代深度伪造检测"
      },
      {
        en: "DiffusionFake: Enhancing Generalization in Deepfake Detection via Guided Stable Diffusion",
        zh: "DiffusionFake：通过引导稳定扩散增强深度伪造检测的泛化能力"
      }
    ]
  },
  {
    id: 8,
    date: "2024.07",
    title: {
      en: "1 paper accepted by ECCV 2024",
      zh: "1 篇论文被 ECCV 2024 接收"
    },
    papers: [
      {
        en: "Enhancing Tampered Text Detection Through Frequency Feature Fusion and Decomposition",
        zh: "通过频率特征融合和分解增强篡改文本检测"
      }
    ]
  },
  {
    id: 10,
    date: "2023.07",
    title: {
      en: "1 paper accepted by ICCV 2023",
      zh: "1 篇论文被 ICCV 2023 接收"
    },
    papers: [
      {
        en: "Contrastive pseudo learning for open-world deepfake attribution",
        zh: "用于开放世界深度伪造归因的对比伪学习"
      }
    ]
  },
  {
    id: 9,
    date: "2022.03",
    title: {
      en: "1 paper accepted by CVPR 2022",
      zh: "1 篇论文被 CVPR 2022 接收"
    },
    papers: [
      {
        en: "End-to-End Reconstruction-Classification Learning for Face Forgery Detection",
        zh: "用于人脸伪造检测的端到端重建-分类学习"
      }
    ]
  },
  {
    id: 11,
    date: "2020.12",
    title: {
      en: "1 paper accepted by AAAI 2021",
      zh: "1 篇论文被 AAAI 2021 接收"
    },
    papers: [
      {
        en: "Local Relation Learning for Deepfake Detection",
        zh: "用于人脸伪造检测的局部关系学习"
      }
    ]
  },
  {
    id: 12,
    date: "2020.12",
    title: {
      en: "1 paper accepted by IJCV 2020",
      zh: "1 篇论文被 IJCV 2020 接收"
    },
    papers: [
      {
        en: "Hadamard Matrix Guided Online Hashing",
        zh: "基于Hadamard矩阵的在线哈希"
      }
    ]
  },
  {
    id: 13,
    date: "2020",
    title: {
      en: "1 paper accepted by TIP 2020",
      zh: "1 篇论文被 TIP 2020 接收"
    },
    papers: [
      {
        en: "Similarity-preserving linkage hashing for online image retrieval",
        zh: "用于在线图像检索的相似性保持链接哈希"
      }
    ]
  }
];

export const publications = [
  {
    id: "p2027_1",
    title: iclr2027Titles.confidenceCalibration,
    authors: "Haoyi Deng, Zhongxi Chen, Shen Chen, Youchang Xiao, Bo Wang, Taiping Yao, Bin Li, Shouhong Ding",
    conference: "ICLR 2027",
    year: 2027,
    role: { en: "Project Leader", zh: "项目负责人" },
    abstract: {
      en: "Multimodal large language models (MLLMs) can detect, localize, and explain text-image tampering, but lack explicit confidence outputs, which weakens the reliability of detection systems in practical scenarios. While calibration methods allow models to output confidence matching prediction accuracy, they optimize confidence separately and only consider correctness in calibration. Under such paradigm, models cannot learn forensically beneficial knowledge from calibration, nor can they perceive the certainty of their own analytical process. To address this, we propose a three-stage confidence-calibrated training framework that connects self-assessment with forensic learning. First, forensic continual pretraining on large-scale text-image data develops task-specific perceptual knowledge. Second, supervised fine-tuning introduces structured reasoning, answer, and confidence outputs together with a Confidence Grounding Attention Module (CGAM). CGAM uses the confidence representation to aggregate selected reasoning and answer representations, with auxiliary authenticity supervision tying this pathway to forensic prediction. Third, Group Relative Policy Optimization jointly optimizes forensic rewards and a Forensic-Quality-Aware Calibration (FQAC) reward. The calibration target combines current-rollout correctness and cross-rollout accuracy with token-level reasoning certainty, using the latter as an auxiliary process signal rather than a substitute for empirical correctness. Experiments on four test sets show that our framework outperforms TextShield-R1 and achieves an average Expected Calibration Error of 21.4%, lower than the evaluated calibration baselines.",
      zh: "多模态大语言模型（MLLM）能够检测、定位并解释文本图像中的篡改，但通常缺乏显式置信度输出，削弱了检测系统在实际场景中的可靠性。现有校准方法虽然能使置信度与预测准确性匹配，却单独优化置信度且只考虑预测是否正确，难以借校准学习有助于取证的知识，也无法评估模型自身分析过程的确定性。为此，我们提出将自我评估与取证学习相结合的三阶段置信度校准训练框架。首先，在大规模文本图像数据上进行取证持续预训练，以学习任务相关的感知知识。其次，有监督微调引入结构化推理、答案及置信度输出，并加入置信度锚定注意力模块（CGAM）。该模块以置信度表征为查询，聚合所选推理与答案表征，再通过辅助真伪监督将该通路与取证判别绑定。最后，使用分组相对策略优化（GRPO）联合优化取证奖励与取证质量感知校准（FQAC）奖励。校准目标结合当前采样的正确性、跨采样准确率及词元级推理确定性；后者仅作为过程辅助信号，不替代实测正确性。四个测试集上的实验表明，本框架优于 TextShield-R1，平均期望校准误差（ECE）为 21.4%，低于所评估的校准基线。"
    },
    links: {},
    image: paper2027ICLRCCTTD,
    showFullFigure: true,
    tags: ["Document Tamper Detection", "Confidence Calibration", "MLLM"]
  },
  {
    id: "p2027_2",
    title: iclr2027Titles.forensicCPN,
    authors: "Haoyu Wang, Youmin Xu, Shen Chen, Taiping Yao, Shouhong Ding, Yanghua Xiao",
    conference: "ICLR 2027",
    year: 2027,
    role: { en: "Corresponding Author", zh: "通讯作者" },
    abstract: {
      en: "Multimodal large language models (MLLMs) with external forensic tools can combine semantic reasoning with specialized evidence for image forgery detection and localization. Existing methods, however, largely encode tool-use experience in model parameters or predefined workflows, rather than learning it as a directly revisable forensic skill. This limits the ability to directly update forensic experience when new attacks and tools emerge. We propose ForensicCPN, which treats the executable forensic skill as the learning target while keeping the MLLM and expert tools frozen. Inspired by Colored Petri Nets (CPNs), ForensicCPN represents forensic experience as an executable skill graph. The agent first proposes a hypothesis about the manipulation and acquires evidence to verify it. As evidence accumulates, the hypothesis is confirmed, revised, or resolved into a verdict, with the evolving context carried through the CPN. A forensic harness executes the skill by maintaining its evolving evidence state and enforcing graph-defined actions. The skill is self-evolving through both skill learning and test-time skill evolving: multiple agents distill labeled execution trajectories into validated revisions, while unresolved cases trigger label-free exploration whose reusable discoveries are consolidated back into the skill. Across seven conventional manipulation benchmarks, ForensicCPN achieves the strongest aggregate detection performance while maintaining competitive region-localization performance among the compared methods. On AI inpainting and global synthesis, test-time skill evolving further improves adaptation without parameter updates.",
      zh: "结合外部取证工具的多模态大语言模型（MLLM）能够融合语义推理和专业证据，检测并定位图像伪造。然而，现有方法多将工具使用经验固化在模型参数或预定义流程中，而非学习可直接修订的取证技能，因而难以在新攻击和新工具出现时直接更新取证经验。我们提出 ForensicCPN，将可执行取证技能作为学习目标，同时冻结 MLLM 和专家工具。受着色 Petri 网（CPN）启发，ForensicCPN 将取证经验表示为可执行技能图。智能体首先提出篡改假设并收集验证证据；随着证据积累，系统通过 CPN 传递不断更新的上下文，确认或修正假设并形成判决。取证执行框架负责维护证据状态，并约束系统按图定义执行动作。该技能通过技能学习和测试时技能演化实现自演化：多个智能体从带标注的执行轨迹中提炼并验证修订；未决样本触发无标注探索，所得可复用发现再写回技能图。在七个传统篡改评测基准上，ForensicCPN 在对比方法中取得最佳综合检测性能，区域定位表现也具有竞争力。面对 AI 局部重绘和整图合成，测试时技能演化无需更新模型参数即可进一步提升适应能力。"
    },
    links: {},
    image: paper2027ICLRForensicCPN,
    showFullFigure: true,
    tags: ["Image Forgery Detection", "Skill Learning", "MLLM"]
  },
  {
    id: "p2027_3",
    title: same2027Title,
    authors: "Yangxin Yu, Bin Li, Yiting Wang, Haowei Wang, Shen Chen, Haodong Li, Peiyu Zhuang, Bo Wang, Youchang Xiao, Taiping Yao, Shouhong Ding",
    conference: "AAAI 2027",
    year: 2027,
    role: { en: "Corresponding Author", zh: "通讯作者" },
    abstract: {
      en: "Image manipulation localization (IML) remains challenging for local edits made by generative AI, due in part to existing fine-grained mask annotations are often inaccurate. Fine-grained mask annotations based on pixel differences may include regions containing only imperceptible pixel-level variations from diffusion resynthesis, whereas those based on semantic-level cues may not capture the full extent of perceptible changes in attributes, textures, or object parts. To address these limitations, we propose Semantically Aligned Mask Annotation for Generative Editing (SAME). SAME treats refined pixel-level differences as a noisy prior that provides spatial guidance for subsequent change assessment. Attention-based fusion then combines this prior with semantic-level change cues derived from multi-depth features to generate fine-grained mask annotations aligned with perceptible content changes. Trained on a dataset with instance-mask annotations, SAME generalizes without retraining across test sets from diverse domains. It outperforms all compared methods, achieving average mIoU and changed-region F1 scores of 92.67% and 93.15%. Furthermore, existing IML models fine-tuned with SAME annotations achieve the highest average cross-domain performance among the evaluated supervision schemes, suggesting that more precise annotations provide better supervision for IML training.",
      zh: "图像篡改定位（IML）在应对生成式人工智能的局部编辑时仍然具有挑战性，部分原因在于现有细粒度掩码标注往往不够准确。基于像素差异的细粒度掩码标注可能包含仅由扩散重合成带来、难以察觉的像素级变化区域；而基于语义线索的标注则可能无法覆盖属性、纹理或物体部件中可感知变化的完整范围。为解决这些局限，我们提出面向生成式编辑的语义对齐掩码标注方法（SAME）。SAME 将精炼后的像素级差异视为带噪先验，为后续变化评估提供空间引导。随后，基于注意力的融合将该先验与由多深度特征得到的语义级变化线索相结合，生成与可感知内容变化对齐的细粒度掩码标注。SAME 在带有实例掩码标注的数据集上训练后，无需重新训练即可泛化到不同领域的测试集。该方法优于所有对比方法，平均 mIoU 与变化区域 F1 分别达到 92.67% 和 93.15%。此外，使用 SAME 标注微调的现有 IML 模型，在所评估的监督方案中取得了最高的平均跨域性能，表明更精确的标注能为 IML 训练提供更好的监督。"
    },
    links: {},
    image: paper2027AAAISAME,
    showFullFigure: true,
    tags: ["Image Manipulation Localization", "Generative Editing"]
  },
  {
    id: "p2026_2",
    title: {
      en: "ForgeryVCR: Visual-Centric Reasoning via Efficient Forensic Tools in MLLMs for Image Forgery Detection and Localization",
      zh: "ForgeryVCR：通过 MLLM 中高效取证工具进行视觉中心推理的图像伪造检测与定位"
    },
    authors: "Y Wang, S Chen, H Wang, R Peng, T Yao, S Tan, C Chen, B Li, S Ding",
    conference: {
      en: "ACM MM 2026 (Outstanding Paper Award 🏆)",
      zh: "ACM MM 2026 (杰出论文奖 🏆)"
    },
    year: 2026,
    role: { en: "Co-first Author · Project Leader", zh: "共一 · 项目负责人" },
    abstract: {
      en: "Existing Multimodal Large Language Models (MLLMs) for image forgery detection and localization predominantly operate under a text-centric Chain-of-Thought (CoT) paradigm. However, forcing these models to textually characterize imperceptible low-level tampering traces inevitably leads to hallucinations, as linguistic modalities are insufficient to capture such fine-grained pixel-level inconsistencies. To overcome this, we propose ForgeryVCR, a framework that incorporates a forensic toolbox to materialize imperceptible traces into explicit visual intermediates via Visual-Centric Reasoning. To enable efficient tool utilization, we introduce a Strategic Tool Learning post-training paradigm, encompassing gain-driven trajectory construction for Supervised Fine-Tuning (SFT) and subsequent Reinforcement Learning (RL) optimization guided by a tool utility reward. This paradigm empowers the MLLM to act as a proactive decision-maker, learning to spontaneously invoke multi-view reasoning paths including local zoom-in for fine-grained inspection and the analysis of invisible inconsistencies in compression history, noise residuals, and frequency domains. Extensive experiments reveal that ForgeryVCR achieves state-of-the-art (SOTA) performance in both detection and localization tasks, demonstrating superior generalization and robustness with minimal tool redundancy.",
      zh: "现有的面向图像伪造检测与定位的多模态大语言模型（MLLM）大多采用以文本为中心的思维链（CoT）范式。然而，强制这类模型用文字描述难以察觉的底层篡改痕迹，不可避免会产生幻觉问题 —— 文本模态不足以捕捉像素级的细粒度不一致特征。为解决该问题，本文提出 ForgeryVCR 框架。该框架搭载取证工具箱，通过**以视觉为中心的推理**，将隐蔽的篡改痕迹转化为直观的视觉中间表征。\n为实现工具的高效调用，我们提出一种**策略化工具学习**后训练范式：包含基于收益驱动轨迹构建的有监督微调（SFT）阶段，以及后续由工具效用奖励引导的强化学习（RL）优化阶段。该范式让多模态大模型转变为主动决策者，自主调用多视角推理路径，例如局部放大开展细粒度检查，以及对压缩历史、噪声残差、频域当中的隐性不一致特征进行分析。大量实验结果表明，ForgeryVCR 在伪造检测与定位两项任务上均取得当前最优（SOTA）性能，在工具调用冗余度极低的前提下，展现出优异的泛化能力与鲁棒性。"
    },
    links: {
      project: "https://youqiwong.github.io/projects/ForgeryVCR/",
      pdf: "https://huggingface.co/papers/2602.14098",
      code: "https://github.com/youqiwong/ForgeryVCR",
      demo: "https://huggingface.co/spaces/youqiwong/ForgeryVCR-Demo"
    },
    image: paper2026ACMMMForgeryVCR,
    tags: ["Image Forgery Detection", "MLLM"]
  },
  {
    id: "p2026_1",
    title: {
      en: "GenShield: Unified Detection and Artifact Correction for AI-Generated Images",
      zh: "GenShield：面向 AI 生成图像的统一检测与伪影修正"
    },
    authors: "Z Xu, X Zhang, Y Xu, Q Huang, S Chen, T Yao, S Ding, J Zhang",
    conference: "ICML 2026",
    year: 2026,
    role: { en: "Project Leader", zh: "项目负责人" },
    abstract: {
      en: "Diffusion-based image synthesis has made AI-generated images (AIGI) increasingly photorealistic, raising urgent concerns about authenticity in applications such as misinformation detection, digital forensics, and content moderation. Despite the substantial advances in AIGI detection, how to correct detected AI-generated images with visible artifacts and restore realistic appearance remains largely underexplored. Moreover, few existing work has established the connection between AIGI detection and artifact correction. To fill this gap, we propose GenShield, a unified autoregressive framework that jointly performs explainable AIGI detection and controllable artifact correction in a closed loop from diagnosis to restoration, revealing a mutually reinforcing relationship between these two tasks. We further introduce a Visual Chain-of-Thought based curriculum learning strategy that enables self-explained, multi-step ``diagnose-then-repair'' correction with an explicit stopping criterion. A high-quality dataset with large-scale ``artifact-restored'' pairs is also constructed alongside a unified evaluation pipeline. Extensive experiments on our correction benchmark and mainstream AIGI detection benchmarks demonstrate state-of-the-art performance and strong generalization of our method.",
      zh: "基于扩散模型的图像合成技术，让人工智能生成图像（AIGI）的真实感不断提升，也给虚假信息甄别、数字取证、内容审核等应用场景带来了严峻的真实性挑战。目前 AI 生成图像检测技术已取得长足进展，但针对带有明显伪影的 AI 生成图像进行修复、还原真实视觉效果的相关研究仍较为匮乏。此外，现有工作也极少将 AI 生成图像检测与伪影修复两项任务建立关联。针对这一研究空白，本文提出GenShield—— 一套统一的自回归框架。该框架以 “诊断 - 修复” 闭环形式，同步实现可解释的 AI 生成图像检测与可控伪影修复，同时验证了两项任务之间存在相互促进的协同关系。我们进一步引入基于视觉思维链的课程学习策略，实现具备自解释能力、遵循 “先诊断、后修复” 逻辑的多步修复流程，并设置明确的终止判定条件。本文还构建了包含大规模 “伪影图像 - 修复图像” 配对样本的高质量数据集，同时配套搭建了一体化评测流程。在自建修复评测基准与主流 AI 生成图像检测基准上开展的大量实验表明，该方法具备当前最优的综合性能与出色的泛化能力。"
    },
    links: {
      pdf: "https://arxiv.org/pdf/2605.16122",
      code: "https://github.com/zhipeixu/GenShield"
    },
    image: paper2026ICMLGenShield,
    tags: ["AIGC Generation and Detection"]
  },
  {
    id: "p2025_2",
    title: {
      en: "Effort: Efficient Orthogonal Modeling for Generalizable AI-Generated Image Detection",
      zh: "Effort：高效正交建模用于通用AI生成图像检测"
    },
    authors: "Z Yan, J Wang, Z Wang, P Jin, KY Zhang, S Chen, T Yao, S Ding, B Wu, L Yuan",
    conference: "ICML 2025",
    year: 2025,
    abstract: {
      en: "Existing AI-generated image (AIGI) detection methods often suffer from limited generalization performance. In this paper, we identify a crucial yet previously overlooked asymmetry phenomenon in AIGI detection: during training, models tend to quickly overfit to specific fake patterns in the training set, while other information is not adequately captured, leading to poor generalization when faced with new fake methods. A key insight is to incorporate the rich semantic knowledge embedded within large-scale vision foundation models (VFMs) to expand the previous discriminative space (based on forgery patterns only), such that the discrimination is decided by both forgery and semantic cues, thereby reducing the overfitting to specific forgery patterns. A straightforward solution is to fully fine-tune VFMs, but it risks distorting the well-learned semantic knowledge, pushing the model back toward overfitting. To this end, we design a novel approach called Effort: Efficient orthogonal modeling for generalizable AIGI detection. Specifically, we employ Singular Value Decomposition (SVD) to construct the orthogonal semantic and forgery subspaces. By freezing the principal components and adapting the residual components (∼0.19M parameters), we preserve the original semantic subspace and use its orthogonal subspace for learning forgeries. Extensive experiments on AIGI detection benchmarks demonstrate the superior effectiveness of our approach.",
      zh: "现有AI生成图像（AIGI）检测方法通常存在泛化性能有限的问题。在本文中，我们识别了一个之前被忽视的关键不对称现象：在训练过程中，模型倾向于快速拟合训练集中的特定伪造模式，而其他信息未能充分捕获，导致在面对新伪造方法时泛化性能不佳。一个关键的洞察是，将大规模视觉基础模型（VFMs）中嵌入的丰富语义知识纳入到之前的判别空间（仅基于伪造模式）中，使得判别由伪造和语义线索共同决定，从而减少对特定伪造模式的过拟合。一个直接的解决方案是完全微调VFMs，但这样做会破坏已学习的语义知识，使模型重新偏向过拟合。为此，我们提出了一种新颖的方法：Effort：高效正交建模用于通用AIGI检测。具体来说，我们采用奇异值分解（SVD）构造正交语义和伪造子空间。通过冻结主成分并适应残差成分（约0.19M参数），我们保留原始语义子空间并使用其正交子空间学习伪造。在AIGI检测基准上的大量实验证明了我们方法的有效性。"
    },
    links: {
      pdf: "https://arxiv.org/pdf/2411.15633v1",
      code: "https://github.com/YZY-stack/Effort-AIGI-Detection"
    },
    image: paper2025ICMLEffort,
    tags: ["AIGI Detection"]
  },
  {
    id: "p2025_3",
    title: {
      en: "Towards General Visual-Linguistic Face Forgery Detection",
      zh: "面向通用视觉-语言人脸伪造检测"
    },
    authors: "K Sun, S Chen, T Yao, Z Zhou, J Ji, X Sun, CW Lin, R Ji",
    conference: "CVPR 2025",
    year: 2025,
    abstract: {
      en: "Face manipulation techniques have achieved significant advances, presenting serious challenges to security and social trust. Recent works demonstrate that leveraging multimodal models can enhance the generalization and interpretability of face forgery detection. However, existing annotation approaches, whether through human labeling or direct Multimodal Large Language Model (MLLM) generation, often suffer from hallucination issues, leading to inaccurate text descriptions, especially for high-quality forgeries. To address this, we propose Face Forgery Text Generator (FFTG), a novel annotation pipeline that generates accurate text descriptions by leveraging forgery masks for initial region and type identification, followed by a comprehensive prompting strategy to guide MLLMs in reducing hallucination. We validate our approach through fine-tuning both CLIP with a three-branch training framework combining unimodal and multimodal objectives, and MLLMs with our structured annotations. Experimental results demonstrate that our method not only achieves more accurate annotations with higher region identification accuracy, but also leads to improvements in model performance across various forgery detection benchmarks.",
      zh: "人脸操纵技术取得了显著进展，对安全和社会信任构成了严重挑战。最近的工作表明，利用多模态模型可以增强人脸伪造检测的泛化和可解释性。然而，现有的注释方法，无论是通过人工标注还是直接使用多模态大语言模型（MLLM）生成，往往存在幻觉问题，导致不准确文本描述，特别是对于高质量伪造。为了解决这个问题，我们提出了人脸伪造文本生成器（FFTG），一个新颖的注释管道，通过利用伪造掩码进行初始区域和类型识别，接着通过全面的提示策略指导MLLMs减少幻觉。我们通过微调CLIP与一个三分支训练框架结合单模态和多模态目标，以及与我们的结构化注释的MLLMs来验证我们的方法。实验结果表明，我们的方法不仅实现了更准确的注释，提高了区域识别准确性，而且在各种伪造检测基准上提高了模型性能。"
    },
    links: {
      pdf: "https://openaccess.thecvf.com/content/CVPR2025/papers/Sun_Towards_General_Visual-Linguistic_Face_Forgery_Detection_CVPR_2025_paper.pdf",
      code: "https://github.com/skJack/VLFFD"
    },
    image: paper2025CVPRVLFFD,
    tags: ["Deepfake Detection", "Visual-Linguistic"]
  },
  {
    id: "p2025_4",
    title: {
      en: "Continual Face Forgery Detection via Historical Distribution Preserving",
      zh: "通过保留历史分布进行持续人脸伪造检测"
    },
    authors: "K Sun, S Chen, T Yao, X Sun, S Ding, R Ji",
    conference: "IJCV 2025",
    year: 2025,
    abstract: {
      en: "Face forgery techniques have advanced rapidly and pose serious security threats. Existing face forgery detection methods try to learn generalizable features, but they still fall short of practical application. Additionally, finetuning these methods on historical training data is resource-intensive in terms of time and storage. In this paper, we focus on a novel and challenging problem: Continual Face Forgery Detection (CFFD), which aims to efficiently learn from new forgery attacks without forgetting previous ones. Specifically, we propose a Historical Distribution Preserving (HDP) framework that reserves and preserves the distributions of historical faces. To achieve this, we use universal adversarial perturbation (UAP) to simulate historical forgery distribution, and knowledge distillation to maintain the distribution variation of real faces across different models. We also construct a new benchmark for CFFD with three evaluation protocols. Our extensive experiments on the benchmarks show that our method outperforms the state-of-the-art competitors.",
      zh: "面部伪造技术发展迅速，带来了严重的安全威胁。现有的面部伪造检测方法试图学习可泛化的特征，但仍未能满足实际应用的需求。此外，基于历史训练数据对这些方法进行微调在时间和存储方面耗费大量资源。在本文中，我们专注于一个新颖且具有挑战性的问题：持续面部伪造检测（CFFD），其目标是高效地从新的伪造攻击中学习，同时不遗忘之前的攻击。具体而言，我们提出了一个历史分布保持（HDP）框架，用于保留和保存历史面部的分布。为此，我们使用通用对抗扰动（UAP）来模拟历史伪造分布，并通过知识蒸馏来维持不同模型中真实面部分布的变化。我们还构建了一个新的CFFD基准测试，包含三种评估协议。我们在基准测试上的广泛实验表明，我们的方法优于现有的最先进竞争对手。"
    },
    links: {
      pdf: "https://arxiv.org/pdf/2308.06217",
      code: "https://github.com/skJack/HDP"
    },
    image: paper2025IJCVHDP,
    tags: ["Deepfake Detection", "Continual Learning"]
  },
  {
    id: "p2025_5",
    title: {
      en: "Rethinking open-world deepfake attribution with multi-perspective sensory learning",
      zh: "利用多视角感知学习重新思考开放世界深度伪造归因"
    },
    authors: "Z Sun, S Chen, T Yao, R Yi, S Ding, L Ma",
    conference: "IJCV 2025",
    year: 2025,
    abstract: {
      en: "The challenge in sourcing attribution for forgery faces has gained widespread attention due to the rapid development of generative techniques. While many recent works have taken essential steps on GAN-generated faces, more threatening attacks related to identity swapping or diffusion models are still overlooked. And the forgery traces hidden in unknown attacks from the open-world unlabeled faces remain under-explored. To push the related frontier research, we introduce a novel task named Open-World DeepFake Attribution, and the corresponding benchmark OW-DFA++, which aims to evaluate attribution performance against various types of fake faces in open-world scenarios. Meanwhile, we propose a Multi-Perspective Sensory Learning (MPSL) framework that aims to address the challenge of OW-DFA++. Since different forged faces have different tampering regions and frequency artifacts, we introduce the Multi-Perception Voting (MPV) module, which aligns inter-sample features based on global, multi-scale local, and frequency relations. The MPV module effectively filters and groups together samples belonging to the same attack type. Pseudo-labeling is another common and effective strategy in semi-supervised learning tasks, and we propose the Confidence-Adaptive Pseudo-labeling (CAP) module, using soft pseudo-labeling to enhance the class compactness and mitigate pseudo-noise induced by similar novel attack methods. The CAP module imposes strong constraints and adaptively filters samples with high uncertainty to improve the accuracy of the pseudo-labeling. In addition, we extend the MPSL framework with a multi-stage paradigm that leverages pre-train technique and iterative learning to further enhance traceability performance. Extensive experiments and visualizations verify the superiority of our proposed method on the OW-DFA++ and demonstrate the interpretability of the deepfake attribution task and its impact on improving the security of the deepfake detection area.",
      zh: "由于生成技术的迅速发展，伪造人脸溯源的挑战引起了广泛关注。尽管许多近期的研究在GAN生成的人脸方面取得了重要进展，但与身份互换或扩散模型相关的更具威胁性的攻击仍然被忽视。此外，来自开放世界未标记人脸的未知攻击中隐藏的伪造痕迹仍未得到充分研究。为了推动相关前沿研究，我们引入了一个名为开放世界深度伪造溯源的新任务，以及相应的基准测试OW-DFA++，旨在评估在开放世界场景下针对各种类型假脸的溯源性能。同时，我们提出了一个多视角感知学习（MPSL）框架，以应对OW-DFA++的挑战。由于不同伪造人脸具有不同的篡改区域和频率伪影，我们引入了多感知投票（MPV）模块，该模块基于全局、多尺度局部和频率关系对样本间特征进行对齐。MPV模块有效地筛选并聚集属于同一种攻击类型的样本。伪标签是半监督学习任务中常见且有效的策略，我们提出了置信度自适应伪标签（CAP）模块，使用软伪标签来增强类别紧凑性，并减轻由类似新型攻击方法引起的伪噪声。CAP模块施加了强约束，并自适应地筛选具有高不确定性的样本，以提高伪标签的准确性。此外，我们通过采用预训练技术和迭代学习的多阶段范式扩展了MPSL框架，以进一步增强可追溯性性能。广泛的实验和可视化验证了我们提出的方法在OW-DFA++上的优越性，并展示了深度伪造溯源任务的可解释性及其对提高深度伪造检测领域安全性的影响。"
    },
    links: {
      pdf: "https://link.springer.com/article/10.1007/s11263-024-02184-7",
      code: "https://github.com/TencentYoutuResearch/OpenWorld-DeepFakeAttribution"
    },
    image: paper2025IJCVMPSL,
    tags: ["Deepfake Attribution"]
  },
  {
    id: "p2024_1",
    title: {
      en: "DF40: Toward Next-Generation Deepfake Detection",
      zh: "DF40：迈向下一代深度伪造检测"
    },
    authors: "Z Yan, T Yao, S Chen, Y Zhao, X Fu, J Zhu, D Luo, C Wang, S Ding, Y Wu...",
    conference: "NeurIPS 2024",
    year: 2024,
    abstract: {
      en: "We propose a new comprehensive benchmark to revolutionize the current deepfake detection field to the next generation. Predominantly, existing works identify top-notch detection algorithms and models by adhering to the common practice: training detectors on one specific dataset (e.g., FF++ [62]) and testing them on other prevalent deepfake datasets. This protocol is often regarded as a 'golden compass' for navigating SoTA detectors. But can these stand-out 'winners' be truly applied to tackle the myriad of realistic and diverse deepfakes lurking in the real world? If not, what underlying factors contribute to this gap? In this work, we found the dataset (both train and test) can be the 'primary culprit' due to the following: (1) forgery diversity: Deepfake techniques are commonly referred to as both face forgery (face-swapping and face-reenactment) and entire face synthesis (especially face). Most existing datasets only contain partial types of them, with limited forgery methods implemented (e.g., 2 swapping and 2 reenactment methods in FF++); (2) forgery realism: The dominated training dataset, FF++, contains out-of-date forgery techniques from the past four years. 'Honing skills' on these forgeries makes it difficult to guarantee effective detection generalization toward nowadays’ SoTA deepfakes; (3) evaluation protocol: Most detection works perform evaluations on one type, e.g., training and testing on face-swapping types only, which hinders the development of universal deepfake detectors. To address this dilemma, we construct a highly diverse and large-scale deepfake detection dataset called DF40, which comprises 40 distinct deepfake techniques (10 times larger than FF++). We then conduct comprehensive evaluations using 4 standard evaluation protocols and 8 representative detection methods, resulting in over 2,000 evaluations. Through these evaluations, we provide an extensive analysis from various perspectives, leading to 7 new insightful findings contributing to the field. We also open up 4 valuable yet previously underexplored research questions to inspire future works.",
      zh: "我们提出一个新的综合基准测试，旨在将当前的深度伪造检测领域推向新一代。目前，大多数现有研究通过以下常见做法来识别顶尖的检测算法和模型：在一个特定数据集（例如FF++ [62]）上训练检测器，并在其他流行的深度伪造数据集上进行测试。这种协议通常被视为导航最先进检测器的“黄金指南”。然而，这些脱颖而出的“优胜者”是否真的能够应对现实世界中潜伏的众多真实且多样化的深度伪造内容呢？如果不是，是什么潜在因素导致了这种差距呢？在本研究中，我们发现数据集（包括训练集和测试集）可能是“主要罪魁祸首”，原因如下：（1）伪造多样性：深度伪造技术通常包括人脸伪造（换脸和表情重演）以及完整人脸合成（尤其是人脸）。大多数现有数据集仅包含其中的部分类型，并且实施的伪造方法有限（例如，FF++中仅有2种换脸和2种表情重演方法）；（2）伪造真实性：主导的训练数据集FF++包含过去四年中过时的伪造技术。在这些伪造内容上“磨练技能”使得难以保证对当今最先进深度伪造的有效检测泛化能力；（3）评估协议：大多数检测工作仅对一种类型进行评估，例如仅在换脸类型上进行训练和测试，这阻碍了通用深度伪造检测器的发展。为了解决这一困境，我们构建了一个高度多样化且大规模的深度伪造检测数据集，名为DF40，包含40种不同的深度伪造技术（是FF++的10倍）。然后，我们使用4种标准评估协议和8种代表性检测方法进行了全面评估，总共进行了超过2000次评估。通过这些评估，我们从不同角度进行了广泛分析，得出了7个新的有洞察力的发现，为该领域做出了贡献。我们还提出了4个有价值但此前未被充分研究的研究问题，以启发未来的研究工作。"
    },
    links: {
      pdf: "https://proceedings.neurips.cc/paper_files/paper/2024/file/34239f60eca7ce9bee5280aaf81362d8-Paper-Datasets_and_Benchmarks_Track.pdf",
      code: "https://github.com/YZY-stack/DF40"
    },
    image: paper2024NeurIPSDF40,
    tags: ["Deepfake Detection Benchmark"]
  },
  {
    id: "p2024_2",
    title: {
      en: "DiffusionFake: Enhancing Generalization in Deepfake Detection via Guided Stable Diffusion",
      zh: "DiffusionFake：通过引导稳定扩散增强深度伪造检测的泛化能力"
    },
    authors: "K Sun, S Chen, T Yao, H Liu, X Sun, S Ding, R Ji",
    conference: "NeurIPS 2024",
    year: 2024,
    abstract: {
      en: "The rapid progress of Deepfake technology has made face swapping highly realistic, raising concerns about the malicious use of fabricated facial content. Existing methods often struggle to generalize to unseen domains due to the diverse nature of facial manipulations. In this paper, we revisit the generation process and identify a universal principle: Deepfake images inherently contain information from both source and target identities, while genuine faces maintain a consistent identity. Building upon this insight, we introduce DiffusionFake, a novel plug-and-play framework that reverses the generative process of face forgeries to enhance the generalization of detection models. DiffusionFake achieves this by injecting the features extracted by the detection model into a frozen pre-trained Stable Diffusion model, compelling it to reconstruct the corresponding target and source images. This guided reconstruction process constrains the detection network to capture the source and target related features to facilitate the reconstruction, thereby learning rich and disentangled representations that are more resilient to unseen forgeries. Extensive experiments demonstrate that DiffusionFake significantly improves cross-domain generalization of various detector architectures without introducing additional parameters during inference.",
      zh: "深度伪造技术的迅速发展使得换脸技术变得高度逼真，引发了人们对伪造面部内容恶意使用的担忧。现有的检测方法常常由于面部操作的多样性而难以泛化到未见领域。在本文中，我们重新审视了生成过程，并识别出一个普遍原则：深度伪造图像本质上同时包含源身份和目标身份的信息，而真实人脸则保持一致的身份。基于这一洞见，我们引入了DiffusionFake，这是一个新颖的即插即用框架，通过逆转人脸伪造的生成过程来增强检测模型的泛化能力。DiffusionFake通过将检测模型提取的特征注入到冻结的预训练Stable Diffusion模型中，使其重建相应的目标和源图像，从而实现这一目标。这种引导重建过程迫使检测网络捕捉与源和目标相关的特征以促进重建，从而学习到丰富且解耦的表示，这些表示对未见伪造内容更具鲁棒性。广泛的实验表明，DiffusionFake显著提高了各种检测器架构的跨域泛化能力，并且在推理过程中没有引入额外的参数。"
    },
    links: {
      pdf: "https://arxiv.org/pdf/2410.04372",
      code: "https://github.com/skJack/DiffusionFake"
    },
    image: paper2024DiffusionFake,
    tags: ["Deepfake Detection"]
  },
  {
    id: "p2024_3",
    title: {
      en: "Enhancing Tampered Text Detection Through Frequency Feature Fusion and Decomposition",
      zh: "通过频率特征融合和分解增强篡改文本检测"
    },
    authors: "Z Chen, S Chen, T Yao, K Sun, S Ding, X Lin, L Cao, R Ji",
    conference: "ECCV 2024",
    year: 2024,
    abstract: {
      en: "Document image tampering poses a grave risk to the veracity of information, with potential consequences ranging from misinformation dissemination to financial and identity fraud. Current detection methods use frequency information to uncover tampering that is invisible to the naked eye. However, these methods often fail to integrate this information effectively, thereby compromising RGB detection capabilities and missing the high-frequency details necessary to detect subtle tampering. To address these gaps, we introduce a Feature Fusion and Decomposition Network (FFDN) that combines a Visual Enhancement Module (VEM) with a Wavelet-like Frequency Enhancement (WFE). Specifically, the VEM makes tampering traces visible while preserving the integrity of original RGB features using zero-initialized convolutions. Meanwhile, the WFE decomposes the features to explicitly retain high-frequency details that are often overlooked during downsampling, focusing on small but critical tampering clues. Rigorous testing on the DocTamper dataset confirms FFDN’s preeminence, significantly outperforming existing state-of-the-art methods in detecting tampering.",
      zh: "文档图像篡改对信息的真实性构成了严重威胁，其潜在后果包括错误信息传播、金融欺诈和身份盗窃等。现有的检测方法利用频率信息来发现肉眼难以察觉的篡改痕迹。然而，这些方法常常无法有效整合这些信息，从而削弱了RGB检测能力，并且遗漏了用于检测细微篡改所必需的高频细节。为了解决这些不足，我们引入了一种特征融合与分解网络（FFDN），它结合了视觉增强模块（VEM）和类似小波的频率增强（WFE）。具体而言，VEM通过零初始化卷积使篡改痕迹变得可见，同时保留原始RGB特征的完整性。与此同时，WFE分解特征以明确保留通常在下采样过程中被忽视的高频细节，专注于那些微小但关键的篡改线索。在DocTamper数据集上的严格测试证实了FFDN的卓越性能，其在检测篡改方面显著优于现有的最先进的方法。"
    },
    links: {
      pdf: "https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/04834.pdf",
      code: "https://github.com/Rapisurazurite/FFDN"
    },
    image: paper2024ECCVFFDN,
    tags: ["Document Tamper Detection"]
  },
  {
    id: "p2022_1",
    title: {
      en: "End-to-End Reconstruction-Classification Learning for Face Forgery Detection",
      zh: "用于人脸伪造检测的端到端重建-分类学习"
    },
    authors: "J Cao, C Ma, T Yao, S Chen, S Ding, X Yang",
    conference: "CVPR 2022",
    year: 2022,
    abstract: {
      en: "Existing face forgery detectors mainly focus on specific forgery patterns like noise characteristics, local textures, or frequency statistics for forgery detection. This causes specialization of learned representations to known forgery patterns presented in the training set, and makes it difficult to detect forgeries with unknown patterns. In this paper, from a new perspective, we propose a forgery detection framework emphasizing the common compact representations of genuine faces based on reconstruction-classification learning. Reconstruction learning over real images enhances the learned representations to be aware of forgery patterns that are even unknown, while classification learning takes the charge of mining the essential discrepancy between real and fake images, facilitating the understanding of forgeries. To achieve better representations, instead of only using the encoder in reconstruction learning, we build bipartite graphs over the encoder and decoder features in a multi-scale fashion. We further exploit the reconstruction difference as guidance of forgery traces on the graph output as the final representation, which is fed into the classifier for forgery detection. The reconstruction and classification learning is optimized end-to-end. Extensive experiments on large-scale benchmark datasets demonstrate the superiority of the proposed method over state of the arts.",
      zh: "现有的面部伪造检测器主要关注特定的伪造模式，如噪声特征、局部纹理或频率统计，用于伪造检测。这使得学习到的表示对训练集中呈现的已知伪造模式产生专业化，从而难以检测具有未知模式的伪造。在本文中，从一个新的角度出发，我们提出了一个基于重建 - 分类学习的伪造检测框架，强调真实人脸的共同紧凑表示。对真实图像的重建学习增强了学习到的表示，使其能够感知甚至未知的伪造模式，而分类学习则负责挖掘真实图像和伪造图像之间的本质差异，促进对伪造内容的理解。为了获得更好的表示，我们不仅在重建学习中使用编码器，还在多尺度方式下在编码器和解码器特征之间构建二分图。我们进一步利用重建差异作为伪造痕迹的指导，将图输出作为最终表示，输入到分类器中进行伪造检测。重建和分类学习是端到端优化的。在大规模基准数据集上的广泛实验表明，所提出的方法优于现有的最先进方法。"
    },
    links: {
      pdf: "https://openaccess.thecvf.com/content/CVPR2022/papers/Cao_End-to-End_Reconstruction-Classification_Learning_for_Face_Forgery_Detection_CVPR_2022_paper.pdf",
      code: "https://github.com/VISION-SJTU/RECCE"
    },
    image: paper2022CVPRRECCE,
    tags: ["Face Forgery Detection", "Reconstruction"]
  },
  {
    id: "p2021_1",
    title: {
      en: "Local Relation Learning for Deepfake Detection",
      zh: "用于人脸伪造检测的局部关系学习"
    },
    authors: "S Chen, T Yao, Y Chen, S Ding, J Li, R Ji",
    conference: "AAAI 2021",
    year: 2021,
    abstract: {
      en: "With the rapid development of facial manipulation techniques, face forgery detection has received considerable attention in digital media forensics due to security concerns. Most existing methods formulate face forgery detection as a classification problem and utilize binary labels or manipulated region masks as supervision. However, without considering the correlation between local regions, these global supervisions are insufficient to learn a generalized feature and prone to overfitting. To address this issue, we propose a novel perspective of face forgery detection via local relation learning. Specifically, we propose a Multi-scale Patch Similarity Module (MPSM), which measures the similarity between features of local regions and forms a robust and generalized similarity pattern. Moreover, we propose an RGB-Frequency Attention Module (RFAM) to fuse information in both RGB and frequency domains for more comprehensive local feature representation, which further improves the reliability of the similarity pattern. Extensive experiments show that the proposed method consistently outperforms the state-of-the-arts on widely-used benchmarks. Furthermore, detailed visualization shows the robustness and interpretability of our method.",
      zh: "随着面部操作技术的迅速发展，由于安全问题，面部伪造检测在数字媒体取证中受到了相当多的关注。大多数现有方法将面部伪造检测表述为一个分类问题，并利用二元标签或操作区域掩码作为监督。然而，由于没有考虑局部区域之间的相关性，这些全局监督不足以学习泛化的特征，且容易过拟合。为了解决这一问题，我们提出了通过局部关系学习进行面部伪造检测的新视角。具体而言，我们提出了一个多尺度补丁相似性模块（MPSM），用于衡量局部区域特征之间的相似性，并形成一个稳健且泛化的相似性模式。此外，我们还提出了一个RGB-频率注意力模块（RFAM），以融合RGB域和频率域中的信息，实现更全面的局部特征表示，从而进一步提高相似性模式的可靠性。广泛的实验表明，所提出的方法在广泛使用的基准测试中始终优于现有的最先进方法。此外，详细的可视化展示了我们方法的稳健性和可解释性。"
    },
    links: {
      pdf: "https://arxiv.org/abs/2105.02577"
    },
    image: paper2021AAAILRL,
    tags: ["Deepfake Detection", "Local Relation Learning"]
  },
  {
    id: "p2020_1",
    title: {
      en: "Hadamard Matrix Guided Online Hashing",
      zh: "基于Hadamard矩阵的在线哈希"
    },
    authors: "M Lin, R Ji, H Liu, X Sun, S Chen, Q Tian",
    conference: "IJCV 2020",
    year: 2020,
    abstract: {
      en: "Online image hashing has attracted increasing research attention recently, which receives large-scale data in a streaming manner to update the hash functions on-the-fly. Its key challenge lies in the difficulty of balancing the learning timeliness and model accuracy. To this end, most works follow a supervised setting, i.e., using class labels to boost the hashing performance, which defects in two aspects: First, strong constraints, e.g., orthogonal or similarity preserving, are used, which however are typically relaxed and lead to large accuracy drop. Second, large amounts of training batches are required to learn the up-to-date hash functions, which largely increase the learning complexity. To handle the above challenges, a novel supervised online hashing scheme termed Hadamard Matrix Guided Online Hashing (HMOH) is proposed in this paper. Our key innovation lies in introducing Hadamard matrix, which is an orthogonal binary matrix built via Sylvester method. In particular, to release the need of strong constraints, we regard each column of Hadamard matrix as the target code for each class label, which by nature satisfies several desired properties of hashing codes. To accelerate the online training, LSH is first adopted to align the lengths of target code and to-be-learned binary code. We then treat the learning of hash functions as a set of binary classification problems to fit the assigned target code. Finally, extensive experiments demonstrate the superior accuracy and efficiency of the proposed method over various state-of-the-art methods.",
      zh: "在线图像哈希技术最近受到了越来越多的研究关注，它以流的形式接收大规模数据，以便实时更新哈希函数。其关键挑战在于难以平衡学习的时效性和模型的准确性。为此，大多数研究遵循监督学习的设置，即使用类别标签来提升哈希性能，但这种方法存在两个缺陷：首先，使用了强约束条件（例如正交性或保持相似性），然而这些约束通常会被放松，从而导致准确性的大幅下降；其次，需要大量的训练批次来学习最新的哈希函数，这大大增加了学习的复杂性。为了应对上述挑战，本文提出了一种新颖的监督在线哈希方案，称为基于Hadamard矩阵引导的在线哈希（HMOH）。我们的关键创新在于引入了Hadamard矩阵，这是一种通过Sylvester方法构建的正交二进制矩阵。具体而言，为了消除强约束的需求，我们将Hadamard矩阵的每一列视为每个类别标签的目标代码，这本质上满足了哈希代码的几个期望属性。为了加速在线训练，我们首先采用局部敏感哈希（LSH）来对齐目标代码和待学习二进制代码的长度。然后，我们将哈希函数的学习视为一组二分类问题，以适应分配的目标代码。最后，广泛的实验表明，所提出的方法在准确性与效率方面优于各种最先进的方法。"
    },
    links: {
      pdf: "https://arxiv.org/pdf/1905.04454",
      code: "https://github.com/lmbxmu/mycode"
    },
    image: paper2020IJCVHMOH,
    tags: ["Image Retrieval", "Hashing"]
  },
  {
    id: "p2020_2",
    title: {
      en: "Similarity-preserving linkage hashing for online image retrieval",
      zh: "用于在线图像检索的相似性保持链接哈希"
    },
    authors: "M Lin, R Ji, S Chen, X Sun, CW Lin",
    conference: "TIP 2020",
    year: 2020,
    abstract: {
      en: "Online image hashing aims to update hash functions on-the-fly along with newly arriving data streams, which has found broad applications in computer vision and beyond. To this end, most existing methods update hash functions simply using discrete labels or pairwise similarity to explore intra-class relationships, which, however, often deteriorates search performance when facing a domain gap or semantic shift. One reason is that they ignore the particular semantic relationships among different classes, which should be taken into account in updating hash functions. Besides, the common characteristics between the label vectors (can be regarded as a sort of binary codes) and to-be-learned binary hash codes have left unexploited. In this paper, we present a novel online hashing method, termed Similarity Preserving Linkage Hashing (SPLH), which not only utilizes pairwise similarity to learn the intra-class relationships, but also fully exploits a latent linkage space to capture the inter-class relationships and the common characteristics between label vectors and to-be-learned hash codes. Specifically, SPLH first maps the independent discrete label vectors and binary hash codes into a linkage space, through which the relative semantic distance between data points can be assessed precisely. As a result, the pairwise similarities within the newly arriving data stream are exploited to learn the latent semantic space to benefit binary code learning. To learn the model parameters effectively, we further propose an alternating optimization algorithm. Extensive experiments conducted on three widely-used datasets demonstrate the superior performance of SPLH over several state-of-the-art online hashing methods.",
      zh: "在线图像哈希旨在随着新数据流的到达实时更新哈希函数，已在计算机视觉及其他领域得到了广泛应用。然而，大多数现有方法仅通过离散标签或成对相似性来更新哈希函数，以探索类内关系，这在面对域差距或语义偏移时往往会降低搜索性能。原因之一是它们忽略了不同类别之间的特定语义关系，而这些关系在更新哈希函数时应当被考虑。此外，标签向量（可以被视为一种二进制码）与待学习的二进制哈希码之间的共同特征尚未被充分利用。在本文中，我们提出了一种新颖的在线哈希方法，称为保持相似性的链接哈希（SPLH），它不仅利用成对相似性来学习类内关系，还充分利用了一个潜在的链接空间来捕捉类间关系以及标签向量与待学习哈希码之间的共同特征。具体而言，SPLH首先将独立的离散标签向量和二进制哈希码映射到一个链接空间，通过该空间可以精确评估数据点之间的相对语义距离。因此，新到达数据流中的成对相似性被利用来学习潜在的语义空间，以促进二进制码的学习。为了有效地学习模型参数，我们进一步提出了一种交替优化算法。在三个广泛使用的数据集上进行的大量实验表明，SPLH在性能上优于几种最先进的在线哈希方法。"
    },
    links: {
      pdf: "https://www.ee.nthu.edu.tw/cwlin/pub/tip_hashing_2020.pdf",
    },
    image: paper2020TIPSOH,
    tags: ["Image Retrieval", "Hashing"]
  }
];

export const awards = [
  {
    id: 7,
    title: {
      en: "Second Place & Best Solution Award, Track 1: Global AI Security Challenge",
      zh: "全球AI攻防挑战赛-赛道一 亚军&最佳方案奖"
    },
    authors: "Y Guo, Z Chen, Z Chen, S Chen",
    organization: "China Society of Image and Graphics",
    year: 2025,
    abstract: {
      en: "",
      zh: ""
    },
    links: {
      website: "https://securitylab.antgroup.com/newAiChallenge",
    }
  },
  {
    id: 1,
    title: {
      en: "Second Place, Video Generation Method Recognition Track",
      zh: "视频生成方法识别赛道亚军"
    },
    authors: "S Chen, Z Sun, B Yin",
    organization: "The 4th China AI Competition",
    year: 2023,
    abstract: {
      en: "",
      zh: ""
    },
    links: {
      website: "https://ai.xm.gov.cn/competition/project-detail.html?id=45a538a0e9e248c29a03c2b8aa66361b&competeId=2022c40dbb2347fba8b3c9a6294efa5b",
    }
  },
  {
    id: 2,
    title: {
      en: "First Place, Deepfake Attribution Challenge",
      zh: "深度伪造溯源挑战赛冠军"
    },
    authors: "S Chen, Z Sun, J Cao, T Yao",
    organization: "AISC 2022",
    year: 2022,
    abstract: {
      en: "",
      zh: ""
    },
    links: {
      website: "https://compete.zgc-aisc.com/activity/1/format",
    }
  },
  {
    id: 3,
    title: {
      en: "Third Place, Track 1: Forgery Image Detection of ForgeryNet Challenge",
      zh: "ForgeryNet挑战赛-伪造图像检测赛道季军"
    },
    authors: "S Chen, Y Chen",
    organization: "ICCV 2021",
    year: 2021,
    abstract: {
      en: "",
      zh: ""
    },
    links: {
      website: "https://competitions.codalab.org/competitions/33386",
    }
  },
  {
    id: 4,
    title: {
      en: "Second Place, Track 2: Forgery Video Detection of ForgeryNet Challenge",
      zh: "ForgeryNet挑战赛-伪造视频检测赛道亚军"
    },
    authors: "Y Chen, S Chen",
    organization: "ICCV 2021",
    year: 2021,
    abstract: {
      en: "",
      zh: ""
    },
    links: {
      website: "https://competitions.codalab.org/competitions/33386",
    }
  },
  {
    id: 5,
    title: {
      en: "Second Place, 3D High-Fidelity Mask Attack Detection Challenge",
      zh: "3D 高保真面具攻击检测挑战赛亚军"
    },
    authors: "S Chen, K Zhang, Y Chen, T Yao",
    organization: "ICCV 2021",
    year: 2021,
    abstract: {
      en: "",
      zh: ""
    },
    links: {
      website: "https://competitions.codalab.org/competitions/30910",
    }
  },
  {
    id: 6,
    title: {
      en: "Gold Medal, Deepfake Detection Challenge",
      zh: "Deepfake 检测挑战赛金牌"
    },
    authors: "S Chen, K Sun, H Liu, T Yao",
    organization: "Kaggle 2019",
    year: 2019,
    abstract: {
      en: "Identify videos with facial or voice manipulations",
      zh: "识别包含面部或语音操作的视频"
    },
    links: {
      website: "https://www.kaggle.com/c/deepfake-detection-challenge",
    }
  }
];

export const openSourceProjects = [
  {
    id: 1,
    name: "TFace",
    url: "https://github.com/Tencent/TFace",
    stars: "1,523",
    role: {
      en: "Core Contributor",
      zh: "核心贡献者"
    },
    description: {
      en: "A trustworthy face recognition research platform open-sourced by Tencent Youtu Lab, featuring capabilities such as face recognition, and face security.",
      zh: "腾讯优图开源的可信人脸识别研究平台，包括人脸识别、人脸安全等能力。"
    }
  },
  {
    id: 2,
    name: "DeepFakeAttribution",
    url: "https://github.com/TencentYoutuResearch/OpenWorld-DeepFakeAttribution",
    stars: "74",
    role: {
      en: "Core Contributor",
      zh: "核心贡献者"
    },
    description: {
      en: "Open-world deepfake attribution research codebase by Tencent Youtu Research.",
      zh: "腾讯优图开源的开放世界 Deepfake 溯源研究代码库。"
    }
  },
  {
    id: 3,
    name: "GenShield",
    url: "https://github.com/zhipeixu/GenShield",
    stars: "110",
    role: {
      en: "Co-author",
      zh: "共同作者"
    },
    description: {
      en: "Official implementation of the ICML 2026 paper on unified detection and artifact correction for AI-generated images.",
      zh: "ICML 2026 论文的官方实现，面向 AI 生成图像的统一检测与伪影修正。"
    }
  },
  {
    id: 4,
    name: "ForgeryVCR",
    url: "https://github.com/youqiwong/ForgeryVCR",
    stars: "34",
    role: {
      en: "Co-author",
      zh: "共同作者"
    },
    description: {
      en: "Official repository for ForgeryVCR, on visual-centric reasoning for image forgery detection and localization.",
      zh: "ForgeryVCR 官方仓库，用视觉中心推理做图像伪造检测与定位。"
    }
  }
];

export const services = [
  {
    id: 1,
    role: {
      en: "Conference Reviewer",
      zh: "会议审稿人"
    },
    items: ["CVPR", "ICCV", "ECCV", "NeurIPS", "ICLR", "AAAI"]
  },
  {
    id: 2,
    role: {
      en: "Journal Reviewer",
      zh: "期刊审稿人"
    },
    items: ["TPAMI", "IJCV", "TIP", "TIFS"]
  }
];
