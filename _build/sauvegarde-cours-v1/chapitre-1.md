title: Chapitre 1 — Introduction au Machine Learning
description: Définitions, scénarios d'apprentissage, tâches, schéma SLPOA, sur- et sous-apprentissage.
---
Le Machine Learning est un processus qui transforme une expérience (des données historiques) en expertise (un modèle optimal capable de prédire). On ne programme pas la règle de décision : on la fait apprendre à partir d’exemples.

### 1.1 Deux exemples motivants

**Crédit bancaire.** Une banque veut un logiciel qui, à partir de l’historique de ses clients, prend une des trois décisions suivantes :

| Décision | Type de tâche | Sortie du modèle |
| --- | --- | --- |
| Accorder ou refuser le crédit | Classification binaire | y ∈ {−1, +1} (un séparateur) |
| Montant du crédit à allouer | Régression | y ∈ ℝ (une fonction) |
| Probabilité d’accorder le crédit | Distribution de probabilité (régression logistique) | P(accord / client) ∈ \[0, 1\] |

Les features d’un client mélangent des variables qualitatives (emploi actuel, historique de crédit, objet du crédit) et numériques (durée en mois, âge, nombre de crédits en cours, montant). La tâche probabiliste se justifie car deux clients aux informations identiques peuvent recevoir des décisions différentes : l’étiquette est alors aléatoire (loi binomiale).

**Reconnaissance de chiffres manuscrits.** Il s’agit d’une classification multi-classe : y ∈ {0, 1, …, 9}. Chaque image de 18 × 18 pixels donne un vecteur de d = 324 features (une par pixel).

### 1.2 Conditions d’utilisation du Machine Learning

Recourir au ML n’a de sens que si trois conditions sont réunies :

1. **Un modèle existe** : il y a une corrélation entre entrées et sorties, même si on ne connaît pas cette relation.
2. **La modélisation mathématique est impossible** : pas de solution analytique au problème.
3. **Des données existent** : on dispose d’exemples qui représentent le modèle (condition suffisante).

### 1.3 Scénarios d’apprentissage

| Scénario | Forme des données | Principe | Tâches typiques | Exemple |
| --- | --- | --- | --- | --- |
| Supervisé (et semi-supervisé) | (entrées, sorties correctes) = (xi, yi) | Apprendre à partir de données étiquetées | Classification, régression, ranking | Accord de crédit |
| Non supervisé | (entrées) = xi ∈ ℝ^d | Apprendre à partir de données non étiquetées | Partitionnement (clustering), réduction de dimension | Segmentation de clientèle |
| Par renforcement | (entrée, quelques sorties, récompense de chaque sortie) | Apprendre en interagissant avec l’environnement et en observant le résultat des actions | Classification ou régression quand les données d’entraînement sont insuffisantes | Apprentissage d’un enfant |

### 1.4 Modes de réception des données

- **Réception active** : la machine choisit elle-même les données dont elle a besoin.
- **Réception passive** : l’utilisateur fournit les données. Deux variantes :
  - **hors ligne (offline)** : toutes les données sont présentées d’un seul coup (batch) ;
  - **en ligne (online)** : les données arrivent de façon incrémentale, une par une.

Le cours se place dans le cadre **SLPOA** : *Supervised Learning, Passive, Offline Algorithm*.

### 1.5 Features et étiquettes

Chaque exemple s’écrit xi = (xi^1, …, xi^d), où xi^j est la j-ème feature. Une feature est soit **quantitative** (un réel), soit **qualitative** (image, chaîne de caractères…). L’étiquette yi détermine la tâche :

- yi ∈ ℝ : **régression** ; yi ∈ \[0, 1\] : **ranking** (probabilité) ;
- yi ∈ {−1, +1} ou {1, …, p} : **classification** (binaire ou multi-classe).

### 1.6 Le schéma général SLPOA

Le processus d’apprentissage suit toujours les mêmes étapes :

1. Des entrées xi sont générées par une distribution inconnue D, puis étiquetées par une fonction cible inconnue f : yi = f(xi).
2. Après prétraitement (sélection et extraction de features), les M données sont séparées en un échantillon d’apprentissage S (m exemples) et un échantillon de test S\_test (M − m exemples).
3. **Apprentissage** : l’algorithme A\_α cherche dans l’ensemble d’hypothèses H celle qui minimise l’erreur empirique. On mesure ainsi la *capacité d’approximation* du modèle.
4. **Test** : on évalue h\_S sur S\_test pour estimer l’erreur de généralisation, donc la *capacité de généralisation*. L’objectif final est h\_S ≈ f.

L’hypothèse retenue est :

```latex
A_\alpha(S) = h_S \in \arg\min_{h \in H} L_S(h)
```

L’erreur empirique s’écrit, en classification puis en régression :

```latex
L_S(h) = \frac{1}{m}\sum_{i=1}^{m} \mathbb{1}_{[h(x_i) \neq y_i]} \qquad L_S(h) = \frac{1}{m}\sum_{i=1}^{m} \big(h(x_i) - y_i\big)^2
```

L’erreur de généralisation est une probabilité sous D, qu’on estime par l’erreur sur l’échantillon de test :

```latex
L_{D,f}(h_S) = \mathbb{P}_{x \sim D}\big[h_S(x) \neq f(x)\big] \approx L_{test}(h_S) = \frac{1}{M-m}\sum_{i=m+1}^{M} \ell\big(h_S(x_i), y_i\big)
```

Analogie : L\_S correspond aux exercices de TD et de TP, L\_D à l’examen final.

### 1.7 Panorama des modèles

**Régression.** La régression linéaire cherche h(x) = Σ\_{i=0..d} wi·xi, avec w\_opt = argmin\_{w ∈ ℝ^{d+1}} L\_S(w). La régression polynomiale (non linéaire) sur une seule variable cherche h(x) = Σ\_{j=0..k} wj·x^j, avec w ∈ ℝ^{k+1}. Parmi les modèles non linéaires : SVR (notion de marge) et MLP, un réseau de neurones qui combine de nombreuses fonctions non linéaires.

**Classification.** Le choix dépend de la séparabilité des données :

| Données | Sans bruit | Avec bruit |
| --- | --- | --- |
| Linéairement séparables | Perceptron (PLA), Hard SVM (meilleur séparateur) | Adaline (Widrow-Hoff), Perceptron Pocket, Soft SVM |
| Non linéairement séparables | Transformation non linéaire + modèle linéaire | Modèles non linéaires (MLP) |

### 1.8 Surapprentissage et sous-apprentissage

- **Surapprentissage (overfitting)** : L\_D(h\_S) ≫ L\_S(h\_S). Le modèle colle aux données d’apprentissage mais généralise mal (faible capacité de généralisation).
- **Sous-apprentissage (underfitting)** : L\_S(h\_S) est grand. Le modèle n’arrive même pas à approcher les données d’apprentissage (faible capacité d’approximation).

Deux remèdes sont étudiés au chapitre 7 : la **régularisation** (imposer une contrainte au modèle contre le surapprentissage) et la **validation / validation croisée** (sélectionner le meilleur modèle ou les meilleurs hyperparamètres).

### 1.9 Les questions auxquelles le cours répond

| Question | Outil théorique |
| --- | --- |
| Qu’est-ce qu’apprendre ? | Apprentissage PAC |
| Comment une machine apprend-elle ? | ERM |
| Les données sont-elles apprenables ? Combien en faut-il ? | Convergence uniforme |
| Comment l’apprentissage peut-il échouer ? | Théorème No-Free-Lunch |
| Comment mesurer la complexité d’un modèle ? | Dimension VC, covering number |
| Le modèle apprend-il bien ? | Compromis biais / variance |
| Comment améliorer l’apprentissage ? | Régularisation, validation, validation croisée |


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 1 ([lire dans le PDF du livre, p. 19](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=19)).
