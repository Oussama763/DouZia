title: Chapitre 2 — Cadre d’apprentissage : ERM, PAC et APAC
description: ERM, hypothèse de réalisabilité, borne de généralisation, modèles PAC et APAC.
---
Une classe d’hypothèses H finie est apprenable : si l’échantillon a une taille m ≥ ln(|H|/δ)/ε, l’algorithme ERM trouve, avec une probabilité d’au moins 1 − δ, une hypothèse d’erreur réelle au plus ε. Ce chapitre construit ce résultat puis le généralise.

### 2.1 Exemple fil rouge : le goût des tomates

On veut prédire si une tomate du marché est délicieuse ou non à partir de deux features : sa couleur (vert, jaune, orange, rouge, rouge foncé) et sa dureté (dure, molle). Chaque tomate est un point du plan couleur × dureté.

**Entrées de l’algorithme** : l’échantillon S = {(x1, y1), …, (xm, ym)}, dont les points xi sont tirés selon une distribution D et étiquetés par une fonction cible f ; l’ensemble des features X ; l’ensemble des étiquettes Y = {0, 1}.

**Sorties** : une hypothèse optimale h\_S : X → Y, et sa mesure d’erreur générale :

```latex
L_{D,f}(h_S) = \mathbb{P}_{x \sim D}\big[h_S(x) \neq f(x)\big]
```

Si L\_S(h\_S) ≈ 0, l’approximation est bonne. Si de plus L\_{D,f}(h\_S) ≈ 0 au test, la généralisation est bonne : il y a apprentissage.

### 2.2 L’algorithme ERM (Empirical Risk Minimization)

ERM choisit l’hypothèse qui minimise l’erreur empirique :

```latex
L_S(h) = \frac{|\{i \in [m] : h(x_i) \neq y_i\}|}{m} \qquad h_S \in \arg\min_{h} L_S(h)
```

**Piège : la mémorisation.** Considérons l’hypothèse h̄\_S qui renvoie yi si x = xi pour un xi de S, et 0 sinon. Elle vérifie L\_S(h̄\_S) = 0, donc ERM peut la choisir. Pourtant, si la moitié des tomates sont délicieuses, son erreur réelle vaut L\_D(h̄\_S) ≈ 1/2 ≫ L\_S(h̄\_S) = 0 : c’est du surapprentissage.

**Remède : restreindre la recherche.** On applique ERM sur une classe H choisie *avant* de voir les données, grâce à une connaissance a priori :

```latex
ERM_H(S) \in \arg\min_{h \in H} L_S(h)
```

Pour les tomates, on suppose que les tomates délicieuses forment un rectangle du plan couleur × dureté : H est la collection des rectangles (|H| = ∞). Restreindre H introduit un **biais inductif**.

### 2.3 Hypothèse de réalisabilité

**Définition.** Il existe h\* ∈ H telle que L\_{D,f}(h\*) = 0.

**Lemme.** Sous cette hypothèse, avec probabilité 1 on a L\_S(h\*) = 0 ; et toute hypothèse h\_S retournée par ERM\_H vérifie L\_S(h\_S) = 0.

### 2.4 Borne de généralisation pour H finie

**Théorème.** Soit H finie, δ ∈ (0, 1), ε > 0, et S un échantillon i.i.d. de taille m tiré selon D et étiqueté par f, sous l’hypothèse de réalisabilité. Alors la probabilité de tirer un « mauvais » échantillon est bornée :

```latex
D^m\big(\{S|_x : L_{D,f}(h_S) > \varepsilon\}\big) \le |H|\, e^{-\varepsilon m}
```

Par complémentaire, si cette probabilité est au plus δ, alors P\[L\_{D,f}(h\_S) ≤ ε\] ≥ 1 − δ.

**Démonstration.** Deux outils : l’inégalité de Boole, D(A ∪ B) ≤ D(A) + D(B), et l’indépendance, D(A ∩ B) = D(A)·D(B).

1. On appelle *mauvaise hypothèse* une h telle que L\_{D,f}(h) > ε. Soit H\_B l’ensemble des mauvaises hypothèses.
2. On appelle *échantillon trompeur* un S qui fait paraître parfaite une mauvaise hypothèse : M = {S|*x : ∃ h ∈ H\_B, L\_S(h) = 0}. Par réalisabilité, L\_S(h\_S) = 0, donc un échantillon qui conduit à un mauvais h\_S est forcément trompeur. On peut écrire M = ∪*{h ∈ H\_B} {S|\_x : L\_S(h) = 0}.
3. Par l’inégalité de Boole :

```latex
D^m\big(\{S|_x : L_{D,f}(h_S) > \varepsilon\}\big) \le D^m(M) \le \sum_{h \in H_B} D^m\big(\{S|_x : L_S(h) = 0\}\big)
```

4. Fixons h ∈ H\_B. L’événement L\_S(h) = 0 signifie h(xi) = f(xi) pour tout i. Les points étant tirés indépendamment, et chacun étant bien classé avec probabilité 1 − L\_{D,f}(h) ≤ 1 − ε :

```latex
D^m\big(\{S|_x : L_S(h) = 0\}\big) = \prod_{i=1}^{m} D\big(\{x_i : h(x_i) = f(x_i)\}\big) \le (1-\varepsilon)^m \le e^{-\varepsilon m}
```

5. En sommant sur H\_B : la probabilité est au plus |H\_B|·e^{−εm} ≤ |H|·e^{−εm}. ∎

**Interprétation.** Chaque mauvaise hypothèse correspond à une « zone » d’échantillons trompeurs. L’union de ces zones est au plus la somme de leurs aires, chacune au plus e^{−εm}. Plus m est grand, plus ces zones rétrécissent : il faut collecter le plus de données d’apprentissage possible.

**Corollaire (taille d’échantillon suffisante).** Il suffit d’imposer |H|·e^{−εm} ≤ δ, soit :

```latex
m \ge \frac{\ln(|H|/\delta)}{\varepsilon}
```

Alors, pour toute distribution D et toute f réalisable, avec probabilité au moins 1 − δ, toute hypothèse h\_S choisie par ERM\_H vérifie L\_{D,f}(h\_S) ≤ ε. Inversement, avec m fixé, on peut calculer ε à partir de δ, ou δ à partir de ε.

### 2.5 Le modèle PAC (Probably Approximately Correct)

**Définition.** H est PAC-apprenable s’il existe une fonction m\_H : (0, 1)² → ℕ et un algorithme A\_α tels que, pour tous ε, δ ∈ (0, 1), toute distribution D sur X et toute fonction f réalisable dans H : si A\_α reçoit m ≥ m\_H(ε, δ) exemples i.i.d., il renvoie, avec probabilité au moins 1 − δ, une hypothèse h\_S telle que L\_{D,f}(h\_S) ≤ ε.

```latex
\mathbb{P}_{S \sim D^m}\big[L_{D,f}(h_S) > \varepsilon\big] \le \delta
```

Les deux paramètres donnent son nom au modèle :

- **ε, précision** : distance tolérée entre h\_S et f (*Approximately Correct*) ;
- **δ, confiance** : probabilité d’échec de l’algorithme (*Probably*).

La fonction m\_H(ε, δ) est la **complexité d’échantillon** : le nombre minimal de données pour atteindre la précision ε avec la confiance 1 − δ.

**Corollaire.** Toute classe finie est PAC-apprenable par ERM, avec :

```latex
m_H^{PAC}(\varepsilon, \delta) \le \left\lceil \frac{\ln(|H|/\delta)}{\varepsilon} \right\rceil
```

### 2.6 Le modèle général : PAC agnostique (APAC)

Le cadre PAC repose sur deux hypothèses fortes, que l’on relâche :

- **Existence de f** : en réalité l’étiquette n’est pas toujours déterministe (deux clients identiques, deux décisions). La réalisabilité n’est plus garantie.
- **Appartenance de f à H** : on ne suppose plus f ∈ H.

D devient donc une **distribution jointe** sur X × Y, qui se décompose en une loi marginale D\_x des entrées et une loi conditionnelle D((x, y) | x) des étiquettes.

Les erreurs se réécrivent :

```latex
L_D(h) = \mathbb{P}_{(x,y) \sim D}\big[h(x) \neq y\big] \qquad L_S(h) = \frac{|\{i : h(x_i) \neq y_i\}|}{m}
```

**Hypothèse optimale de Bayes.** Pour une distribution D sur X × {0, 1}, le meilleur prédicteur possible est :

```latex
f_D(x) = \begin{cases} 1 & \text{si } \mathbb{P}[y = 1 \mid x] \ge 1/2 \\ 0 & \text{sinon} \end{cases}
```

Il est inaccessible à l’algorithme, car il exige de connaître D.

**Définition (APAC).** H est agnostiquement PAC-apprenable s’il existe m\_H : (0, 1)² → ℕ et un algorithme A\_α tels que, pour tous ε, δ et toute distribution D sur X × Y, avec m ≥ m\_H(ε, δ) exemples i.i.d., on obtient avec probabilité au moins 1 − δ :

```latex
L_D(h_S) \le \min_{h \in H} L_D(h) + \varepsilon
```

On ne demande plus une erreur absolue faible, mais une erreur proche de celle de la meilleure hypothèse de H.

### 2.7 Forme générale de l’erreur

Soit une fonction de coût ℓ : H × Z → ℝ+, avec Z = X × Y. On définit :

```latex
L_D(h) = \mathbb{E}_{z \sim D}\big[\ell(h, z)\big] \qquad L_S(h) = \frac{1}{m}\sum_{i=1}^{m} \ell(h, z_i)
```

| Tâche | Fonction de coût |
| --- | --- |
| Classification (binaire ou multi-classe) | Perte 0-1 : ℓ(h, (x, y)) = 0 si h(x) = y, 1 sinon |
| Régression | Perte quadratique : ℓ(h, (x, y)) = (h(x) − y)² |


---

**Pour approfondir :** *Understanding Machine Learning*, chapitres 2 et 3 ([lire dans le PDF du livre, p. 33](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=33)).
