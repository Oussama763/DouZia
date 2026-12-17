title: Chapitre 6 — Apprentissage non uniforme
description: Apprentissage non uniforme (caractérisation démontrée), SRM, MDL, inégalité de Kraft, rasoir d'Occam, consistance.
---
Dans le modèle APAC, la taille d'échantillon $m_H(\varepsilon, \delta)$ est la même pour toutes les hypothèses de $H$, simples ou complexes. L'**apprentissage non uniforme** (NUL, *non-uniform learning*) autorise la taille d'échantillon à dépendre de l'hypothèse à laquelle on se compare. Il permet d'apprendre des classes de dimension VC infinie, comme l'ensemble de tous les classifieurs polynomiaux, grâce à la règle **SRM** et à son cas particulier **MDL**.

Dans ce chapitre, sauf mention contraire, la perte est à valeurs dans $[0, 1]$.

### 6.1 Définition

<div class="box def" markdown="1">
**Définition 6.1 (apprentissage non uniforme).** Une classe $H$ est **non uniformément apprenable** s'il existe un algorithme $A$ et une fonction $m_H^{NUL} : \,]0, 1[^2 \times H \to \mathbb{N}$ tels que, pour tous $\varepsilon, \delta \in \,]0, 1[$, toute $h \in H$, toute loi $D$ et tout $m \ge m_H^{NUL}(\varepsilon, \delta, h)$,
$$\mathbb{P}_{S \sim D^m}\big(L_D(A(S)) \le L_D(h) + \varepsilon\big) \ge 1 - \delta.$$
</div>

On compare ainsi $A(S)$ à **chaque** $h \in H$, avec une taille d'échantillon qui dépend de $h$. Une telle $A(S)$ est dite **$(\varepsilon, \delta)$-compétitive** avec $h$.

<div class="box thm" markdown="1">
**Proposition 6.2.** Toute classe APAC-apprenable est non uniformément apprenable.
</div>

*Démonstration.* Si $A$ est APAC pour $H$, avec probabilité au moins $1 - \delta$, $L_D(A(S)) \le \inf_{h' \in H} L_D(h') + \varepsilon \le L_D(h) + \varepsilon$ pour tout $h \in H$. On prend $m_H^{NUL}(\varepsilon, \delta, h) = m_H^{APAC}(\varepsilon, \delta)$. $\blacksquare$

La réciproque est fausse (exemple 6.9).

### 6.2 Borne de généralisation non uniforme

Soit $H = \bigcup_{n \ge 1} H_n$, où chaque $H_n$ a la propriété de convergence uniforme, de complexité $m_{H_n}^{CU}$.

<div class="box def" markdown="1">
**Définition 6.3.**

- La **fonction de précision** de $H_n$ est, pour $m \ge 1$ et $\delta \in \,]0, 1[$,
$$\varepsilon_n(m, \delta) = \min\big\{\varepsilon \in \,]0, 1[ : m_{H_n}^{CU}(\varepsilon, \delta) \le m\big\},$$
dont on suppose l'existence (c'est le cas pour les bornes explicites des chapitres 3 et 4). Par définition, si $S \sim D^m$, avec probabilité au moins $1 - \delta$, $|L_D(h) - L_S(h)| \le \varepsilon_n(m, \delta)$ pour tout $h \in H_n$.
- Une **fonction de poids** est une application $w : \mathbb{N}^* \to [0, 1]$ telle que $\sum_{n \ge 1} w(n) \le 1$.
- Pour $h \in H$, on note $n(h) = \min\{n : h \in H_n\}$.
</div>

<div class="box thm" markdown="1">
**Théorème 6.4.** Soit $w$ une fonction de poids. Pour toute loi $D$, tout $m \ge 1$ et tout $\delta \in \,]0, 1[$, avec probabilité au moins $1 - \delta$ sur $S \sim D^m$,
$$\forall n \ge 1,\ \forall h \in H_n, \quad |L_D(h) - L_S(h)| \le \varepsilon_n\big(m, w(n)\,\delta\big).$$
En particulier, sur le même événement, pour tout $h \in H$,
$$L_D(h) \le L_S(h) + \varepsilon_{n(h)}\big(m, w(n(h))\,\delta\big).$$
</div>

*Démonstration.* Pour $n$ tel que $w(n) > 0$, notons $\delta_n = w(n)\,\delta$ et $E_n$ l'événement « il existe $h \in H_n$ tel que $|L_D(h) - L_S(h)| > \varepsilon_n(m, \delta_n)$ ». Par définition de $\varepsilon_n$, $\mathbb{P}(E_n) \le \delta_n$. Par sous-additivité (dénombrable),
$$\mathbb{P}\Big(\bigcup_n E_n\Big) \le \sum_{n} \delta_n = \delta \sum_{n} w(n) \le \delta.$$
(Les $n$ tels que $w(n) = 0$ donnent une borne triviale, que l'on convient d'écrire $\varepsilon_n(m, 0) = 1$.) La seconde affirmation s'obtient en prenant $n = n(h)$. $\blacksquare$

### 6.3 Minimisation du risque structurel (SRM)

<div class="box def" markdown="1">
**Définition 6.5 (règle SRM).**

- *Connaissance a priori* : une décomposition $H = \bigcup_n H_n$ en classes ayant la convergence uniforme, et une fonction de poids $w$.
- *Entrée* : un échantillon $S \sim D^m$ et un paramètre de confiance $\delta$.
- *Sortie* :
$$h_S \in \underset{h \in H}{\arg\min}\Big[L_S(h) + \varepsilon_{n(h)}\big(m, w(n(h))\,\delta\big)\Big].$$
</div>

SRM minimise l'erreur empirique **plus une pénalité de complexité** : c'est le compromis approximation / estimation du chapitre 5 rendu explicite. (On suppose que le minimum existe.)

<div class="box thm" markdown="1">
**Théorème 6.6 (SRM est un apprenant non uniforme).** Avec les notations précédentes, $H$ est non uniformément apprenable par la règle SRM, avec
$$m_H^{NUL}(\varepsilon, \delta, h) \le m_{H_{n(h)}}^{CU}\big(\tfrac{\varepsilon}{2},\, w(n(h))\,\delta\big).$$
Avec $w(n) = \dfrac{6}{\pi^2 n^2}$ (qui convient car $\sum_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$), cela donne $m_H^{NUL}(\varepsilon, \delta, h) \le m_{H_{n(h)}}^{CU}\left(\frac{\varepsilon}{2}, \frac{6\delta}{(\pi\,n(h))^2}\right)$.
</div>

*Démonstration.* Soient $h \in H$, $n = n(h)$ et $m \ge m_{H_n}^{CU}\big(\frac{\varepsilon}{2}, w(n)\delta\big)$. Par définition de $\varepsilon_n$, on a $\varepsilon_n(m, w(n)\delta) \le \frac{\varepsilon}{2}$. Plaçons-nous sur l'événement du théorème 6.4, de probabilité au moins $1 - \delta$. On a
$$\begin{aligned} L_D(h_S) &\le L_S(h_S) + \varepsilon_{n(h_S)}\big(m, w(n(h_S))\delta\big) \\ &\le L_S(h) + \varepsilon_{n}\big(m, w(n)\delta\big) \\ &\le L_S(h) + \tfrac{\varepsilon}{2} \\ &\le L_D(h) + \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2}. \end{aligned}$$
La première inégalité est le théorème 6.4 appliqué à $h_S$ ; la deuxième, la définition de SRM ; la quatrième, le théorème 6.4 appliqué à $h \in H_n$. $\blacksquare$

<div class="box thm" markdown="1">
**Théorème 6.7 (caractérisation).** En classification binaire, $H$ est non uniformément apprenable si et seulement si $H$ est une réunion dénombrable de classes de dimension VC finie.
</div>

*Démonstration.* ($\Leftarrow$) Chaque $H_n$, de dimension VC finie, a la convergence uniforme (théorème 4.14) : on applique le théorème 6.6.

($\Rightarrow$) Soit $A$ un algorithme non uniforme pour $H$. Posons $H_n = \big\{h \in H : m_H^{NUL}(\frac{1}{9}, \frac{1}{8}, h) \le n\big\}$. Alors $H = \bigcup_n H_n$. Supposons par l'absurde que $H_n$ pulvérise un ensemble de cardinal $2n$. Le corollaire 4.9, appliqué à $H_n$ et à des échantillons de taille $n$, fournit $D$ et $h \in H_n$ avec $L_D(h) = 0$ et $\mathbb{P}\big(L_D(A(S)) \ge \frac{1}{8}\big) \ge \frac{1}{7}$. Mais $n \ge m_H^{NUL}(\frac{1}{9}, \frac{1}{8}, h)$ impose $\mathbb{P}\big(L_D(A(S)) > \frac{1}{9}\big) \le \frac{1}{8} < \frac{1}{7}$. Contradiction : $H_n$ ne pulvérise aucun ensemble de cardinal $2n$, donc $d_{VC}(H_n) < 2n$. $\blacksquare$

<div class="box thm" markdown="1">
**Proposition 6.8 (No-Free-Lunch non uniforme).** Si $\mathcal{X}$ est infini, la classe $H_{\mathrm{all}}$ de toutes les fonctions de $\mathcal{X}$ dans $\{0, 1\}$ n'est pas non uniformément apprenable.
</div>

*Démonstration.* D'après le théorème 6.7, il suffit de montrer que $H_{\mathrm{all}}$ n'est pas une réunion $\bigcup_n H_n$ avec $d_n = d_{VC}(H_n) < \infty$. Supposons le contraire. $\mathcal{X}$ étant infini, on peut choisir des parties finies $C_1, C_2, \dots$ deux à deux disjointes, avec $|C_n| = d_n + 1$. Comme $H_n$ ne pulvérise pas $C_n$, il existe un étiquetage $g_n$ de $C_n$ qu'aucun élément de $H_n$ ne réalise. Soit $f \in H_{\mathrm{all}}$ égale à $g_n$ sur chaque $C_n$ et à $0$ ailleurs. Il existe $N$ tel que $f \in H_N$ ; alors $f$ réalise $g_N$ sur $C_N$ : contradiction. $\blacksquare$

**Exemple 6.9 (NUL n'implique pas APAC).** Sur $\mathcal{X} = \mathbb{R}$, soit $H_n$ la classe des classifieurs $x \mapsto \mathbf{1}_{p(x) \ge 0}$ avec $p$ polynôme de degré au plus $n$, et $H = \bigcup_n H_n$. On a $d_{VC}(H_n) = n + 1$ (exercice : tout ensemble de $n + 1$ points est pulvérisé par interpolation de Lagrange, et un polynôme de degré $\le n$ change de signe au plus $n$ fois). Donc $d_{VC}(H) = +\infty$ : $H$ n'est pas APAC-apprenable (théorème 4.14), mais il est non uniformément apprenable (théorème 6.7).

**Le coût de la non-uniformité.** En classification binaire, supposons $d_{VC}(H_n) = n$ et $m_{H_n}^{CU}(\varepsilon, \delta) = C\,\frac{n + \ln(1/\delta)}{\varepsilon^2}$ (théorème 4.15). Avec $w(n) = \frac{6}{\pi^2 n^2}$, le théorème 6.6 donne
$$m_H^{NUL}(\varepsilon, \delta, h) \le m_{H_n}^{CU}\left(\frac{\varepsilon}{2}, \frac{6\delta}{\pi^2 n^2}\right) = 4C\,\frac{n + \ln(1/\delta) + 2\ln\big(\pi n/\sqrt{6}\big)}{\varepsilon^2},$$
d'où, puisque $\pi/\sqrt{6} \le 2$,
$$m_H^{NUL}(\varepsilon, \delta, h) - m_{H_n}^{CU}\big(\tfrac{\varepsilon}{2}, \delta\big) \le 4C\,\frac{2\ln(2n)}{\varepsilon^2}.$$
Le surcoût ne croît que **logarithmiquement** avec l'indice $n$ de la classe.

### 6.4 Classes dénombrables

Soit $H = \{h_1, h_2, \dots\}$ dénombrable, écrite comme réunion de singletons $H_n = \{h_n\}$. D'après l'inégalité de Hoeffding (théorème 3.7), un singleton a la convergence uniforme avec $m^{CU}(\varepsilon, \delta) = \left\lceil \frac{\ln(2/\delta)}{2\varepsilon^2} \right\rceil$. Pour $m$ entier, $\lceil a \rceil \le m$ équivaut à $a \le m$ ; on en déduit
$$\varepsilon_n(m, \delta) = \sqrt{\frac{\ln(2/\delta)}{2m}}.$$
En notant $w(h_n) = w(n)$, la règle SRM devient
$$h_S \in \underset{h \in H}{\arg\min}\left[L_S(h) + \sqrt{\frac{-\ln w(h) + \ln(2/\delta)}{2m}}\right].$$

### 6.5 Longueur de description minimale (MDL)

Soit $\Sigma = \{0, 1\}$ et $\Sigma^\star$ l'ensemble des mots (suites finies) sur $\Sigma$ ; $|\sigma|$ désigne la longueur du mot $\sigma$.

<div class="box def" markdown="1">
**Définition 6.10.** Un **langage de description** de $H$ est une application $d : H \to \Sigma^\star$ ; on note $|h| = |d(h)|$. Il est **sans préfixe** si, pour $h \neq h'$, le mot $d(h)$ n'est pas un préfixe de $d(h')$.
</div>

Par exemple, $d(h) = 011$ et $d(h') = 0111000$ sont interdits simultanément.

<div class="box thm" markdown="1">
**Lemme 6.11 (inégalité de Kraft).** Si $\mathcal{S} \subseteq \Sigma^\star$ est un ensemble de mots sans préfixe, alors $\displaystyle\sum_{\sigma \in \mathcal{S}} 2^{-|\sigma|} \le 1$.
</div>

*Démonstration.* Soit $\mathcal{F}$ une partie finie de $\mathcal{S}$ et $L$ la plus grande longueur d'un mot de $\mathcal{F}$. Un mot $\sigma$ de longueur $|\sigma| \le L$ est préfixe d'exactement $2^{L - |\sigma|}$ mots de longueur $L$. Pour $\sigma \neq \sigma'$ dans $\mathcal{F}$, ces ensembles de mots sont disjoints : un mot ayant à la fois $\sigma$ et $\sigma'$ pour préfixes forcerait l'un d'eux à être préfixe de l'autre. Il y a $2^L$ mots de longueur $L$, donc $\sum_{\sigma \in \mathcal{F}} 2^{L - |\sigma|} \le 2^L$, soit $\sum_{\sigma \in \mathcal{F}} 2^{-|\sigma|} \le 1$. Une série à termes positifs dont toutes les sommes partielles finies sont majorées par $1$ a une somme majorée par $1$. $\blacksquare$

Tout langage sans préfixe fournit donc une fonction de poids : $w(h) = 2^{-|h|}$.

<div class="box thm" markdown="1">
**Théorème 6.12 (borne MDL).** Soit $d$ un langage de description sans préfixe de $H$. Pour toute loi $D$, tout $m \ge 1$ et tout $\delta \in \,]0, 1[$, avec probabilité au moins $1 - \delta$ sur $S \sim D^m$,
$$\forall h \in H, \quad L_D(h) \le L_S(h) + \sqrt{\frac{|h| + \ln(2/\delta)}{2m}}.$$
</div>

*Démonstration.* $H$ est dénombrable ($d$ est injective, car un mot est préfixe de lui-même, et $\Sigma^\star$ est dénombrable). On applique le théorème 6.4 avec les singletons et $w(h) = 2^{-|h|}$, licite par le lemme 6.11, en remarquant que $-\ln w(h) = |h|\ln 2 \le |h|$. $\blacksquare$

<div class="box def" markdown="1">
**Définition 6.13 (règle MDL).**
$$h_S \in \underset{h \in H}{\arg\min}\left[L_S(h) + \sqrt{\frac{|h| + \ln(2/\delta)}{2m}}\right].$$
</div>

| Situation | Règle | Critère minimisé |
| --- | --- | --- |
| $d_{VC}(H) < \infty$ | ERM | $L_S(h)$ |
| $H = \bigcup_n H_n$, $d_{VC}(H_n) < \infty$ | SRM | $L_S(h) + \varepsilon_{n(h)}\big(m, w(n(h))\delta\big)$ |
| $H$ décrite par un langage sans préfixe | MDL | $L_S(h) + \sqrt{(\vert h\vert + \ln(2/\delta))/(2m)}$ |

### 6.6 Le rasoir d'Occam

**Principe** (Guillaume d'Ockham, XIVe siècle) : entre deux explications, la plus courte est préférable.

Le théorème 6.12 en donne une justification quantitative : si deux hypothèses $h$ et $h'$ ont la même erreur empirique et $|h'| < |h|$, la garantie sur le risque de $h'$ est meilleure que celle sur le risque de $h$. Attention : il s'agit d'une comparaison de **bornes**, pas des risques eux-mêmes.

### 6.7 Consistance

<div class="box def" markdown="1">
**Définition 6.14.** Soit $\mathcal{P}$ un ensemble de lois sur $\mathcal{Z}$. Un algorithme $A$ est **consistant** relativement à $H$ et $\mathcal{P}$ s'il existe $m_H^{CON} : \,]0, 1[^2 \times H \times \mathcal{P} \to \mathbb{N}$ telle que, pour tous $\varepsilon, \delta \in \,]0, 1[$, toute $h \in H$, toute $D \in \mathcal{P}$ et tout $m \ge m_H^{CON}(\varepsilon, \delta, h, D)$,
$$\mathbb{P}_{S \sim D^m}\big(L_D(A(S)) \le L_D(h) + \varepsilon\big) \ge 1 - \delta.$$
Si $\mathcal{P}$ est l'ensemble de toutes les lois, $A$ est dit **universellement consistant**.
</div>

Tout algorithme non uniforme est universellement consistant (prendre $m_H^{CON}(\varepsilon, \delta, h, D) = m_H^{NUL}(\varepsilon, \delta, h)$). La réciproque est fausse (admis ; voir le livre, section 7.4).

| Notion | Taille d'échantillon | Dépend de |
| --- | --- | --- |
| PAC, APAC, convergence uniforme | $m_H(\varepsilon, \delta)$ | $\varepsilon$, $\delta$ |
| Apprentissage non uniforme | $m_H^{NUL}(\varepsilon, \delta, h)$ | $\varepsilon$, $\delta$, $h$ |
| Consistance | $m_H^{CON}(\varepsilon, \delta, h, D)$ | $\varepsilon$, $\delta$, $h$, $D$ |

Plus la taille d'échantillon dépend de paramètres, plus la notion d'apprentissage est **faible**.


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 7 ([lire dans le PDF du livre, p. 83](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=83)).
