title: Chapitre 4 — Apprenabilité des classes d’hypothèses infinies
description: No-Free-Lunch, pulvérisation, dimension VC, lemme de Sauer, théorème fondamental.
---
En classification binaire, une classe H est apprenable (PAC ou APAC) si et seulement si sa dimension VC est finie. Ce chapitre répond à deux questions : existe-t-il un algorithme universel qui apprend tout sans connaissance a priori (non, c’est le théorème No-Free-Lunch) ? Et comment mesurer la complexité d’une classe infinie (dimension VC en classification, covering number en régression) ?

Rappel de la hiérarchie établie aux chapitres 2 et 3 : S ε-représentatif ⇒ H a la convergence uniforme ⇒ H est APAC-apprenable ⇒ H est PAC-apprenable. La finitude de H est une condition suffisante, mais pas nécessaire.

### 4.1 Outils : inégalité de Markov

**Inégalité de Markov.** Si Z est une variable aléatoire positive, alors pour tout a > 0 :

```latex
\mathbb{P}[Z \ge a] \le \frac{\mathbb{E}[Z]}{a}
```

**Lemme.** Si Z prend ses valeurs dans \[0, 1\] et E\[Z\] = μ, alors pour tout a ∈ \]0, 1\[ :

```latex
\mathbb{P}[Z > 1 - a] \ge \frac{\mu - (1 - a)}{a} \qquad \mathbb{P}[Z > a] \ge \frac{\mu - a}{1 - a}
```

Preuve : appliquer Markov à la variable positive Y = 1 − Z.

### 4.2 Le théorème No-Free-Lunch (NFL)

**Théorème.** Soit A un algorithme quelconque de classification binaire avec la perte 0-1 sur un domaine X, et m < |X|/2 une taille d’échantillon. Il existe une distribution D sur X × {0, 1} telle que :

1. il existe une fonction f : X → {0, 1} avec L\_D(f) = 0 (le problème est parfaitement apprenable par quelqu’un) ;
2. avec probabilité au moins 1/7 sur le choix de S ~ D^m, on a L\_D(A(S)) ≥ 1/8.

En particulier pour ERM : P\[L\_D(h\_S) ≥ 1/8\] ≥ 1/7.

**En termes simples.** Si |X| = n et H\_all est l’ensemble de tous les étiquetages possibles h : X → {0, 1}, alors apprendre H\_all avec ε = 1/8 et δ = 1/7 exige au moins n/2 exemples : il faut voir la moitié du domaine.

**Corollaire.** Si X est infini et H l’ensemble de toutes les fonctions de X dans {0, 1}, alors H n’est pas PAC-apprenable.

**Démonstration (par l’absurde).** Supposons H PAC-apprenable. Choisissons ε < 1/8 et δ < 1/7. Il existe alors un algorithme A et une taille m = m\_H(ε, δ) tels que, pour toute D réalisable, A renvoie avec probabilité au moins 1 − δ une hypothèse avec L\_D(A(S)) ≤ ε. Comme X est infini, on a bien m < |X|/2 : le théorème NFL fournit une distribution D pour laquelle, avec probabilité au moins 1/7 > δ, L\_D(A(S)) ≥ 1/8 > ε. Contradiction. ∎

**Leçon du NFL.**

- Quel que soit l’algorithme, il existe une distribution sur laquelle il échoue.
- Pour éviter ces mauvaises distributions, il faut une **connaissance a priori** sur la tâche.
- Cette connaissance se traduit par une **restriction de la classe d’hypothèses** : on travaille sur une classe H plus petite que l’ensemble de toutes les fonctions.

Questions ouvertes : qu’est-ce qui rend une classe PAC et une autre non ? Les classes infinies peuvent-elles être PAC ? Qu’est-ce qui détermine leur complexité d’échantillon ?

### 4.3 Deux classes infinies au comportement opposé

**Exemple 1 — seuils sur ℝ.** H\_seuil = {h\_a : a ∈ ℝ}, avec h\_a(x) = 1 si x < a, 0 sinon. Cette classe est infinie (a ∈ ℝ), et pourtant elle est PAC-apprenable par ERM avec :

```latex
m_{H_{seuil}}(\varepsilon, \delta) \le \left\lceil \frac{\ln(2/\delta)}{\varepsilon} \right\rceil
```

**Exemple 2 — ensembles finis.** H\_fini = {h\_A : A ⊂ ℝ, A fini}, avec h\_A(x) = 1 si x ∈ A, 0 sinon. Cette classe est infinie aussi, mais elle n’est pas PAC-apprenable.

La taille de H ne permet donc pas de distinguer les classes apprenables. Il faut une autre mesure : la dimension VC.

### 4.4 Pulvérisation (shattering)

**Restriction.** Soit H un ensemble de fonctions de X dans {0, 1} et C = {c1, …, c\_|C|} ⊂ X un ensemble fini. La restriction de H à C est l’ensemble des étiquetages de C réalisés par H :

```latex
H_C = \{(h(c_1), h(c_2), \dots, h(c_{|C|})) : h \in H\}
```

**Définition.** H pulvérise C si H\_C contient tous les étiquetages possibles de C, c’est-à-dire |H\_C| = 2^|C|.

| Exemple | Classe H | Ensemble C | Étiquetages obtenus | C pulvérisé ? |
| --- | --- | --- | --- | --- |
| 1 | Seuils h\_a(x) = 1\[x < a\] sur ℝ | {7, 8} | 3 sur 4 : (0,0), (1,0), (1,1) ; (0,1) est impossible | Non |
| 2 | Seuils sur ℝ | {7} | 2 sur 2 | Oui |
| 3 | Disques B(x, r) de ℝ² | 2 points | 4 sur 4 | Oui |
| 4a | Disques de ℝ² | 3 points non alignés | 8 sur 8 | Oui |
| 4b | Disques de ℝ² | 3 points alignés | 7 sur 8 : impossible de prendre les deux extrémités sans le milieu | Non |

### 4.5 Dimension de Vapnik-Chervonenkis

**Définition.** La dimension VC de H est la taille maximale d’un ensemble C ⊂ X pulvérisé par H :

```latex
d_{VC}(H) = \max\{|C| : C \subset X,\; |H_C| = 2^{|C|}\}
```

Si H pulvérise des ensembles de taille arbitrairement grande, d\_VC(H) = ∞.

**Méthode pour montrer que d\_VC(H) = d :**

1. exhiber un ensemble C de taille d pulvérisé par H ;
2. montrer qu’aucun ensemble de taille d + 1 n’est pulvérisé par H.

| Classe | Domaine | d\_VC | Justification |
| --- | --- | --- | --- |
| Seuils h\_a(x) = 1\[x < a\] | ℝ | 1 | Un point est pulvérisé ; pour c1 < c2, l’étiquetage (0, 1) est impossible |
| Intervalles h\_{a,b}(x) = 1\[x ∈ \[a, b\]\] | ℝ | 2 | Deux points sont pulvérisés ; pour c1 < c2 < c3, l’étiquetage (1, 0, 1) est impossible |
| Rectangles alignés sur les axes | ℝ² | 4 | Quatre points en losange sont pulvérisés ; pour 5 points, le rectangle englobant le point le plus à gauche, à droite, en haut et en bas contient forcément le cinquième |
| Disques | ℝ² | 3 | Trois points non alignés sont pulvérisés (exemple 4a) |
| Séparateurs linéaires (Perceptron) | ℝ^d | d + 1 | d = nombre de features |
| Ensembles finis h\_A | ℝ | ∞ | Tout ensemble fini C est pulvérisé : il suffit de prendre A égal au sous-ensemble à étiqueter 1 (par exemple 2⁴ = 16 étiquetages pour |

Les seuils et les ensembles finis sont deux classes infinies, mais d\_VC = 1 pour l’une et ∞ pour l’autre : la dimension VC distingue bien les classes infinies.

**Corollaire (NFL pour une classe pulvérisante).** Si H pulvérise un ensemble C de taille 2m, alors pour tout algorithme A et toute taille d’échantillon m, il existe une distribution D sur X × {0, 1} et une fonction h ∈ H avec L\_D(h) = 0, mais P\[L\_D(A(S)) ≥ 1/8\] ≥ 1/7.

**Théorème.** Si d\_VC(H) = ∞, alors H n’est pas PAC-apprenable. En effet, pour toute taille m, il existe un ensemble de taille 2m pulvérisé par H, et le corollaire s’applique.

Simulation : [testez la pulvérisation vous-même](../simulations/dimension-vc.html).

### 4.6 Fonction de croissance et lemme de Sauer

**Définition.** La fonction de croissance de H compte le nombre maximal d’étiquetages que H peut réaliser sur m points :

```latex
\tau_H(m) = \max_{C \subset X,\; |C| = m} |H_C|
```

- Pour tout H et tout m : τ\_H(m) ≤ 2^m.
- Si H pulvérise un ensemble de taille m : τ\_H(m) = 2^m.
- Si d\_VC(H) < m : τ\_H(m) < 2^m.

**Lemme de Sauer.** Si d\_VC(H) ≤ d < ∞, alors pour tout m :

```latex
\tau_H(m) \le \sum_{i=0}^{d} \binom{m}{i} \qquad \text{et, si } m > d + 1 : \quad \tau_H(m) \le \left(\frac{e\,m}{d}\right)^d
```

La croissance passe donc d’exponentielle (2^m) à polynomiale (m^d) dès que m dépasse la dimension VC. C’est ce qui rend l’apprentissage possible.

### 4.7 Borne de généralisation des classes infinies

**Théorème (borne VC).** Pour toute distribution D et tout δ ∈ (0, 1), avec probabilité au moins 1 − δ sur S ~ D^m :

```latex
\forall h \in H, \quad |L_D(h) - L_S(h)| \le \frac{4 + \sqrt{\ln\big(\tau_H(2m)\big)}}{\delta\sqrt{2m}}
```

Avec le lemme de Sauer, ln(τ\_H(2m)) ≤ d·ln(2em/d) : l’écart tend vers 0 quand m croît, donc H a la convergence uniforme dès que d\_VC(H) est finie.

### 4.8 Théorèmes fondamentaux de l’apprentissage

**Théorème 1 (caractérisation).** Soit H une classe de fonctions de X dans {0, 1}, avec la perte 0-1. Les propositions suivantes sont équivalentes :

1. H a la propriété de convergence uniforme ;
2. ERM est un apprenant APAC pour H ;
3. H est APAC-apprenable ;
4. H est PAC-apprenable ;
5. ERM est un apprenant PAC pour H ;
6. d\_VC(H) est finie.

La dimension VC caractérise donc entièrement l’apprentissage PAC en classification binaire.

**Théorème 2 (version quantitative).** Si d\_VC(H) = d < ∞, il existe deux constantes C1 et C2 telles que :

| Propriété | Complexité d’échantillon |
| --- | --- |
| Convergence uniforme | C1·(d + ln(1/δ))/ε² ≤ m\_H^CU(ε, δ) ≤ C2·(d + ln(1/δ))/ε² |
| APAC | C1·(d + ln(1/δ))/ε² ≤ m\_H^APAC(ε, δ) ≤ C2·(d + ln(1/δ))/ε² |
| PAC | C1·(d + ln(1/δ))/ε ≤ m\_H^PAC(ε, δ) ≤ C2·(d·ln(1/ε) + ln(1/δ))/ε |

La dimension VC joue pour les classes infinies le rôle que ln|H| jouait pour les classes finies.

### 4.9 Le cas de la régression : covering number

En régression, les hypothèses sont à valeurs réelles et la notion de pulvérisation ne s’applique pas directement. On mesure alors la complexité de H par son **covering number** : le nombre minimal de « boules » de rayon ε nécessaires pour recouvrir H. Il joue en régression le rôle de la dimension VC en classification.


---

**Pour approfondir :** *Understanding Machine Learning*, chapitres 5 et 6 ([lire dans le PDF du livre, p. 60](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=60)).
