title: Chapitre 6 — Apprentissage non uniforme
description: Apprentissage non uniforme, SRM, MDL, rasoir d'Occam, consistance.
---
L’apprentissage non uniforme (NUL) autorise la taille d’échantillon à dépendre de l’hypothèse à laquelle on se compare. Il permet d’apprendre des classes de dimension VC infinie, comme l’ensemble de tous les classifieurs polynomiaux, grâce à l’algorithme SRM et à son cas particulier MDL.

Objectifs du chapitre :

- définir l’apprentissage non uniforme et montrer qu’il relâche strictement l’apprentissage APAC ;
- caractériser les classes non uniformément apprenables et donner une condition suffisante ;
- introduire un nouveau paradigme, la minimisation du risque structurel (SRM) ;
- introduire MDL, la version de SRM pour les classes dénombrables ;
- introduire la consistance, une notion d’apprentissage encore plus faible.

### 6.1 Limite de l’apprentissage APAC

Dans la définition APAC, la borne min\_{h∈H} L\_D(h) + ε et la complexité d’échantillon m\_H(ε, δ) sont **uniformes** : identiques pour toutes les hypothèses de H, simples ou complexes.

### 6.2 Apprentissage non uniforme (NUL)

**Définition ((ε, δ)-compétitivité).** h est (ε, δ)-compétitive avec h′ si :

```latex
\mathbb{P}_{S \sim D^m}\big[L_D(h) \le L_D(h') + \varepsilon\big] \ge 1 - \delta
```

En PAC, on cherche une erreur absolue faible (L\_D(h\_S) ≤ ε). En APAC, on cherche une erreur proche de la meilleure de H. Dans les deux cas, la taille d’échantillon dépend seulement de ε et δ. En NUL, on autorise m\_H(ε, δ) → m\_H(ε, δ, h) : la taille dépend de l’hypothèse h avec laquelle on est en compétition.

**Définition (NUL).** H est non uniformément apprenable s’il existe un algorithme A\_α et une fonction m\_H^NUL : (0, 1)² × H → ℕ tels que, pour tous ε, δ ∈ (0, 1), tout h ∈ H et toute distribution D, si m ≥ m\_H^NUL(ε, δ, h) :

```latex
\mathbb{P}_{S \sim D^m}\big[L_D(h_S) \le L_D(h) + \varepsilon\big] \ge 1 - \delta
```

**Lemme.** Si H est APAC-apprenable, alors H est non uniformément apprenable. En effet, L\_D(h\_S) ≤ min\_{h’∈H} L\_D(h’) + ε ≤ L\_D(h) + ε pour tout h ∈ H.

**Théorème 1 (caractérisation).** Une classe H de classifieurs binaires est non uniformément apprenable si et seulement si elle est une union dénombrable de classes APAC-apprenables :

```latex
H = \bigcup_{n \in \mathbb{N}} H_n, \quad \text{chaque } H_n \text{ APAC-apprenable (c.-à-d. } d_{VC}(H_n) < \infty)
```

**Théorème 2 (condition suffisante).** Si H = ∪\_{n∈ℕ} H\_n et que chaque H\_n a la propriété de convergence uniforme, alors H est non uniformément apprenable.

**Exemple : NUL n’implique pas APAC.** Sur X = ℝ, soit H\_n la classe des classifieurs h(x) = sign(p(x)), où p est un polynôme de degré n, et H = ∪ H\_n l’ensemble de tous les classifieurs polynomiaux. On a d\_VC(H\_n) = n + 1, mais d\_VC(H) = ∞. H n’est donc pas APAC-apprenable, mais il est non uniformément apprenable par le théorème 2.

### 6.3 Minimisation du risque structurel (SRM)

Jusqu’ici, la connaissance a priori se traduisait par le choix d’une classe H. SRM l’exprime autrement : on écrit H = ∪\_{n∈ℕ} H\_n et on attribue à chaque sous-classe un **poids** w(n) qui traduit notre préférence pour elle. ERM n’est plus adapté dans ce contexte.

**Fonction de précision.** Pour une taille m fixée, ε\_n(m, δ) est le plus petit écart garanti entre erreur empirique et erreur réelle dans H\_n :

```latex
\varepsilon_n(m, \delta) = \min\{\varepsilon \in (0,1) : m_{H_n}^{CU}(\varepsilon, \delta) \le m\}
```

Avec probabilité au moins 1 − δ : pour tout h ∈ H\_n, |L\_D(h) − L\_S(h)| ≤ ε\_n(m, δ).

**Fonction de poids.** w : ℕ → \[0, 1\] telle que Σ\_{n=1}^∞ w(n) ≤ 1. Elle reflète l’importance donnée à chaque classe, ou une mesure de sa complexité.

**Théorème (borne de généralisation non uniforme).** Pour tout δ et toute D, avec probabilité au moins 1 − δ sur S ~ D^m, simultanément pour tout n et tout h ∈ H\_n :

```latex
|L_D(h) - L_S(h)| \le \varepsilon_n\big(m, w(n)\cdot\delta\big)
```

En notant n(h) = min{n : h ∈ H\_n} l’indice de la première classe contenant h, on obtient pour tout h ∈ H :

```latex
L_D(h) \le L_S(h) + \varepsilon_{n(h)}\big(m, w(n(h))\cdot\delta\big) = L_S^{NU}(h)
```

**Algorithme SRM.**

- *Connaissance a priori* : H = ∪ H\_n, chaque H\_n ayant la convergence uniforme de complexité m\_{H\_n}^CU ; une fonction de poids w avec Σ w(n) ≤ 1.
- *Entrées* : un échantillon S ~ D^m et un paramètre de confiance δ.
- *Sortie* :

```latex
h_S \in \arg\min_{h \in H}\Big[L_S(h) + \varepsilon_{n(h)}\big(m, w(n(h))\cdot\delta\big)\Big] = \arg\min_{h \in H} L_S^{NU}(h)
```

SRM réalise donc explicitement le compromis biais / variance : il minimise l’erreur empirique *plus* une pénalité de complexité.

**Théorème (NUL par SRM).** Avec w(n) = 6/(π²n²), H est non uniformément apprenable par la règle SRM, avec :

```latex
m_H^{NUL}(\varepsilon, \delta, h) \le m_{H_{n(h)}}^{CU}\left(\frac{\varepsilon}{2}, \frac{6\delta}{(\pi\, n(h))^2}\right)
```

**Théorème (NFL pour NUL).** Pour tout domaine X infini, la classe de toutes les fonctions binaires sur X n’est pas une union dénombrable de classes de dimension VC finie. Elle n’est donc pas non uniformément apprenable. Chaque classifieur reste toutefois apprenable individuellement, par ERM sur la classe qui ne contient que lui.

**Coût de NUL par rapport à APAC.** La connaissance a priori de NUL est plus faible, et cela se paie en données. En classification binaire avec d\_VC(H\_n) = n, on a m\_{H\_n}^CU(ε, δ) = C·(n + ln(1/δ))/ε², et le surcoût est :

```latex
m_H^{NUL}(\varepsilon, \delta, h) - m_{H_n}^{UC}(\varepsilon/2, \delta) \le 4C\,\frac{2\ln(2n)}{\varepsilon^2}
```

Le surcoût ne croît que logarithmiquement avec l’indice n de la classe.

**Cas d’une classe dénombrable.** Si H est dénombrable, on l’écrit comme une union de singletons : H = ∪\_{n∈ℕ} {h\_n}. Par Hoeffding, chaque singleton a la convergence uniforme avec m^CU(ε, δ) = ln(2/δ)/(2ε²), d’où ε\_n(m, δ) = √(ln(2/δ)/(2m)). La règle SRM devient :

```latex
\arg\min_{h \in H}\left[L_S(h) + \sqrt{\frac{-\ln w(h) + \ln(2/\delta)}{2m}}\right]
```

### 6.4 Longueur de description minimale (MDL)

MDL définit les poids à partir de la **longueur de description** des hypothèses.

**Description.** On fixe un alphabet fini Σ, ici Σ = {0, 1}. Une chaîne est une suite finie de symboles, par exemple σ = (0, 1, 1, 1, 0) de longueur |σ| = 5. Σ\* désigne l’ensemble des chaînes de longueur finie.

**Langage de description.** Une fonction d : H → Σ\* qui associe à chaque hypothèse h sa description d(h), de longueur notée |h|.

**Langage sans préfixe (prefix-free).** Pour h ≠ h′, d(h) n’est jamais un préfixe de d(h′). Contre-exemple : si d(h) = (0, 1, 1) et d(h′) = (0, 1, 1, 1, 0, 0, 0), alors d(h) est un préfixe de d(h′), ce qui est interdit.

**Inégalité de Kraft.** Si 𝒮 ⊆ {0, 1}\* est un ensemble de chaînes sans préfixe :

```latex
\sum_{\sigma \in \mathcal{S}} \frac{1}{2^{|\sigma|}} \le 1
```

Preuve : 1/2^|σ| est la probabilité d’obtenir σ en lançant une pièce équilibrée et en s’arrêtant dès qu’on lit un mot de 𝒮. Ces événements sont disjoints car aucun mot n’est préfixe d’un autre ; leur somme vaut donc au plus 1.

Tout langage sans préfixe fournit ainsi une fonction de poids valide : w(h) = 1/2^|h|, soit |h| = −log₂ w(h).

**Théorème (borne MDL).** Soit d un langage sans préfixe pour H. Pour tout m, tout δ > 0 et toute D, avec probabilité au moins 1 − δ sur S ~ D^m :

```latex
\forall h \in H, \quad L_D(h) \le L_S(h) + \sqrt{\frac{|h| + \ln(2/\delta)}{2m}} = MDL_S(h)
```

Preuve : on applique la règle SRM dénombrable avec w(h) = 1/2^|h|, en remarquant que −ln w(h) = |h|·ln 2 < |h|.

**Algorithme MDL.**

- *Connaissance a priori* : H dénombrable, décrite par un langage sans préfixe sur {0, 1} ; |h| est la longueur de la description de h.
- *Entrées* : un échantillon S ~ D^m et un paramètre de confiance δ.
- *Sortie* :

```latex
h_S \in \arg\min_{h \in H}\left[L_S(h) + \sqrt{\frac{|h| + \ln(2/\delta)}{2m}}\right] = \arg\min_{h \in H} MDL_S(h)
```

**ERM, SRM, MDL : quelle règle selon la classe ?**

| Situation | Règle | Critère minimisé |
| --- | --- | --- |
| d\_VC(H) < ∞ | ERM | L\_S(h), car l’écart L\_S − L\_D est contrôlé par ε(d\_VC, m, δ) |
| d\_VC(H) = ∞, mais H = ∪ H\_n avec d\_VC(H\_n) < ∞ | SRM | L\_S^NU(h) = L\_S(h) + ε\_{n(h)}(m, w(n(h))·δ) |
| H dénombrable, décrite par un langage sans préfixe | MDL | MDL\_S(h) = L\_S(h) + √((\|h\| + ln(2/δ))/(2m)) |

### 6.5 Le rasoir d’Occam

Guillaume d’Ockham est un logicien anglais du XIVe siècle.

**Principe.** Une explication courte (une hypothèse de faible longueur de description) tend à être plus valide qu’une explication longue.

La borne MDL en donne une justification formelle : si deux hypothèses h et h′ ont la même erreur sur S, mais que |h′| est bien plus petit que |h|, alors la borne sur l’erreur de généralisation de h′ est bien meilleure que celle de h.

### 6.6 Consistance

**Définition.** Soit Z un domaine, P un ensemble de distributions sur Z et H une classe d’hypothèses. Une règle d’apprentissage A\_α est **consistante** par rapport à H et P s’il existe m\_H^CON : (0, 1)² × H × P → ℕ telle que, pour tous ε, δ ∈ (0, 1), tout h ∈ H et toute D ∈ P, si m ≥ m\_H^CON(ε, δ, h, D), alors avec probabilité au moins 1 − δ sur S ~ D^m :

```latex
L_D\big(A_\alpha(S)\big) \le L_D(h) + \varepsilon
```

Si P est l’ensemble de toutes les distributions, A\_α est dite **universellement consistante**. NUL implique la consistance, mais la consistance n’implique pas NUL.

**Bilan : de quoi dépend la taille d’échantillon ?**

| Notion | Taille d’échantillon | Dépend de |
| --- | --- | --- |
| PAC, APAC, convergence uniforme | m\_H(ε, δ) | ε, δ |
| Apprentissage non uniforme (NUL) | m\_H^NUL(ε, δ, h) | ε, δ et l’hypothèse h |
| Consistance | m\_H^CON(ε, δ, h, D) | ε, δ, h et la distribution D |

Plus la taille d’échantillon dépend de paramètres, plus la notion d’apprentissage est faible.


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 7 ([lire dans le PDF du livre, p. 83](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=83)).
