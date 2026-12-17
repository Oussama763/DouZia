title: Chapitre 2 — Cadre d’apprentissage : ERM, PAC et APAC
description: ERM, hypothèse de réalisabilité, borne de généralisation des classes finies, modèles PAC et PAC agnostique, classifieur de Bayes.
---
Objectif du chapitre : démontrer qu'une classe **finie** $H$ est apprenable. Plus précisément, dans le cas réalisable, si $m \ge \ln(|H|/\delta)/\varepsilon$, alors avec probabilité au moins $1 - \delta$ toute sortie de $\mathrm{ERM}_H$ a un risque au plus $\varepsilon$. On en tire les définitions des modèles PAC et PAC agnostique.

### 2.1 Exemple fil rouge et cadre déterministe

On veut prédire si une tomate est délicieuse ($y = 1$) ou non ($y = 0$) à partir de sa couleur et de sa dureté : $x \in \mathcal{X} \subseteq \mathbb{R}^2$.

Dans ce chapitre, jusqu'à la section 2.6, on se place dans le **cadre déterministe** : il existe une fonction cible $f : \mathcal{X} \to \{0, 1\}$ inconnue, les entrées $x_1, \dots, x_m$ sont i.i.d. de loi $D$ sur $\mathcal{X}$, et $y_i = f(x_i)$. La perte est la perte 0-1.

<div class="box def" markdown="1">
**Définition 2.1 (risque dans le cadre déterministe).** Pour $h : \mathcal{X} \to \{0, 1\}$,
$$L_{D,f}(h) = \mathbb{P}_{x \sim D}\big(h(x) \neq f(x)\big) = D\big(\{x \in \mathcal{X} : h(x) \neq f(x)\}\big),$$
et, pour $S = ((x_1, f(x_1)), \dots, (x_m, f(x_m)))$,
$$L_S(h) = \frac{1}{m}\,\mathrm{card}\{i \in [\![1, m]\!] : h(x_i) \neq f(x_i)\}.$$
</div>

### 2.2 ERM et le piège de la mémorisation

Sans restriction sur l'ensemble des hypothèses, minimiser $L_S$ ne suffit pas.

**Exemple 2.2 (mémorisation).** Soit $h_S$ définie par $h_S(x) = y_i$ si $x = x_i$ pour un $i$, et $h_S(x) = 0$ sinon. Alors $L_S(h_S) = 0$, donc $h_S$ est un minimiseur du risque empirique. Supposons $D$ diffuse (sans atome, par exemple à densité) et $D(\{f = 1\}) = 1/2$. L'ensemble fini $\{x_1, \dots, x_m\}$ est $D$-négligeable, donc $h_S = 0$ presque partout et
$$L_{D,f}(h_S) = D(\{f = 1\}) = \tfrac{1}{2}.$$
Le risque empirique est nul, le risque vaut $1/2$ : c'est le **surapprentissage**.

**Remède.** On fixe **avant** de voir les données une classe $H$ (connaissance a priori, ou **biais inductif**), et l'on applique $\mathrm{ERM}_H$ (définition 1.4). Pour les tomates, on peut supposer que les tomates délicieuses forment un rectangle du plan : $H$ est alors l'ensemble des indicatrices de rectangles.

### 2.3 Hypothèse de réalisabilité

<div class="box def" markdown="1">
**Définition 2.3 (réalisabilité).** Le couple $(D, f)$ est **réalisable** par $H$ s'il existe $h^\star \in H$ telle que $L_{D,f}(h^\star) = 0$.
</div>

<div class="box thm" markdown="1">
**Lemme 2.4.** Sous l'hypothèse de réalisabilité, presque sûrement $L_S(h^\star) = 0$, et donc toute sortie $h_S$ de $\mathrm{ERM}_H$ vérifie $L_S(h_S) = 0$.
</div>

*Démonstration.* Notons $B = \{x : h^\star(x) \neq f(x)\}$, de sorte que $D(B) = 0$. On a $L_S(h^\star) > 0$ si et seulement s'il existe $i$ tel que $x_i \in B$. Par sous-additivité,
$$\mathbb{P}\big(L_S(h^\star) > 0\big) \le \sum_{i=1}^{m} \mathbb{P}(x_i \in B) = m\,D(B) = 0.$$
Enfin, $0 \le L_S(h_S) \le L_S(h^\star)$ par définition de ERM, d'où $L_S(h_S) = 0$ presque sûrement. $\blacksquare$

### 2.4 Borne de généralisation pour une classe finie

On utilisera deux outils élémentaires :

- **sous-additivité** : pour des événements $A_1, \dots, A_n$, $\mathbb{P}\big(\bigcup_k A_k\big) \le \sum_k \mathbb{P}(A_k)$ ;
- **inégalité de convexité** : pour tout $t \in \mathbb{R}$, $1 - t \le e^{-t}$ (la fonction $\exp$ est convexe, donc au-dessus de sa tangente en $0$).

<div class="box thm" markdown="1">
**Théorème 2.5.** Soient $H$ une classe **finie**, $(D, f)$ réalisable par $H$, $\varepsilon \in \,]0, 1[$ et $m \ge 1$. Alors, pour toute sortie $h_S$ de $\mathrm{ERM}_H$,
$$\mathbb{P}_{S \sim D^m}\big(L_{D,f}(h_S) > \varepsilon\big) \le |H|\,e^{-\varepsilon m}.$$
</div>

*Démonstration.* Notons $H_B = \{h \in H : L_{D,f}(h) > \varepsilon\}$ l'ensemble des « mauvaises » hypothèses, et
$$M = \big\{S : \exists h \in H_B,\ L_S(h) = 0\big\} = \bigcup_{h \in H_B} \{S : L_S(h) = 0\}$$
l'ensemble des échantillons « trompeurs ».

*Étape 1 : inclusion.* D'après le lemme 2.4, presque sûrement $L_S(h_S) = 0$. Si de plus $L_{D,f}(h_S) > \varepsilon$, alors $h_S \in H_B$ et $L_S(h_S) = 0$, donc $S \in M$. Ainsi, à un événement négligeable près, $\{L_{D,f}(h_S) > \varepsilon\} \subseteq M$, et par sous-additivité
$$\mathbb{P}\big(L_{D,f}(h_S) > \varepsilon\big) \le \mathbb{P}(M) \le \sum_{h \in H_B} \mathbb{P}\big(L_S(h) = 0\big).$$

*Étape 2 : une mauvaise hypothèse.* Fixons $h \in H_B$. L'événement $L_S(h) = 0$ s'écrit $\bigcap_{i=1}^m \{h(x_i) = f(x_i)\}$. Les $x_i$ étant indépendants de loi $D$,
$$\mathbb{P}\big(L_S(h) = 0\big) = \prod_{i=1}^{m} \mathbb{P}\big(h(x_i) = f(x_i)\big) = \big(1 - L_{D,f}(h)\big)^m \le (1 - \varepsilon)^m \le e^{-\varepsilon m}.$$

*Étape 3 : conclusion.* En sommant, $\mathbb{P}\big(L_{D,f}(h_S) > \varepsilon\big) \le |H_B|\,e^{-\varepsilon m} \le |H|\,e^{-\varepsilon m}$. $\blacksquare$

<div class="box thm" markdown="1">
**Corollaire 2.6 (taille d'échantillon suffisante).** Soient $H$ finie, $\varepsilon, \delta \in \,]0, 1[$ et
$$m \ge \frac{\ln(|H|/\delta)}{\varepsilon}.$$
Alors, pour toute loi $D$ et toute cible $f$ telles que $(D, f)$ soit réalisable par $H$, avec probabilité au moins $1 - \delta$ sur $S \sim D^m$, toute sortie de $\mathrm{ERM}_H$ vérifie $L_{D,f}(h_S) \le \varepsilon$.
</div>

*Démonstration.* La condition sur $m$ équivaut à $|H|\,e^{-\varepsilon m} \le \delta$ ; on conclut par le théorème 2.5 en passant au complémentaire. $\blacksquare$

**Remarque 2.7.** À $m$ fixé, on peut aussi exprimer la précision en fonction de la confiance : avec probabilité au moins $1 - \delta$, $L_{D,f}(h_S) \le \dfrac{\ln(|H|/\delta)}{m}$. La dépendance en $|H|$ n'est que **logarithmique**.

### 2.5 Le modèle PAC

<div class="box def" markdown="1">
**Définition 2.8 (apprenabilité PAC).** Une classe $H$ de fonctions de $\mathcal{X}$ dans $\{0, 1\}$ est **PAC-apprenable** s'il existe une fonction $m_H : \,]0, 1[^2 \to \mathbb{N}$ et un algorithme $A$ vérifiant : pour tous $\varepsilon, \delta \in \,]0, 1[$, toute loi $D$ sur $\mathcal{X}$ et toute $f : \mathcal{X} \to \{0, 1\}$ telle que $(D, f)$ soit réalisable par $H$, et tout $m \ge m_H(\varepsilon, \delta)$,
$$\mathbb{P}_{S \sim D^m}\big(L_{D,f}(A(S)) \le \varepsilon\big) \ge 1 - \delta.$$
La plus petite fonction $m_H$ qui convient est la **complexité d'échantillon** de $H$, notée $m_H^{PAC}$.
</div>

- $\varepsilon$ est le paramètre de **précision** (*Approximately Correct*) ;
- $\delta$ est le paramètre de **confiance** (*Probably*) : la probabilité d'échec tolérée.

L'ordre des quantificateurs est essentiel : $m_H(\varepsilon, \delta)$ ne dépend **ni de $D$ ni de $f$**.

<div class="box thm" markdown="1">
**Corollaire 2.9.** Toute classe finie est PAC-apprenable par $\mathrm{ERM}_H$, et
$$m_H^{PAC}(\varepsilon, \delta) \le \left\lceil \frac{\ln(|H|/\delta)}{\varepsilon} \right\rceil.$$
</div>

*Démonstration.* C'est le corollaire 2.6, l'entier $\lceil \ln(|H|/\delta)/\varepsilon \rceil$ étant le plus petit entier qui vérifie la condition. $\blacksquare$

### 2.6 Le modèle PAC agnostique (APAC)

Le modèle PAC repose sur deux hypothèses fortes : l'étiquette est une fonction déterministe $f$ de l'entrée, et $f$ est réalisée par $H$. On les abandonne : $D$ est désormais une loi sur $\mathcal{Z} = \mathcal{X} \times \{0, 1\}$, et
$$L_D(h) = \mathbb{P}_{(x,y) \sim D}\big(h(x) \neq y\big), \qquad L_S(h) = \frac{1}{m}\,\mathrm{card}\{i : h(x_i) \neq y_i\}.$$

**Le classifieur de Bayes.** Notons $\eta(x) = \mathbb{P}(y = 1 \mid x)$ et
$$f_D(x) = \begin{cases} 1 & \text{si } \eta(x) \ge 1/2, \\ 0 & \text{sinon.} \end{cases}$$

<div class="box thm" markdown="1">
**Proposition 2.10 (optimalité du classifieur de Bayes).** Pour toute fonction $g : \mathcal{X} \to \{0, 1\}$, $L_D(f_D) \le L_D(g)$. Plus précisément,
$$L_D(g) - L_D(f_D) = \mathbb{E}_x\Big[\,|2\eta(x) - 1|\;\mathbf{1}_{g(x) \neq f_D(x)}\Big] \ge 0.$$
</div>

*Démonstration.* Conditionnellement à $x$, la probabilité d'erreur de $g$ vaut $\mathbb{P}(y \neq g(x) \mid x) = \eta(x)$ si $g(x) = 0$ et $1 - \eta(x)$ si $g(x) = 1$. Si $g(x) = f_D(x)$, les deux classifieurs ont la même erreur conditionnelle. Sinon, la différence des erreurs conditionnelles est $|\eta(x) - (1 - \eta(x))| = |2\eta(x) - 1|$, avec le bon signe puisque $f_D$ choisit l'étiquette de plus grande probabilité conditionnelle. On intègre en $x$. $\blacksquare$

$f_D$ dépend de la loi $D$, inconnue : il n'est pas calculable par l'apprenant. On ne peut donc plus exiger un risque absolu petit ; on exige d'être proche de la meilleure hypothèse de $H$.

<div class="box def" markdown="1">
**Définition 2.11 (apprenabilité PAC agnostique).** Soient $\mathcal{Z}$ un domaine et $\ell$ une fonction de perte. Une classe $H$ est **agnostiquement PAC-apprenable** s'il existe $m_H : \,]0, 1[^2 \to \mathbb{N}$ et un algorithme $A$ tels que, pour tous $\varepsilon, \delta \in \,]0, 1[$, toute loi $D$ sur $\mathcal{Z}$ et tout $m \ge m_H(\varepsilon, \delta)$,
$$\mathbb{P}_{S \sim D^m}\Big(L_D(A(S)) \le \inf_{h \in H} L_D(h) + \varepsilon\Big) \ge 1 - \delta.$$
</div>

**Remarque 2.12.** Dans le cas réalisable, $\inf_{h \in H} L_D(h) = 0$ : la garantie APAC entraîne la garantie PAC. Toute classe APAC-apprenable est donc PAC-apprenable, avec $m_H^{PAC} \le m_H^{APAC}$.

### 2.7 Pertes générales

La définition 2.11 a un sens pour toute perte $\ell : H \times \mathcal{Z} \to \mathbb{R}_+$, avec (définition 1.2)
$$L_D(h) = \mathbb{E}_{z \sim D}\big[\ell(h, z)\big], \qquad L_S(h) = \frac{1}{m}\sum_{i=1}^{m} \ell(h, z_i).$$

| Tâche | Fonction de perte |
| --- | --- |
| Classification (binaire ou multi-classe) | perte 0-1 : $\ell(h, (x, y)) = \mathbf{1}_{h(x) \neq y}$ |
| Régression | perte quadratique : $\ell(h, (x, y)) = (h(x) - y)^2$ |

Le chapitre 3 montre que toute classe finie est APAC-apprenable pour toute perte bornée.


---

**Pour approfondir :** *Understanding Machine Learning*, chapitres 2 et 3 ([lire dans le PDF du livre, p. 33](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=33)).
