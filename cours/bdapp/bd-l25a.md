# L25a · Multi-Task Learning (MTL)

Rappel MCP / multi-agent, puis Multi-Task Learning : shared backbone + task-specific heads, hard vs soft sharing, gradient surgery (PCGrad), use case Chest X-ray (Swin encoder, 4 tâches), PRISMA, lien avec MoE (Uni-med).

## 1. Recap : MCP et systèmes multi-agents (slides 3 à 9)

- MCP (Model Context Protocol) : protocole de communication standardisé qui permet à une application d'IA de se connecter à des outils, ressources et services externes.

- MCP Server : expose les outils / ressources / capacités externes. MCP Client : gère la communication entre l'application d'IA et les MCP Servers.

- Agent Orchestrator (ou Supervisor Agent) : délègue les sous-tâches aux agents spécialisés et combine leurs résultats. Il ne remplace pas MCP : MCP = connexion aux capacités externes, orchestrateur = délégation et coordination.

- Single-agent vs multi-agent : en multi-agent, plusieurs agents spécialisés collaborent sur différentes parties d'une tâche complexe et échangent de l'information / coordonnent leurs actions pour un but commun. Les slides montrent 3 schémas : single, dual, multi-agent.

- Exemple médical (Q5) : Supervisor Agent + Vision Agent (analyse les images, extrait les findings) + Retrieval Agent (accède au savoir médical externe via des services MCP) + Reporting Agent (génère un rapport structuré à partir des findings et du savoir récupéré).

- Intérêt MCP + multi-agent : accès standardisé aux outils et données + agents spécialisés qui utilisent différents outils et collaborent via un workflow orchestré.

MCP ne garantit pas des résultats corrects ou cohérents, ne supprime pas le besoin de communication / coordination / planification entre agents, et ne choisit pas automatiquement le meilleur agent sans logique d'orchestration.

Exemples d'applications LLM vus : AISSLab BioMed VQA Chatbot MRI-CARDAIX (framework CAD multi-agent pour l'analyse cardiaque IRM) ; fine-tuned LLMs as planners (un LLM, LLaVA-Med, fine-tuné pour comprendre des instructions, décider et appeler des tools/APIs ; papier MMedAgent) ; WebRover (multi-agents RAG-based) ; création d'agents no-code : n8n, langflow, make.com.

## 2. Multi-Task Learning (MTL)

MTL : un seul modèle est entraîné sur plusieurs tâches à la fois. Architecture type : un shared backbone extrait les features communes + plusieurs task-specific heads produisent les différentes sorties.

Idée : les tâches partagent une représentation, donc de la connaissance (knowledge sharing) circule entre elles. Complément (hors slides) : bénéfices usuels = meilleure généralisation, moins de paramètres que N modèles séparés, un seul entraînement / une seule inférence pour le backbone ; risque = negative transfer quand des tâches se gênent.

## 3. Hard vs soft parameter sharing

 | Hard sharing | Soft sharing

Définition (slide 18) | Partage direct des paramètres | Paramètres séparés par tâche, mais on encourage le partage de connaissance

Architecture | Backbone commun + heads par tâche | Un réseau par tâche (complément, hors slides : rapprochés par régularisation ou connexions croisées)

Erreur apparente : slide 19 (« Hard vs. Soft Parameter Sharing ») porte la même légende « One shared backbone, with separate task-specific heads » pour les deux schémas. Retiens la définition de la slide 18 : hard = paramètres partagés directement ; soft = paramètres séparés + partage encouragé.

## 4. Gradient surgery (recap, slides 20 à 23)

- Titre des slides : « Multi Mask Learning & Gradient Surgery » (probable typo de Multi-Task Learning).

- Gradient surgery = famille de techniques appliquées au training MTL. Complément (hors slides) : elle modifie les gradients conflictuels entre tâches pour limiter le tug-of-war.

- Les slides comparent plusieurs techniques de gradient surgery (performance et temps d'entraînement) ; la meilleure est PCGrad. Complément (hors slides) : PCGrad projette le gradient d'une tâche sur le plan normal à celui d'une autre tâche quand ils sont en conflit (produit scalaire négatif).

## 5. Use case : Chest X-ray (slides 22 à 28)

Un shared encoder alimente 4 tâches sur un X-Ray dataset : segmentation, detection, classification, report generation.

Tâche | Résultat (meilleure gradient surgery = PCGrad)

Segmentation | Dice Score 97,29 %

Detection | mAP 81,40 %

Classification | exemple : GT = Atelectasis, Pleural Effusion ; prédit = les mêmes

Report generation | ROUGE-L 27,9 ; METEOR 24,66

- Shared Encoder = Swin Transformer, 4 stages précédés de Patch Partition + Linear Embedding ; blocs Swin par stage : x2, x2, x6, x2 (lecture du schéma : le chiffre du stage 2 n'est pas lisible dans le texte extrait, 2 est le plus probable).

- « Patch Matching » dans le schéma = probablement Patch Merging (nom standard de Swin) ; rôle de « Modulation » non expliqué dans les slides.

- Slide 28 : comparaison du temps d'entraînement et de la performance (bar chart) pour chaque technique de gradient surgery (valeurs non extraites).

- « Core Research Questions » (slide 22) : contenu non extrait du texte.

## 6. PRISMA (slide 24)

PRISMA = Preferred Reporting Items for Systematic Reviews and Meta-Analyses. Sert à garantir transparence, replicability et couverture complète du sujet. Critères : papiers de 2020 à 2026 ; détails d'architecture clairs (RAG / Agentic RAG) ; Multitask Learning, Gradient Surgery, Xray datasets ; domaines comme la santé.

Base | Papiers

IEEE Xplore | 55

PubMed | 30

Other databases | 35

Total | 120 (55 + 30 + 35, cohérent)

## 7. Application : lien MTL et MoE (slide 29)

Uni-med (Zhu et al., NeurIPS 2024) : modèle médical généraliste unifié pour le MTL via connector-MoE. Il emploie une mixture of projection experts pour aligner les espaces d'embedding visuel et langage, afin d'atténuer le tug-of-war problem (tâches qui s'opposent dans un connector entièrement partagé). Autres travaux cités : Med-MoE (mixture of domain-specific experts, VLM médicaux légers), MedMoE (modality-specialized MoE).

## 8. À retenir pour le QCM

- MTL = shared backbone + task-specific heads.

- Hard = paramètres partagés directement ; soft = séparés mais partage encouragé.

- Use case : 4 tâches, encoder Swin Transformer, PCGrad meilleure, Dice 97,29 %, mAP 81,40 %, ROUGE-L 27,9, METEOR 24,66.

- PRISMA : 120 papiers (55 / 30 / 35), période 2020–2026.

- Complément (hors slides) : loss weighting = pondérer la loss totale L = somme des w_i · L_i ; les poids peuvent être fixes ou appris. Les slides ne détaillent pas ce point.
