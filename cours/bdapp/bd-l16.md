# L16 · Foundation Models & Multimodal AI for Advanced Computer Vision

Évolution CNN → ViT → Mamba (SSM), définition des foundation models, 4 architectures de VLM, SAM et MedSAM, LLM (définition, fonctionnement, historique), XAI + LLM en imagerie médicale (BiomedGPT, Gemini Med).

## 1. Plan du cours et évolution des architectures

Le cours couvre : (1) SSM & Mamba, (2) Foundation models, (3) Foundation models — applications, (4) Multimodal AI for AGI, (5) Multimodal AI for AGI — applications. Slide « Evolution of DL architecture » : CNN → ViT → Mamba (le texte du slide écrit « VNN », probablement une faute de frappe pour CNN).

Idée centrale : CNN, ViT et Mamba ont résolu des limites d'architecture ; les foundation models visent le problème plus large de l'intelligence générale et de l'adaptabilité universelle.

## 2. Era comparison (slide 12)

Era | Main capability | Main limitation

CNN | Local feature extraction | Weak global understanding

ViT | Global attention | High complexity

Mamba | Efficient sequence modeling | Limited ecosystem

Foundation Models | General-purpose multimodal AI | Huge compute cost

## 3. SSM & Mamba

- ViT utilise la self-attention pour des interactions globales ; Mamba utilise un sequence modeling de complexité linéaire (slide 7).

- Référence : Gu & Dao (2023), « Mamba: Linear-time sequence modeling with selective state spaces » (arXiv 2312.00752).

- Le bloc Mamba utilise l'activation SiLU = Sigmoid Linear Unit. Les slides comparent aussi SSM vs. Mamba (schémas non extractibles).

Complément (hors slides) : un State Space Model (SSM) modélise une séquence via un état caché mis à jour récursivement (ht = A·ht-1 + B·xt, yt = C·ht) ; Mamba rend les paramètres dépendants de l'entrée (« selective »). La self-attention coûte O(n²) en longueur de séquence, Mamba O(n).

## 4. Foundation models : définition

Les foundation models sont des modèles pré-entraînés à grande échelle, sur des données massives et diverses, qui apprennent des représentations générales adaptables à de nombreuses downstream tasks avec un entraînement supplémentaire minimal. Ils sont pré-entraînés une fois puis adaptés. Ils sont le « backbone » de l'IA de nouvelle génération (AGI, artificial general intelligence).

Évolution (slide 13) : de systèmes simples spécialisés par tâche → à une intelligence générale, multimodale qui peut voir, lire, écouter, comprendre, raisonner, créer et agir.

## 5. Old AI vs. modern foundation AI (slide 14)

Old AI | Modern Foundation AI

Single task | General purpose

Only image input | Multimodal input

Fixed outputs | Promptable outputs

Needs retraining | Zero/few-shot adaptation

Human-designed pipelines | Unified foundation systems

Source : Awais et al. (2025), « Foundation models defining a new era in vision », IEEE TPAMI 47(4).

## 6. Quatre architectures de VLM (slide 15)

Architecture | Année | Modèles | Purpose | Key strength

1. Dual Encoder | 2021 | CLIP, ALIGN, Florence | Image–text alignment | Fast retrieval & zero-shot learning

2. Fusion Models | 2021–2022 | FLAVA, CoCa, GLIP | Deep multimodal interaction | Better cross-modal understanding

3. Encoder–Decoder | 2022–2023 | SimVLM, PaLI, Frozen | Language generation | Captioning & report generation

4. Adapted LLMs | 2023–présent | Flamingo, BLIP-2, GPT-4V, Gemini | Multimodal reasoning & conversation | General-purpose AI assistants

Tendance : de l'alignement image–texte séparé vers un raisonnement multimodal profondément intégré et conversationnel.

Complément (hors slides) : VLM = Vision-Language Model. Dans un dual encoder, un encodeur image et un encodeur texte sont entraînés (contrastive learning) à placer image et légende correspondantes proches dans un espace d'embedding commun.

## 7. SAM — Segment Anything (Meta AI, 2023)

- Foundation segmentation model développé par Meta AI en 2023 (Kirillov et al., ICCV 2023).

- Conçu pour segmenter n'importe quel objet d'une image à partir de prompts.

- Lightweight mask decoder : décodeur à deux couches qui met à jour l'image embedding et les prompt tokens par cross-attention ; l'image embedding est ensuite upscalé et les output tokens mis à jour servent à prédire dynamiquement les masques.

## Applications de SAM

- MedSAM (Ma et al., Nature Communications 2024) : « Segment Anything in Medical Images ». Exemples : cancer du foie, du cerveau, du sein, polype, sur images CT, MRI, ultrasound, endoscopy. Prompts = bounding boxes (bleu) ; résultats (jaune) ; annotations d'experts (magenta). Code : github bowang-lab/medsam.

- APG-SAM (2025) : Automatic Prompt Generation pour la segmentation de lésions du sein avec boundary-aware optimization.

- MedCLIP-SAMv2 (2025) : segmentation médicale universelle pilotée par le texte (text-driven).

## 8. LLM — Large Language Models

- Réseaux de neurones entraînés sur de vastes textes pour comprendre et générer le langage humain.

- Échelle : de milliards à trillions de paramètres.

- Next-token prediction : capacité centrale, prédire le mot/token le plus probable selon le contexte.

- Emergent capabilities : capacités complexes qui n'apparaissent qu'à une échelle suffisante.

- Base : architecture Transformer (« Attention Is All You Need », 2017), conçue pour les données séquentielles ; plusieurs couches d'attention pour se concentrer sur les parties pertinentes de l'entrée.

- Usages business : service client automatisé, rédaction (marketing, rapports).

Étape | Description (contexte médical du cours)

Training | Self-supervised learning sur des textes variés (dont littérature médicale)

Inference | Génération autoregressive : prédire les tokens suivants selon le contexte

Fine-tuning | Adaptation au domaine (terminologie médicale, raisonnement clinique)

Applications de génération de texte : Full Report (rapport automatique à partir des findings d'imagerie), Summaries (historique patient), Q&A systems (récupération de connaissances médicales).

## 9. Chronologie « Why XAI-based LLM » (slide 28)

Année | Évènement

2015 | Lettre ouverte (Musk, Hawking, Wozniak + ~3000 signataires) contre les armes autonomes

2016 | DARPA lance son programme XAI : décisions de l'IA compréhensibles et dignes de confiance ; rendre les modèles « black box » transparents

2017 | Facebook : deux chatbots négociateurs inventent leur propre langage ; Google : Transformer (« Attention is All You Need »)

2018 | IA d'Alibaba bat l'humain sur un test de lecture/compréhension de Stanford

2019 | Google AlphaStar : Grandmaster à StarCraft 2 (meilleur que tous sauf 0,2 % des joueurs) ; GPT-2 (OpenAI, février 2019, 1,5 milliard de paramètres)

2020 | GPT-3 (OpenAI) : code, poésie ; contenu quasi indistinguable de l'humain

2023 | Gemini (Google) : IA multimodale (texte, image, audio, vidéo, code) dès l'origine

Slide 30 : 2012–présent : individual modality learning ; 2020– : multimodal learning (hybridization). Slide 31 : « Pathways (Sparse) AI Model : un seul modèle qui généralise sur des millions de tâches » (Andrew Ng, 2020~). Slide 29 mentionne aussi l'Evolutionary AI (algorithmes inspirés de la sélection naturelle, pour l'optimisation).

## 10. XAI + LLM en imagerie médicale (slides 32–42)

- Cas : lumbar spinal stenosis (LSS) sur MRI. Modèle de l'équipe du cours : accuracy = 95,60 % (hybrid explainable federated-based Vision Transformer, breast cancer via risk factors, Scientific Reports 2025).

- Évaluation quantitative et qualitative avec trois explications visuelles : (1) saliency maps, (2) SHAP values, (3) LIME features.

- Black-box AI classique = seulement le grading LSS ; XAI ajoute des explications visuelles et textuelles.

- Sorties XAI : grading, interprétation textuelle, heatmaps Grad-CAM sur des coupes axiales : IVD (intervertebral disc), PE (posterior element), TS (thecal sac), AAP (area between anterior and posterior), foreground.

- Vision : un framework CAD intégrant computer vision + interprétabilité textuelle, multi-tâches, sorties simultanées. « XAI + Text Reasoning ».

- Revue citée : Artificial Intelligence Review 58(8), 2025 — WoS, SCIE, Q1, Top 4 %, IF 2023 = 10,7, IF 2024 = 13,9.

- Compiling XAI with LLM : Visual XAI + Textual XAI. BiomedGPT (mai 2023, Zhang et al.) : generalist biomedical generative pre-trained transformer pour vision, langage et tâches multimodales. Gemini Med (« Advancing Multimodal Medical Capabilities of Gemini », mai 2024). BiomedParse (Microsoft, mai 2024). Question posée par les slides : human-expert performance ?

- Conclusion : « LLMs in Medical Imaging: Bridging Vision and Language ».

## 11. Erreurs / incohérences apparentes dans les slides

- « CONTENET » (slide 2) et ordre du sommaire (4 avant 2) ; « VNN » (slide 3) ; « DARBA » pour DARPA (slide 28) ; label « foreground (BG) » (slide 35) alors que BG désigne d'ordinaire le background.

- Les slides 3–8, 25–26 et 41 sont surtout des images : leur contenu (schémas Mamba, capacités et familles de LLM) n'est pas disponible.
