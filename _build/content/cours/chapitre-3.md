title: Chapitre 3 — Convergence uniforme
description: Échantillon ε-représentatif, convergence uniforme, inégalités de Markov et de Hoeffding (avec preuves), apprenabilité agnostique des classes finies.
---
Objectif du chapitre : montrer que toute classe finie $H$ est agnostiquement PAC-apprenable par ERM, pour toute perte à valeurs dans $[0, 1]$, avec
$$m_H^{APAC}(\varepsilon, \delta) \le \left\lceil \frac{2\ln(2|H|/\delta)}{\varepsilon^2} \right\rceil.$$
La preuve repose sur une idée : avec assez de données, $L_S(h)$ est proche de $L_D(h)$ **simultanément pour toutes** les hypothèses $h \in H$. La chaîne logique est :
$$S \text{ est } \tfrac{\varepsilon}{2}\text{-représentatif avec grande probabilité} \;\Longrightarrow\; \mathrm{ERM}_H \text{ est à } \varepsilon \text{ du meilleur de } H.$$

Dans tout le chapitre, $\mathcal{Z}$ est un domaine, $\ell : H \times \mathcal{Z} \to [0, 1]$ une perte bornée et $D$ une loi sur $\mathcal{Z}$.

### 3.1 Échantillons représentatifs

<div class="box def" markdown="1">
**Définition 3.1.** Soit $\varepsilon > 0$. Un échantillon $S$ est **$\varepsilon$-représentatif** (relativement à $H$, $\ell$ et $D$) si
$$\forall h \in H, \quad |L_S(h) - L_D(h)| \le \varepsilon.$$
</div>

<div class="box thm" markdown="1">
**Lemme 3.2.** Si $S$ est $\frac{\varepsilon}{2}$-représentatif, alors toute sortie $h_S$ de $\mathrm{ERM}_H$ vérifie
$$L_D(h_S) \le \inf_{h \in H} L_D(h) + \varepsilon.$$
</div>

*Démonstration.* Soit $h \in H$. On a successivement
$$L_D(h_S) \le L_S(h_S) + \tfrac{\varepsilon}{2} \le L_S(h) + \tfrac{\varepsilon}{2} \le L_D(h) + \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = L_D(h) + \varepsilon.$$
La première et la troisième inégalité traduisent la représentativité de $S$ (appliquée à $h_S \in H$ puis à $h$) ; la deuxième, le fait que $h_S$ minimise $L_S$ sur $H$. L'inégalité valant pour tout $h \in H$, on passe à la borne inférieure. $\blacksquare$

### 3.2 Propriété de convergence uniforme

<div class="box def" markdown="1">
**Définition 3.3.** La classe $H$ a la **propriété de convergence uniforme** (relativement à $\mathcal{Z}$ et $\ell$) s'il existe une fonction $m_H^{CU} : \,]0, 1[^2 \to \mathbb{N}$ telle que, pour tous $\varepsilon, \delta \in \,]0, 1[$, toute loi $D$ sur $\mathcal{Z}$ et tout $m \ge m_H^{CU}(\varepsilon, \delta)$,
$$\mathbb{P}_{S \sim D^m}\big(S \text{ est } \varepsilon\text{-représentatif}\big) \ge 1 - \delta.$$
</div>

« Uniforme » renvoie à deux uniformités : la garantie porte sur **toutes** les hypothèses $h \in H$ à la fois, et $m_H^{CU}$ ne dépend **pas de $D$**. Une telle classe est dite de **Glivenko-Cantelli**.

<div class="box thm" markdown="1">
**Théorème 3.4.** Si $H$ a la propriété de convergence uniforme, alors $H$ est agnostiquement PAC-apprenable par $\mathrm{ERM}_H$, et
$$m_H^{APAC}(\varepsilon, \delta) \le m_H^{CU}(\varepsilon/2, \delta).$$
</div>

*Démonstration.* Soit $m \ge m_H^{CU}(\varepsilon/2, \delta)$. Avec probabilité au moins $1 - \delta$, $S$ est $\frac{\varepsilon}{2}$-représentatif, et alors $L_D(h_S) \le \inf_H L_D + \varepsilon$ d'après le lemme 3.2. $\blacksquare$

Il reste à établir la convergence uniforme des classes finies. C'est l'objet des inégalités de concentration.

### 3.3 Inégalités de concentration

La loi des grands nombres affirme que la moyenne empirique de variables i.i.d. intégrables converge presque sûrement vers l'espérance, mais ne dit rien à $m$ fini. Les inégalités de concentration quantifient l'écart à $m$ fini.

<div class="box thm" markdown="1">
**Proposition 3.5 (inégalité de Markov).** Soit $Z$ une variable aléatoire positive et intégrable. Pour tout $a > 0$,
$$\mathbb{P}(Z \ge a) \le \frac{\mathbb{E}[Z]}{a}.$$
</div>

*Démonstration.* Comme $Z \ge 0$, on a $Z \ge a\,\mathbf{1}_{Z \ge a}$. On prend l'espérance (croissance et linéarité) : $\mathbb{E}[Z] \ge a\,\mathbb{P}(Z \ge a)$. $\blacksquare$

<div class="box thm" markdown="1">
**Lemme 3.6 (lemme de Hoeffding).** Soit $X$ une variable aléatoire à valeurs dans $[a, b]$, avec $a < b$, telle que $\mathbb{E}[X] = 0$. Pour tout $\lambda \in \mathbb{R}$,
$$\mathbb{E}\big[e^{\lambda X}\big] \le \exp\left(\frac{\lambda^2 (b - a)^2}{8}\right).$$
</div>

*Démonstration.* Si $a \ge 0$, alors $X \ge 0$ et $\mathbb{E}[X] = 0$ imposent $X = 0$ presque sûrement, et le résultat est immédiat ; de même si $b \le 0$. On suppose donc $a < 0 < b$.

*Étape 1 : convexité.* Pour $x \in [a, b]$, $x$ est le barycentre de $a$ et $b$ avec les poids $\frac{b - x}{b - a}$ et $\frac{x - a}{b - a}$. La fonction $x \mapsto e^{\lambda x}$ étant convexe,
$$e^{\lambda x} \le \frac{b - x}{b - a}\,e^{\lambda a} + \frac{x - a}{b - a}\,e^{\lambda b}.$$
On remplace $x$ par $X$ et on prend l'espérance ; comme $\mathbb{E}[X] = 0$ :
$$\mathbb{E}\big[e^{\lambda X}\big] \le \frac{b\,e^{\lambda a} - a\,e^{\lambda b}}{b - a}.$$

*Étape 2 : mise sous forme exponentielle.* Posons $p = \frac{-a}{b - a} \in \,]0, 1[$ et $u = \lambda(b - a)$. Un calcul direct donne
$$\frac{b\,e^{\lambda a} - a\,e^{\lambda b}}{b - a} = e^{-pu}\big(1 - p + p\,e^{u}\big) = e^{\varphi(u)}, \quad \text{où } \varphi(u) = -pu + \ln\big(1 - p + p\,e^u\big).$$

*Étape 3 : majoration de $\varphi$.* La fonction $\varphi$ est de classe $\mathcal{C}^2$ sur $\mathbb{R}$, avec $\varphi(0) = 0$ et
$$\varphi'(u) = -p + \frac{p\,e^u}{1 - p + p\,e^u}, \quad \text{donc } \varphi'(0) = 0, \qquad \varphi''(u) = t(u)\big(1 - t(u)\big) \text{ avec } t(u) = \frac{p\,e^u}{1 - p + p\,e^u} \in \,]0, 1[.$$
Comme $t(1 - t) \le \frac{1}{4}$ pour tout réel $t$, $\varphi'' \le \frac{1}{4}$. La formule de Taylor-Lagrange à l'ordre 2 en $0$ donne alors $\varphi(u) \le \frac{u^2}{8} = \frac{\lambda^2 (b - a)^2}{8}$. $\blacksquare$

<div class="box thm" markdown="1">
**Théorème 3.7 (inégalité de Hoeffding).** Soient $\theta_1, \dots, \theta_m$ des variables aléatoires indépendantes, de même espérance $\mu$, à valeurs dans $[a, b]$. Notons $\bar\theta = \frac{1}{m}\sum_{i=1}^{m} \theta_i$. Pour tout $\varepsilon > 0$,
$$\mathbb{P}\big(|\bar\theta - \mu| \ge \varepsilon\big) \le 2\exp\left(\frac{-2m\varepsilon^2}{(b - a)^2}\right).$$
</div>

*Démonstration (méthode de Chernoff).* Soit $\lambda > 0$. La fonction $t \mapsto e^{\lambda t}$ étant croissante et positive, l'inégalité de Markov donne
$$\mathbb{P}\big(\bar\theta - \mu \ge \varepsilon\big) = \mathbb{P}\Big(e^{\lambda(\bar\theta - \mu)} \ge e^{\lambda\varepsilon}\Big) \le e^{-\lambda\varepsilon}\,\mathbb{E}\Big[e^{\lambda(\bar\theta - \mu)}\Big].$$
Par indépendance, $\mathbb{E}\big[e^{\lambda(\bar\theta - \mu)}\big] = \prod_{i=1}^{m} \mathbb{E}\big[e^{\frac{\lambda}{m}(\theta_i - \mu)}\big]$. Chaque $\theta_i - \mu$ est centrée et à valeurs dans un intervalle de longueur $b - a$ ; le lemme 3.6 donne
$$\mathbb{P}\big(\bar\theta - \mu \ge \varepsilon\big) \le \exp\left(-\lambda\varepsilon + \frac{\lambda^2 (b - a)^2}{8m}\right).$$
Le trinôme en $\lambda$ est minimal pour $\lambda = \frac{4m\varepsilon}{(b - a)^2} > 0$, ce qui donne la borne $\exp\big(-2m\varepsilon^2/(b - a)^2\big)$. On applique le même raisonnement aux variables $-\theta_i$ pour majorer $\mathbb{P}(\bar\theta - \mu \le -\varepsilon)$, puis on somme les deux majorations. $\blacksquare$

La probabilité d'un écart supérieur à $\varepsilon$ décroît **exponentiellement** avec $m$.

Simulation : [vérifiez Hoeffding par l'expérience](../simulations/complexite-echantillon.html#hoeffding).

### 3.4 Les classes finies ont la convergence uniforme

<div class="box thm" markdown="1">
**Théorème 3.8.** Soient $H$ une classe finie et $\ell : H \times \mathcal{Z} \to [0, 1]$. Pour tous $\varepsilon > 0$ et $m \ge 1$,
$$\mathbb{P}_{S \sim D^m}\big(S \text{ n'est pas } \varepsilon\text{-représentatif}\big) \le 2|H|\,e^{-2m\varepsilon^2}.$$
Par conséquent, $H$ a la propriété de convergence uniforme et
$$m_H^{CU}(\varepsilon, \delta) \le \left\lceil \frac{\ln(2|H|/\delta)}{2\varepsilon^2} \right\rceil.$$
</div>

*Démonstration.* *Étape 1 : une hypothèse fixée.* Soit $h \in H$. Posons $\theta_i = \ell(h, z_i)$. Les $\theta_i$ sont i.i.d., à valeurs dans $[0, 1]$, d'espérance $L_D(h)$, et $L_S(h) = \bar\theta$. Le théorème 3.7 avec $b - a = 1$ donne
$$\mathbb{P}\big(|L_S(h) - L_D(h)| > \varepsilon\big) \le 2e^{-2m\varepsilon^2}.$$

*Étape 2 : toutes les hypothèses.* $S$ n'est pas $\varepsilon$-représentatif si et seulement si l'une des hypothèses s'écarte de plus de $\varepsilon$ :
$$\{S \text{ non } \varepsilon\text{-représentatif}\} = \bigcup_{h \in H} \big\{|L_S(h) - L_D(h)| > \varepsilon\big\}.$$
Par sous-additivité et par l'étape 1, la probabilité de cet événement est au plus $\sum_{h \in H} 2e^{-2m\varepsilon^2} = 2|H|\,e^{-2m\varepsilon^2}$.

*Étape 3 : taille d'échantillon.* Pour $\delta \in \,]0, 1[$, on a $2|H|\,e^{-2m\varepsilon^2} \le \delta$ si et seulement si $m \ge \frac{\ln(2|H|/\delta)}{2\varepsilon^2}$. $\blacksquare$

**Remarque 3.9.** La sous-additivité est ici l'outil clé, et la raison pour laquelle on se limite à $H$ finie : pour $H$ infinie, la somme diverge. Le chapitre 4 remplace $|H|$ par une mesure de complexité adaptée, la dimension VC.

### 3.5 Bilan

<div class="box thm" markdown="1">
**Corollaire 3.10.** Toute classe finie $H$ est agnostiquement PAC-apprenable par $\mathrm{ERM}_H$ pour toute perte à valeurs dans $[0, 1]$, et
$$m_H^{APAC}(\varepsilon, \delta) \le m_H^{CU}(\varepsilon/2, \delta) \le \left\lceil \frac{2\ln(2|H|/\delta)}{\varepsilon^2} \right\rceil.$$
</div>

*Démonstration.* Théorèmes 3.4 et 3.8, en remplaçant $\varepsilon$ par $\varepsilon/2$. $\blacksquare$

| Notion | Garantie, avec probabilité $\ge 1 - \delta$ | Taille suffisante ($H$ finie) |
| --- | --- | --- |
| PAC (réalisable) | $L_{D,f}(h_S) \le \varepsilon$ | $\ln(\vert H\vert/\delta)/\varepsilon$ |
| Convergence uniforme | $\forall h \in H,\ \vert L_S(h) - L_D(h)\vert \le \varepsilon$ | $\ln(2\vert H\vert/\delta)/(2\varepsilon^2)$ |
| APAC (agnostique) | $L_D(h_S) \le \inf_{H} L_D + \varepsilon$ | $2\ln(2\vert H\vert/\delta)/\varepsilon^2$ |

Le passage du cadre réalisable au cadre agnostique fait passer la dépendance en $1/\varepsilon$ à une dépendance en $1/\varepsilon^2$.


---

**Pour approfondir :** *Understanding Machine Learning*, chapitre 4 et annexe B ([lire dans le PDF du livre, p. 54](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf#page=54)).
