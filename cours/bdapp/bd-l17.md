# L17 · Multimodal AI, XAI + LLM, RAG, prompt engineering et MK-VLM

Recap AGI vs Narrow AI, XAI + LLM en imagerie médicale, SSM/Mamba, évolution des foundation models, RAG et ses limites, prompt engineering, application MK-VLM (rapport radiologique).

## 1. Recap : AGI vs Narrow AI (quiz slide 3)

- AGI : généralise les connaissances sur plusieurs tâches et domaines, vise un raisonnement de niveau humain.

- Narrow AI : conçue pour une tâche / un domaine précis. Faux : « Narrow AI fait toute tâche cognitive » et « Narrow AI conçue seulement pour des simulations multimodales ».

- Bonnes réponses du quiz (déduites, la slide ne les marque pas) : A et C (choix multiple).

## 2. Composants vers une future AGI (quiz slide 4)

- Long-term memory + reasoning LLMs.

- Multimodal understanding (vision + language + audio + ...).

- Intégration CNN, ViT, Mamba avec des techniques récentes : Agentic AI, RAG agents, world models.

- Faux : « supprimer tout système externe de knowledge retrieval » (le retrieval reste un composant).

## 3. XAI + LLM en imagerie médicale (quiz slides 5-6)

Objectifs de l'intégration XAI + multimodal LLM : transparence et confiance dans les décisions, raisonnement explicable pour detection, segmentation et report generation.

- XAI + Text Reasoning : explications en langage naturel avec raisonnement ; cartes visuelles (saliency heatmaps) ; intégration des findings multimodaux dans des rapports interprétables.

- Faux : remplacer totalement les experts humains ; supprimer SHAP / LIME ; se limiter à du texte structuré.

Réponses déduites : Q3 = A + C ; Q4 = A + B + C (D est le distracteur « remplace tout expert humain »).

## 4. State Space Model (SSM) et Mamba (quiz slide 7)

h'(t) = A·h(t) + B·x(t) ; y(t) = C·h(t) + D·x(t)

- A : state transition (met à jour le hidden state). C : génère l'output. Réponse du quiz : A updates the hidden state, C generates the output (déduite).

- B projette l'input vers l'état. D = chemin direct input → output (complément (hors slides)) ; ce n'est pas le « long-term memory ».

- Mamba (Gu & Dao, 2023) : linear-time sequence modeling avec selective state spaces.

## 5. Évolution des foundation models (quiz slide 8)

La slide demande l'ordre correct de 4 architectures (a)-(d) montrées en image uniquement.

Ordre non lisible dans le markdown (figures). À revoir sur le PDF : la réponse n'est pas déductible. Chronologie habituelle (complément (hors slides)) : CNN → Transformer / ViT → foundation models promptables (CLIP, SAM) → SSM / Mamba et hybrides.

## 6. Modèles médicaux et CLIP

Modèle | Date | Idée

BiomedGPT | mai 2023 | Generalist biomedical generative pre-trained transformer (vision, language, multimodal tasks)

BiomedParse | mai 2024 | Modèle biomédical (Microsoft)

CLIP | mars 2021 (ICML 2021) | Learning transferable visual models from natural language supervision : text encoder + image encoder alignés

## 7. RAG : fonctionnement et bénéfices

- LLM + retrieval de connaissances externes (vector database) injectées dans le contexte.

- Closed-source LLMs utilisés comme planners (prompt techniques pour décider).

- Types de RAG « baselines » puis Agentic AI-based RAG + LLM (Top 5 agentic design patterns).

Erreur apparente de la slide 12 : « RAG system to eliminate the LLM hallucinations ». RAG réduit les hallucinations, il ne les élimine pas (le LLM peut encore mal utiliser un contexte erroné ou mal retrouvé). Pour un QCM, retiens « reduce / mitigate ».

## 8. Prompt engineering (slide 18)

Prompt components | Advanced techniques

Role assignment (system, user, assistant) | Chain-of-thought

Task description and constraints | Tree of thoughts (plusieurs chemins de raisonnement)

Format specification | Self-consistency (plusieurs réponses, vote)

Examples (few-shot learning) | ReAct (reasoning + action)

## 9. Application 2026 : MK-VLM (respiratory disease)

Article : Multimodal Knowledge-infused VLLM for Respiratory Disease Prediction and Clinical Report Generation (IEEE JBHI, early access 11 déc. 2025 ; code MedXRay-CAD).

Contextual engineering prompt : (1) intègre la connaissance retrouvée par RAG ; (2) génère un structured radiology report.
