title: Chapitre 4 — Apprenabilité des classes d’hypothèses infinies
description: Théorème No-Free-Lunch (preuve complète), pulvérisation, dimension VC, lemme de Sauer (preuve), théorème fondamental de l'apprentissage.
---
Dans tout ce chapitre, on se place en **classification binaire** : les hypothèses sont des fonctions de $\mathcal{X}$ dans $\{0, 1\}$ et la perte est la perte 0-1. Le résultat principal est le **théorème fondamental** : une classe $H$ est PAC-apprenable si et seulement si sa dimension VC est finie.

Rappel des implications déjà établies : convergence uniforme $\Rightarrow$ APAC par ERM (théorème 3.4) $\Rightarrow$ PAC (remarque 2.12). La finitude de $H$ est une condition suffisante de convergence uniforme (théorème 3.8), mais nous allons voir qu'elle n'est pas nécessaire.

### 4.1 Un outil : l'inégalité de Markov renversée

<div class="box thm" markdown="1">
**Lemme 4.1.** Soit $Z$ une variable aléatoire à valeurs dans $[0, 1]$, d'espérance $\mu$. Pour tout $a \in \,]0, 1[$,
$$\mathbb{P}(Z > 1 - a) \ge \frac{\mu - (1 - a)}{a}.$$
</div>

*Démonstration.* La variable $Y = 1 - Z$ est positive, d'espérance $1 - \mu$. Par l'inégalité de Markov (proposition 3.5),
$$\mathbb{P}(Z \le 1 - a) = \mathbb{P}(Y \ge a) \le \frac{1 - \mu}{a}, \quad \text{donc} \quad \mathbb{P}(Z > 1 - a) \ge 1 - \frac{1 - \mu}{a} = \frac{\mu - (1 - a)}{a}. \quad \blacksquare$$

### 4.2 Le théorème No-Free-Lunch

<div class="box thm" markdown="1">
**Théorème 4.2 (No-Free-Lunch).** Soient $A$ un algorithme quelconque de classification binaire et $m$ un entier tel que $\mathcal{X}$ contienne au moins $2m$ points. Il existe une loi $D$ sur $\mathcal{X} \times \{0, 1\}$ telle que :

1. il existe $f : \mathcal{X} \to \{0, 1\}$ avec $L_D(f) = 0$ ;
2. $\mathbb{P}_{S \sim D^m}\big(L_D(A(S)) \ge \frac{1}{8}\big) \ge \frac{1}{7}$.
</div>

Autrement dit, tout algorithme échoue sur au moins une tâche pourtant parfaitement apprenable par une autre méthode (par exemple, par ERM sur la classe $\{f\}$).

*Démonstration.* Soit $C \subseteq \mathcal{X}$ de cardinal $2m$. Il y a $T = 2^{2m}$ fonctions $f_1, \dots, f_T$ de $C$ dans $\{0, 1\}$. Pour chaque $i$, soit $D_i$ la loi uniforme sur $\{(x, f_i(x)) : x \in C\}$ :
$$D_i(\{(x, y)\}) = \begin{cases} \frac{1}{2m} & \text{si } x \in C \text{ et } y = f_i(x), \\ 0 & \text{sinon.} \end{cases}$$
En prolongeant $f_i$ arbitrairement à $\mathcal{X}$, on a $L_{D_i}(f_i) = 0$. Il suffit donc de montrer qu'il existe $i$ tel que $\mathbb{E}_{S \sim D_i^m}\big[L_{D_i}(A(S))\big] \ge \frac{1}{4}$. En effet, le lemme 4.1 appliqué à $Z = L_{D_i}(A(S)) \in [0, 1]$ avec $a = \frac{7}{8}$ donne alors
$$\mathbb{P}\big(L_{D_i}(A(S)) > \tfrac{1}{8}\big) \ge \frac{\frac{1}{4} - \frac{1}{8}}{\frac{7}{8}} = \frac{1}{7}.$$

*Étape 1 : moyennisation.* Notons $k = (2m)^m$ et $(x^{(j)})_{1 \le j \le k}$ les suites de $m$ points de $C$. Pour $j$ et $i$ fixés, notons $S_j^i$ l'échantillon $\big((x^{(j)}_1, f_i(x^{(j)}_1)), \dots, (x^{(j)}_m, f_i(x^{(j)}_m))\big)$. Sous $D_i^m$, la suite des entrées est uniforme sur les $k$ suites possibles, donc
$$\mathbb{E}_{S \sim D_i^m}\big[L_{D_i}(A(S))\big] = \frac{1}{k}\sum_{j=1}^{k} L_{D_i}\big(A(S_j^i)\big).$$
Un maximum majore une moyenne, et une moyenne majore un minimum :
$$\begin{aligned} \max_{i} \frac{1}{k}\sum_{j=1}^{k} L_{D_i}(A(S_j^i)) &\ge \frac{1}{T}\sum_{i=1}^{T}\frac{1}{k}\sum_{j=1}^{k} L_{D_i}(A(S_j^i)) \\ &= \frac{1}{k}\sum_{j=1}^{k}\frac{1}{T}\sum_{i=1}^{T} L_{D_i}(A(S_j^i)) \\ &\ge \min_{j} \frac{1}{T}\sum_{i=1}^{T} L_{D_i}(A(S_j^i)). \end{aligned}$$

*Étape 2 : points non vus.* Fixons $j$. Soient $v_1, \dots, v_p$ les points de $C$ qui n'apparaissent pas dans $x^{(j)}$. Comme $x^{(j)}$ compte $m$ termes, $p \ge m$. Pour toute $h : C \to \{0, 1\}$,
$$L_{D_i}(h) = \frac{1}{2m}\sum_{x \in C} \mathbf{1}_{h(x) \neq f_i(x)} \ge \frac{1}{2m}\sum_{r=1}^{p} \mathbf{1}_{h(v_r) \neq f_i(v_r)} \ge \frac{1}{2p}\sum_{r=1}^{p} \mathbf{1}_{h(v_r) \neq f_i(v_r)}.$$
Par suite,
$$\begin{aligned} \frac{1}{T}\sum_{i=1}^{T} L_{D_i}(A(S_j^i)) &\ge \frac{1}{2p}\sum_{r=1}^{p} \frac{1}{T}\sum_{i=1}^{T} \mathbf{1}_{A(S_j^i)(v_r) \neq f_i(v_r)} \\ &\ge \frac{1}{2}\min_{r} \frac{1}{T}\sum_{i=1}^{T} \mathbf{1}_{A(S_j^i)(v_r) \neq f_i(v_r)}. \end{aligned}$$

*Étape 3 : appariement.* Fixons $r$. Les $T$ fonctions se répartissent en $T/2$ paires $\{f_i, f_{i'}\}$ de fonctions qui ne diffèrent qu'au point $v_r$. Comme $v_r$ n'apparaît pas dans $x^{(j)}$, on a $S_j^i = S_j^{i'}$, donc $A(S_j^i) = A(S_j^{i'})$ ; et comme $f_i(v_r) \neq f_{i'}(v_r)$, exactement une des deux prédictions en $v_r$ est fausse :
$$\mathbf{1}_{A(S_j^i)(v_r) \neq f_i(v_r)} + \mathbf{1}_{A(S_j^{i'})(v_r) \neq f_{i'}(v_r)} = 1.$$
En sommant sur les paires, $\frac{1}{T}\sum_{i} \mathbf{1}_{A(S_j^i)(v_r) \neq f_i(v_r)} = \frac{1}{2}$.

Les étapes 1 à 3 donnent $\max_i \mathbb{E}_{S \sim D_i^m}\big[L_{D_i}(A(S))\big] \ge \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$, ce qui conclut. $\blacksquare$

<div class="box thm" markdown="1">
**Corollaire 4.3.** Si $\mathcal{X}$ est infini, la classe $H_{\mathrm{all}}$ de **toutes** les fonctions de $\mathcal{X}$ dans $\{0, 1\}$ n'est pas PAC-apprenable.
</div>

*Démonstration.* Par l'absurde, soient $A$ et $m_H$ comme dans la définition 2.8. Prenons $\varepsilon < \frac{1}{8}$, $\delta < \frac{1}{7}$ et $m = m_H(\varepsilon, \delta)$. Comme $\mathcal{X}$ est infini, il contient $2m$ points : le théorème 4.2 fournit $D$ et $f \in H_{\mathrm{all}}$ avec $L_D(f) = 0$ (donc $D$ réalisable par $H_{\mathrm{all}}$) et $\mathbb{P}\big(L_D(A(S)) \ge \frac{1}{8}\big) \ge \frac{1}{7}$. Or la définition 2.8 impose $\mathbb{P}\big(L_D(A(S)) > \varepsilon\big) \le \delta < \frac{1}{7}$, et $\{L_D(A(S)) \ge \frac{1}{8}\} \subseteq \{L_D(A(S)) > \varepsilon\}$. Contradiction. $\blacksquare$

**Leçon.** Aucun algorithme n'apprend tout : il faut une **connaissance a priori**, qui se traduit par la restriction à une classe $H$. Il reste à comprendre **quelles** restrictions rendent l'apprentissage possible.

### 4.3 Deux classes infinies au comportement opposé

<div class="box thm" markdown="1">
**Proposition 4.4 (seuils sur $\mathbb{R}$).** Soit $H_{\mathrm{seuil}} = \{h_a : a \in \mathbb{R}\}$ avec $h_a(x) = \mathbf{1}_{x < a}$. On suppose que la loi marginale $D_x$ n'a pas d'atome. Alors $H_{\mathrm{seuil}}$ est PAC-apprenable par ERM et
$$m^{PAC}_{H_{\mathrm{seuil}}}(\varepsilon, \delta) \le \left\lceil \frac{\ln(2/\delta)}{\varepsilon} \right\rceil.$$
</div>

*Démonstration.* Soit $a^\star$ tel que $L_D(h_{a^\star}) = 0$. La fonction de répartition de $D_x$ est continue ; par le théorème des valeurs intermédiaires, si $D_x(]-\infty, a^\star[) \ge \varepsilon$, il existe $a_0 < a^\star$ avec $D_x(]a_0, a^\star[) = \varepsilon$, et sinon on pose $a_0 = -\infty$. On définit de même $a_1 \ge a^\star$ avec $D_x(]a^\star, a_1[) = \varepsilon$, ou $a_1 = +\infty$.

Soient $b_0$ le plus grand $x_i$ étiqueté $1$ (ou $-\infty$) et $b_1$ le plus petit $x_i$ étiqueté $0$ (ou $+\infty$). Toute sortie d'ERM est un $h_b$ avec $b_0 < b \le b_1$, de risque $D_x$ de l'intervalle entre $b$ et $a^\star$. Si $b_0 \ge a_0$ et $b_1 \le a_1$, ce risque est au plus $\varepsilon$. Donc
$$\mathbb{P}\big(L_D(h_S) > \varepsilon\big) \le \mathbb{P}(b_0 < a_0) + \mathbb{P}(b_1 > a_1).$$
Si $a_0 = -\infty$, le premier terme est nul ; sinon, $b_0 < a_0$ signifie qu'aucun $x_i$ ne tombe dans $]a_0, a^\star[$, d'où $\mathbb{P}(b_0 < a_0) \le (1 - \varepsilon)^m \le e^{-\varepsilon m}$. De même pour le second terme. Ainsi $\mathbb{P}\big(L_D(h_S) > \varepsilon\big) \le 2e^{-\varepsilon m} \le \delta$ dès que $m \ge \ln(2/\delta)/\varepsilon$. $\blacksquare$

**Contre-exemple.** La classe $H_{\mathrm{fini}} = \{\mathbf{1}_A : A \subseteq \mathbb{R} \text{ fini}\}$ est infinie elle aussi, mais elle n'est pas PAC-apprenable (on le démontre au corollaire 4.10). Le cardinal de $H$ ne permet donc pas de distinguer les classes apprenables.

### 4.4 Restriction et pulvérisation

<div class="box def" markdown="1">
**Définition 4.5.** Soit $C = \{c_1, \dots, c_n\} \subseteq \mathcal{X}$ un ensemble fini.

- La **restriction** de $H$ à $C$ est l'ensemble des étiquetages de $C$ réalisés par $H$ :
$$H_C = \big\{(h(c_1), \dots, h(c_n)) : h \in H\big\} \subseteq \{0, 1\}^n.$$
- $H$ **pulvérise** $C$ si $H_C = \{0, 1\}^n$, c'est-à-dire si $|H_C| = 2^{n}$.
</div>

Par convention, toute classe non vide pulvérise l'ensemble vide.

| Classe $H$ | Ensemble $C$ | Étiquetages réalisés | Pulvérisé ? |
| --- | --- | --- | --- |
| Seuils $\mathbf{1}_{x < a}$ | $\{7\}$ | $2$ sur $2$ | oui |
| Seuils $\mathbf{1}_{x < a}$ | $\{7, 8\}$ | $3$ sur $4$ : l'étiquetage $(0, 1)$ est impossible | non |
| Disques de $\mathbb{R}^2$ | 3 points non alignés | $8$ sur $8$ | oui |
| Disques de $\mathbb{R}^2$ | 3 points alignés | $7$ sur $8$ : les deux extrémités sans le milieu est impossible (convexité) | non |

### 4.5 Dimension de Vapnik-Chervonenkis

<div class="box def" markdown="1">
**Définition 4.6.** La **dimension VC** de $H$ est
$$d_{VC}(H) = \sup\big\{|C| : C \subseteq \mathcal{X} \text{ fini, pulvérisé par } H\big\} \in \mathbb{N} \cup \{+\infty\}.$$
</div>

**Méthode.** Pour établir $d_{VC}(H) = d$, il faut et il suffit :

1. d'exhiber **un** ensemble de cardinal $d$ pulvérisé par $H$ ;
2. de montrer qu'**aucun** ensemble de cardinal $d + 1$ n'est pulvérisé (si $H$ pulvérise $C$, il pulvérise toute partie de $C$, donc aucun ensemble plus grand n'est alors pulvérisé).

<div class="box thm" markdown="1">
**Proposition 4.7 (exemples).**

1. Seuils sur $\mathbb{R}$ : $d_{VC} = 1$.
2. Intervalles $\mathbf{1}_{[a, b]}$ sur $\mathbb{R}$ : $d_{VC} = 2$.
3. Rectangles de $\mathbb{R}^2$ à côtés parallèles aux axes : $d_{VC} = 4$.
4. Ensembles finis $H_{\mathrm{fini}}$ : $d_{VC} = +\infty$.
</div>

*Démonstration.* 1. Un singleton est pulvérisé. Pour $c_1 < c_2$, l'étiquetage $(0, 1)$ exigerait $c_1 \ge a > c_2$ : impossible.

2. Deux points sont pulvérisés (choisir un intervalle contenant les points voulus). Pour $c_1 < c_2 < c_3$, l'étiquetage $(1, 0, 1)$ est impossible : un intervalle contenant $c_1$ et $c_3$ contient $[c_1, c_3] \ni c_2$.

3. Les quatre points $(\pm 1, 0), (0, \pm 1)$ sont pulvérisés : pour chaque partie $P$, le plus petit rectangle contenant $P$ ne contient aucun autre de ces points. Soit $C$ de cardinal $5$. Choisissons un point de $C$ d'abscisse minimale, un d'abscisse maximale, un d'ordonnée minimale et un d'ordonnée maximale : on obtient au plus $4$ points, donc il reste $c \in C$ non choisi. L'étiquetage qui vaut $1$ sur les points choisis et $0$ en $c$ est impossible : un rectangle contenant les points choisis contient le plus petit rectangle qui les contient, lequel contient $C$ tout entier, donc $c$.

4. Pour tout $C$ fini et toute partie $P \subseteq C$, la fonction $\mathbf{1}_P \in H_{\mathrm{fini}}$ réalise l'étiquetage voulu. $\blacksquare$

<div class="box thm" markdown="1">
**Proposition 4.8 (demi-espaces affines).** La classe des demi-espaces de $\mathbb{R}^d$, $\big\{x \mapsto \mathbf{1}_{\langle w, x\rangle + b > 0} : w \in \mathbb{R}^d, b \in \mathbb{R}\big\}$, a pour dimension VC $d + 1$.
</div>

*Démonstration.* *Minoration.* Soit $C = \{0, e_1, \dots, e_d\}$ où $(e_k)$ est la base canonique. Pour un étiquetage $(y_0, y_1, \dots, y_d)$, posons $b = y_0 - \frac{1}{2}$ et $w_k = y_k - y_0$. Alors $\langle w, 0\rangle + b = y_0 - \frac{1}{2}$ est $> 0$ si et seulement si $y_0 = 1$, et $\langle w, e_k\rangle + b = y_k - \frac{1}{2}$ est $> 0$ si et seulement si $y_k = 1$.

*Majoration (théorème de Radon).* Soient $x_1, \dots, x_{d+2} \in \mathbb{R}^d$. Les $d + 2$ vecteurs $(x_i, 1)$ de $\mathbb{R}^{d+1}$ sont liés : il existe $\lambda \neq 0$ avec $\sum_i \lambda_i x_i = 0$ et $\sum_i \lambda_i = 0$. Soient $I = \{i : \lambda_i > 0\}$ et $J$ son complémentaire ; $I \neq \varnothing$ car $\lambda \neq 0$ et $\sum \lambda_i = 0$. Avec $s = \sum_{i \in I} \lambda_i > 0$, le point
$$z = \sum_{i \in I} \frac{\lambda_i}{s}\, x_i = \sum_{j \in J} \frac{-\lambda_j}{s}\, x_j$$
est à la fois combinaison convexe des $x_i$, $i \in I$, et des $x_j$, $j \in J$. Supposons qu'un demi-espace étiquette $1$ les points de $I$ et $0$ ceux de $J$. Par linéarité, $\langle w, z\rangle + b = \sum_{I} \frac{\lambda_i}{s}\big(\langle w, x_i\rangle + b\big) > 0$, et de même $\langle w, z\rangle + b = \sum_{J} \frac{-\lambda_j}{s}\big(\langle w, x_j\rangle + b\big) \le 0$. Contradiction : aucun ensemble de $d + 2$ points n'est pulvérisé. $\blacksquare$

<div class="box thm" markdown="1">
**Corollaire 4.9 (No-Free-Lunch pour une classe qui pulvérise).** Si $H$ pulvérise un ensemble $C$ de cardinal $2m$, alors pour tout algorithme $A$ il existe une loi $D$ et $h \in H$ avec $L_D(h) = 0$ et $\mathbb{P}_{S \sim D^m}\big(L_D(A(S)) \ge \frac{1}{8}\big) \ge \frac{1}{7}$.
</div>

*Démonstration.* C'est la démonstration du théorème 4.2 : comme $H$ pulvérise $C$, chacune des fonctions $f_i : C \to \{0, 1\}$ est la restriction à $C$ d'un élément de $H$. $\blacksquare$

<div class="box thm" markdown="1">
**Corollaire 4.10.** Si $d_{VC}(H) = +\infty$, alors $H$ n'est pas PAC-apprenable. En particulier, $H_{\mathrm{fini}}$ n'est pas PAC-apprenable.
</div>

*Démonstration.* Pour tout $m$, $H$ pulvérise un ensemble de cardinal $2m$ ; on conclut comme au corollaire 4.3, à l'aide du corollaire 4.9. $\blacksquare$

Simulation : [testez la pulvérisation vous-même](../simulations/dimension-vc.html).

### 4.6 Fonction de croissance et lemme de Sauer

<div class="box def" markdown="1">
**Définition 4.11.** La **fonction de croissance** de $H$ est $\tau_H : \mathbb{N} \to \mathbb{N}$,
$$\tau_H(m) = \max\big\{|H_C| : C \subseteq \mathcal{X},\ |C| = m\big\}.$$
</div>

On a toujours $\tau_H(m) \le 2^m$, avec égalité si et seulement si $H$ pulvérise un ensemble de cardinal $m$, c'est-à-dire si $m \le d_{VC}(H)$.

<div class="box thm" markdown="1">
**Théorème 4.12 (lemme de Sauer-Shelah).** Si $d_{VC}(H) \le d < \infty$, alors pour tout $m \in \mathbb{N}$,
$$\tau_H(m) \le \sum_{i=0}^{d} \binom{m}{i}, \qquad \text{et, si } m \ge d \ge 1, \quad \tau_H(m) \le \left(\frac{e\,m}{d}\right)^{d}.$$
</div>

*Démonstration.* On montre plus fort : pour toute classe $H$ et tout ensemble fini $C$,
$$|H_C| \le \mathrm{card}\{B \subseteq C : H \text{ pulvérise } B\}. \qquad (\star)$$
Cela suffit : si $|C| = m$, les parties pulvérisées sont de cardinal au plus $d$, et il y a $\sum_{i=0}^{d} \binom{m}{i}$ parties de $C$ de cardinal au plus $d$.

On prouve $(\star)$ par récurrence sur $|C|$, pour toutes les classes simultanément. Si $|C| = 1$ : si $|H_C| = 1$, le membre de droite vaut au moins $1$ (l'ensemble vide est pulvérisé) ; si $|H_C| = 2$, $C$ et $\varnothing$ sont pulvérisés.

Supposons $(\star)$ vraie pour les ensembles de cardinal $n - 1$, et soit $C = \{c_1, \dots, c_n\}$, $C' = \{c_2, \dots, c_n\}$. Posons
$$Y_0 = \big\{(y_2, \dots, y_n) : (0, y_2, \dots, y_n) \in H_C \text{ ou } (1, y_2, \dots, y_n) \in H_C\big\},$$
$$Y_1 = \big\{(y_2, \dots, y_n) : (0, y_2, \dots, y_n) \in H_C \text{ et } (1, y_2, \dots, y_n) \in H_C\big\}.$$
En comptant les éléments de $H_C$ selon leurs $n - 1$ dernières coordonnées, $|H_C| = |Y_0| + |Y_1|$.

- $Y_0 = H_{C'}$, donc par hypothèse de récurrence $|Y_0| \le \mathrm{card}\{B \subseteq C' : H \text{ pulvérise } B\} = \mathrm{card}\{B \subseteq C : c_1 \notin B,\ H \text{ pulvérise } B\}$.
- Soit $H'$ l'ensemble des $h \in H$ pour lesquels il existe $h' \in H$ coïncidant avec $h$ sur $C'$ et différant de $h$ en $c_1$. Alors $Y_1 = H'_{C'}$. De plus, si $H'$ pulvérise $B \subseteq C'$, alors $H$ pulvérise $B \cup \{c_1\}$ (chaque étiquetage de $B$ est réalisé par un $h \in H'$, et son jumeau $h'$ permet de choisir librement la valeur en $c_1$). Par hypothèse de récurrence,
$$|Y_1| \le \mathrm{card}\{B \subseteq C' : H' \text{ pulvérise } B\} \le \mathrm{card}\{B \subseteq C : c_1 \in B,\ H \text{ pulvérise } B\}.$$

En sommant, on obtient $(\star)$ pour $C$.

*Majoration polynomiale.* Pour $m \ge d \ge 1$, on a $\frac{m}{d} \ge 1$, donc $\left(\frac{m}{d}\right)^{d} \ge \left(\frac{m}{d}\right)^{i}$ pour $i \le d$. Ainsi
$$\sum_{i=0}^{d} \binom{m}{i} \le \left(\frac{m}{d}\right)^{d}\sum_{i=0}^{m} \binom{m}{i}\left(\frac{d}{m}\right)^{i} = \left(\frac{m}{d}\right)^{d}\left(1 + \frac{d}{m}\right)^{m} \le \left(\frac{m}{d}\right)^{d} e^{d},$$
la dernière inégalité venant de $\ln(1 + t) \le t$. $\blacksquare$

La croissance de $\tau_H$ passe donc d'**exponentielle** ($2^m$) à **polynomiale** ($m^d$) au-delà de la dimension VC. C'est ce qui rend l'apprentissage possible.

### 4.7 Borne de généralisation des classes infinies

<div class="box thm" markdown="1">
**Théorème 4.13 (borne VC, admis).** Pour toute loi $D$, tout $m \ge 1$ et tout $\delta \in \,]0, 1[$, avec probabilité au moins $1 - \delta$ sur $S \sim D^m$,
$$\forall h \in H, \quad |L_D(h) - L_S(h)| \le \frac{4 + \sqrt{\ln \tau_H(2m)}}{\delta\sqrt{2m}}.$$
</div>

La démonstration (par symétrisation, voir le livre, théorème 6.11) dépasse le cadre de ce cours. Combinée au lemme de Sauer, elle donne, pour $m \ge d$, $\ln \tau_H(2m) \le d\ln(2em/d)$ : le majorant tend vers $0$ quand $m \to \infty$, puisque $\ln(m)/m \to 0$.

### 4.8 Théorème fondamental de l'apprentissage

<div class="box thm" markdown="1">
**Théorème 4.14 (théorème fondamental).** Soit $H$ une classe de fonctions de $\mathcal{X}$ dans $\{0, 1\}$, munie de la perte 0-1. Les assertions suivantes sont équivalentes :

1. $H$ a la propriété de convergence uniforme ;
2. $\mathrm{ERM}_H$ est un algorithme APAC pour $H$ ;
3. $H$ est agnostiquement PAC-apprenable ;
4. $H$ est PAC-apprenable ;
5. $\mathrm{ERM}_H$ est un algorithme PAC pour $H$ ;
6. $d_{VC}(H) < \infty$.
</div>

*Démonstration.* (1) $\Rightarrow$ (2) : théorème 3.4. (2) $\Rightarrow$ (3) et (5) $\Rightarrow$ (4) : par définition. (2) $\Rightarrow$ (5) et (3) $\Rightarrow$ (4) : remarque 2.12. (4) $\Rightarrow$ (6) : contraposée du corollaire 4.10.

(6) $\Rightarrow$ (1) : soient $d = d_{VC}(H)$ et $\varepsilon, \delta \in \,]0, 1[$. Si $d = 0$, $H$ réalise un seul étiquetage sur chaque point, donc contient une unique fonction, et le résultat découle du théorème 3.8. Si $d \ge 1$, le théorème 4.13 et le lemme de Sauer montrent que, pour $m \ge d$, $S$ est $\varepsilon_m$-représentatif avec probabilité au moins $1 - \delta$, où
$$\varepsilon_m = \frac{4 + \sqrt{d\ln(2em/d)}}{\delta\sqrt{2m}} \xrightarrow[m \to \infty]{} 0.$$
Il existe donc $m_0(\varepsilon, \delta)$, indépendant de $D$, tel que $\varepsilon_m \le \varepsilon$ pour tout $m \ge m_0$ ; c'est la convergence uniforme. $\blacksquare$

<div class="box thm" markdown="1">
**Théorème 4.15 (version quantitative, admis).** Si $d_{VC}(H) = d < \infty$, il existe des constantes absolues $C_1, C_2 > 0$ telles que, pour tous $\varepsilon, \delta \in \,]0, 1[$ :
$$C_1\,\frac{d + \ln(1/\delta)}{\varepsilon^2} \le m_H^{CU}(\varepsilon, \delta) \le C_2\,\frac{d + \ln(1/\delta)}{\varepsilon^2},$$
$$C_1\,\frac{d + \ln(1/\delta)}{\varepsilon^2} \le m_H^{APAC}(\varepsilon, \delta) \le C_2\,\frac{d + \ln(1/\delta)}{\varepsilon^2},$$
$$C_1\,\frac{d + \ln(1/\delta)}{\varepsilon} \le m_H^{PAC}(\varepsilon, \delta) \le C_2\,\frac{d\ln(1/\varepsilon) + \ln(1/\delta)}{\varepsilon}.$$
</div>

La dimension VC joue pour les classes infinies le rôle que $\ln|H|$ jouait pour les classes finies.

### 4.9 Le cas de la régression : nombres de recouvrement

En régression, les hypothèses sont à valeurs réelles et la pulvérisation n'a plus de sens. Pour une distance $\rho$ sur $H$, on mesure alors la complexité par le **nombre de recouvrement** $N(\varepsilon, H, \rho)$ : le nombre minimal de boules de rayon $\varepsilon$ nécessaires pour recouvrir $H$. Il joue en régression le rôle de la dimension VC (hors programme).


---

**Pour approfondir :** *Understanding Machine Learning*, chapitres 5 et 6 ([lire dans le PDF du livre, p. 60](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=60)).
