title: Exercices de théorie (chapitres 1 à 7)
description: Calculs de complexité d'échantillon, preuves de dimension VC, biais / variance, SRM et validation, avec corrigés.
---
Cherchez chaque exercice au moins 15 minutes avant d'ouvrir le corrigé. Les niveaux : ★ application directe, ★★ type examen, ★★★ approfondissement.

### Exercice 1 — Choisir le bon scénario <span class="tag">ch. 1 ★</span>

Pour chaque problème, donnez le scénario (supervisé, non supervisé, par renforcement) et la tâche (classification binaire, multi-classe, régression, probabilité, partitionnement) :

1. prédire le prix d'un appartement à partir de sa surface et de son quartier ;
2. regrouper les clients d'un opérateur en profils de consommation ;
3. décider si une transaction bancaire est frauduleuse ;
4. reconnaître la lettre manuscrite (A à Z) sur une image ;
5. apprendre à un robot à marcher en le récompensant quand il avance.

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. Supervisé, régression ($y \in \mathbb{R}$).
2. Non supervisé, partitionnement (pas d'étiquette).
3. Supervisé, classification binaire ; si l'on veut un score de risque, estimation de probabilité (régression logistique).
4. Supervisé, classification multi-classe à 26 classes.
5. Apprentissage par renforcement : on observe une récompense, pas la bonne action.

</details>

### Exercice 2 — Combien de données ? (PAC) <span class="tag">ch. 2 ★</span>

Une classe finie contient $|H| = 2^{20}$ hypothèses et le problème est réalisable. On veut une erreur au plus $\varepsilon = 0{,}05$ avec probabilité au moins 0,99.

1. Quelle taille d'échantillon suffit pour ERM ?
2. Que devient ce nombre si l'on veut $\varepsilon = 0{,}01$ ? Si l'on double le nombre de features booléennes utilisées, ce qui fait passer à $|H| = 2^{40}$ ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. Il suffit de $m \ge \ln(|H|/\delta)/\varepsilon$ avec $\delta = 0{,}01$ : $\ln(2^{20}) + \ln(100) = 13{,}86 + 4{,}61 = 18{,}47$, donc $m \ge 18{,}47 / 0{,}05 = 369{,}4$, soit **m = 370**.
2. Avec $\varepsilon = 0{,}01$ : $m \ge 1847$ (cinq fois plus : dépendance en $1/\varepsilon$). Avec $|H| = 2^{40}$ : $\ln(2^{40}) = 27{,}73$, donc $m \ge \dfrac{27{,}73 + 4{,}61}{0{,}05} = 646{,}8$, soit **647**. Doubler le nombre de bits de description ne double pas tout à fait $m$ : la dépendance en $|H|$ est logarithmique.

</details>

### Exercice 3 — Le piège de la mémorisation <span class="tag">ch. 2 ★★</span>

Soit $D$ uniforme sur $X = [0, 1]$ et $f(x) = 1$ si $x \ge 1/2$, 0 sinon. On considère le prédicteur

$$h_S(x) = \begin{cases} y_i & \text{si } x = x_i \text{ pour un } i \\ 0 & \text{sinon} \end{cases}$$

1. Calculez $L_S(h_S)$.
2. Calculez $L_{D,f}(h_S)$. Conclure.
3. Pourquoi restreindre la recherche à une classe H fixée à l'avance évite-t-il ce problème ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. Sur chaque exemple, $h_S(x_i) = y_i$ : $L_S(h_S) = 0$. ERM peut donc choisir $h_S$.
2. L'ensemble $\{x_1, \dots, x_m\}$ est fini, donc de probabilité nulle sous la loi uniforme. Presque sûrement, $h_S(x) = 0$, et l'erreur vaut $\mathbb{P}\big(f(x) = 1\big) = \frac{1}{2}$. Erreur empirique nulle, erreur réelle $\frac{1}{2}$ : c'est le surapprentissage extrême.
3. $h_S$ dépend de S : elle n'appartient pas à une classe choisie avant de voir les données. Avec H fixée et finie, le chapitre 2 garantit que toutes les hypothèses d'erreur empirique nulle ont une erreur réelle ≤ ε avec grande probabilité, dès que $m \ge \ln(|H|/\delta)/\varepsilon$.

</details>

### Exercice 4 — Seuils : apprenabilité d'une classe infinie <span class="tag">ch. 2, 4 ★★</span>

Soit $H = \{h_a : a \in \mathbb{R}\}$ avec $h_a(x) = 1$ si $x < a$, 0 sinon, et un problème réalisable par $h_{a^*}$.

1. Proposez un algorithme ERM.
2. Soit $a_1 > a^*$ tel que $\mathbb{P}_{x \sim D}(a^* \le x < a_1) = \varepsilon$. Montrez que si S contient un point de $[a^*, a_1[$, l'ERM de la question 1 a une erreur au plus ε.
3. En déduire que $m \ge \ln(1/\delta)/\varepsilon$ suffit, puis comparer avec la borne du cours.

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. Prendre $\hat a = \min\{x_i : y_i = 0\}$ (ou $+\infty$ s'il n'y a aucun 0). Toutes les étiquettes 1 sont à gauche de $a^*$ donc de $\hat a$ : $L_S(h_{\hat a}) = 0$.
2. Les points étiquetés 0 sont ceux de $[a^*, +\infty[$, donc $\hat a \ge a^*$, et $h_{\hat a}$ ne se trompe que sur $[a^*, \hat a[$ (étiquetés 0 par f, 1 par $h_{\hat a}$). Si S contient un point de $[a^*, a_1[$, ce point est étiqueté 0, donc $\hat a < a_1$ et l'erreur vaut $\mathbb{P}(a^* \le x < \hat a) \le \varepsilon$.
3. L'échec exige qu'aucun des m points ne tombe dans $[a^*, a_1[$ : probabilité $(1-\varepsilon)^m \le e^{-\varepsilon m}$. Il suffit que $e^{-\varepsilon m} \le \delta$, soit $m \ge \ln(1/\delta)/\varepsilon$. Le cours donne $\lceil \ln(2/\delta)/\varepsilon \rceil$ pour l'ERM quelconque (deux côtés à contrôler) : même ordre de grandeur, bien que H soit infinie. C'est un premier signe que |H| n'est pas la bonne mesure de complexité.

</details>

### Exercice 5 — Hoeffding à la main <span class="tag">ch. 3 ★</span>

On évalue un classifieur fixé h sur un ensemble de test de m = 1000 exemples i.i.d. et on mesure 8 % d'erreurs.

1. Donnez un intervalle de confiance à 95 % pour $L_D(h)$.
2. Combien d'exemples de test faut-il pour garantir une précision de ±1 % au même niveau de confiance ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. Hoeffding : $\mathbb{P}\big(|L_S(h) - L_D(h)| \ge \varepsilon\big) \le 2e^{-2m\varepsilon^2} = 0{,}05$ donne $\varepsilon = \sqrt{\dfrac{\ln 40}{2m}} = \sqrt{\dfrac{3{,}689}{2000}} \approx 0{,}043$. Donc $L_D(h) \in [3{,}7\,\%,\ 12{,}3\,\%]$ avec probabilité au moins $95\,\%$.
2. $m \ge \ln(2/\delta)/(2\varepsilon^2) = 3{,}689/(2 \times 10^{-4}) \approx 18\,445$ exemples.

</details>

### Exercice 6 — Le lemme de représentativité <span class="tag">ch. 3 ★★</span>

Montrez que si $S$ est $\frac{\varepsilon}{2}$-représentatif, alors toute sortie de $\mathrm{ERM}_H$ vérifie $L_D(h_S) \le \min_{h \in H} L_D(h) + \varepsilon$. Pourquoi a-t-on besoin de $\frac{\varepsilon}{2}$ et pas de $\varepsilon$ ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

Pour tout $h \in H$ :

$$L_D(h_S) \le L_S(h_S) + \tfrac{\varepsilon}{2} \le L_S(h) + \tfrac{\varepsilon}{2} \le L_D(h) + \varepsilon$$

La 1ʳᵉ et la 3ᵉ inégalité utilisent la représentativité (appliquée à $h_S$ puis à $h$), la 2ᵉ la définition d'ERM. On passe au minimum sur $h$. On utilise **deux fois** la représentativité, d'où $\frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$. C'est l'origine du facteur $m_H^{APAC}(\varepsilon, \delta) \le m_H^{CU}(\varepsilon/2, \delta)$, donc du facteur 4 entre les deux complexités.

</details>

### Exercice 7 — Dimension VC des intervalles <span class="tag">ch. 4 ★★</span>

Montrez que la classe des intervalles $h_{a,b}(x) = 1[x \in [a, b]]$ sur ℝ a une dimension VC égale à 2.

<details class="sol" markdown="1"><summary>Corrigé</summary>

**Minoration : $d_{VC} \ge 2$.** Prenons $C = \{1, 2\}$. Les étiquetages $(0,0)$, $(1,0)$, $(0,1)$, $(1,1)$ sont réalisés respectivement par $[5, 6]$, $[0{,}5\,;\,1{,}5]$, $[1{,}5\,;\,2{,}5]$ et $[0, 3]$. Donc $C$ est pulvérisé.

**Majoration : $d_{VC} < 3$.** Soient $c_1 < c_2 < c_3$ quelconques. L'étiquetage $(1, 0, 1)$ est impossible : un intervalle contenant $c_1$ et $c_3$ contient $[c_1, c_3]$, donc $c_2$. Aucun ensemble de $3$ points n'est pulvérisé. Donc $d_{VC} = 2$.

</details>

### Exercice 8 — Dimension VC des rectangles <span class="tag">ch. 4 ★★</span>

Montrez que les rectangles alignés sur les axes de ℝ² ont $d_{VC} = 4$.

<details class="sol" markdown="1"><summary>Corrigé</summary>

**Minoration : $d_{VC} \ge 4$.** Les $4$ points $(0,1), (1,0), (0,-1), (-1,0)$ (un losange) sont pulvérisés : pour tout sous-ensemble à étiqueter 1, le plus petit rectangle qui le contient n'inclut aucun autre point du losange (on le vérifie sur les 16 cas, par symétrie il en reste peu).

**< 5.** Pour 5 points quelconques, choisissons un point d'abscisse minimale, un d'abscisse maximale, un d'ordonnée minimale et un d'ordonnée maximale (au plus 4 points). Il reste au moins un point $p$. Étiquetons 1 ces (au plus) 4 points extrêmes et 0 le point $p$ : tout rectangle contenant les 4 extrêmes contient leur boîte englobante, qui contient tous les points, donc $p$. Étiquetage impossible : $d_{VC} = 4$.

</details>

### Exercice 9 — Lemme de Sauer, cas des seuils <span class="tag">ch. 4 ★</span>

1. Calculez la fonction de croissance $\tau_H(m)$ des seuils sur ℝ et des intervalles sur ℝ.
2. Vérifiez que ces valeurs respectent le lemme de Sauer.

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. **Seuils** : sur m points triés, l'étiquetage est déterminé par le nombre de 1 en tête (0 à m) : $\tau(m) = m + 1$. **Intervalles** : soit tout est 0 (1 cas), soit les 1 forment un bloc contigu $[i, j]$ avec $1 \le i \le j \le m$ : $\binom{m}{2} + m$ cas. Donc $\tau(m) = 1 + m + \binom{m}{2}$.
2. Sauer avec d = 1 : $\binom{m}{0} + \binom{m}{1} = 1 + m$, égalité. Avec d = 2 : $1 + m + \binom{m}{2}$, égalité aussi. Ces deux classes atteignent exactement la borne de Sauer.

</details>

### Exercice 10 — Décomposition biais / variance <span class="tag">ch. 5 ★★</span>

On cherche à estimer une constante : $y = \theta + \varepsilon$ avec $\mathbb{E}[\varepsilon] = 0$, $\operatorname{Var}(\varepsilon) = \sigma^2$. À partir de m observations, on compare deux estimateurs : la moyenne $\hat\theta_1 = \bar y$ et l'estimateur « rétréci » $\hat\theta_2 = \frac{m}{m + \lambda}\,\bar y$ avec $\lambda > 0$.

1. Calculez le biais et la variance de chacun.
2. Montrez que $\hat\theta_2$ peut avoir une erreur quadratique moyenne plus faible que $\hat\theta_1$. Quel lien avec la régularisation ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. $\hat\theta_1$ : biais 0, variance $\sigma^2/m$. $\hat\theta_2$ : $\mathbb{E}[\hat\theta_2] = \frac{m}{m+\lambda}\theta$, biais $-\frac{\lambda}{m+\lambda}\theta$ ; variance $\frac{m^2}{(m+\lambda)^2}\cdot\frac{\sigma^2}{m} = \frac{m\sigma^2}{(m+\lambda)^2}$.
2. $\text{EQM}_2 = \frac{\lambda^2\theta^2 + m\sigma^2}{(m+\lambda)^2}$. Pour λ petit, la dérivée en λ = 0 vaut $-2\sigma^2/m^2 < 0$ : l'EQM commence par **diminuer**. On accepte un peu de biais pour gagner plus en variance. $\hat\theta_2$ est exactement la solution ridge $\arg\min_\theta \sum (y_i - \theta)^2 + \lambda\theta^2$ : la régularisation déplace le compromis biais / variance.

</details>

### Exercice 11 — SRM avec des polynômes <span class="tag">ch. 6 ★★</span>

On classe des points de ℝ par signe d'un polynôme : $H_n$ = polynômes de degré n, $d_{VC}(H_n) = n + 1$. On prend $w(n) = 6/(\pi^2 n^2)$ et $m^{UC}_{H_n}(\varepsilon, \delta) = (n + 1 + \ln(1/\delta))/\varepsilon^2$ (constante 1 pour simplifier).

1. Donnez $\varepsilon_n(m, \delta)$.
2. Avec m = 1000 et δ = 0,05, un polynôme de degré 2 a $L_S = 0{,}10$ et un de degré 10 a $L_S = 0{,}06$. Lequel SRM choisit-il ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. $\varepsilon_n(m, \delta) = \sqrt{(n + 1 + \ln(1/\delta))/m}$.
2. Le terme de confiance utilise $w(n)\delta$. Degré 2 : $w(2) = 6/(4\pi^2) = 0{,}152$, $\ln(1/(0{,}152 \times 0{,}05)) = 4{,}88$, pénalité $\sqrt{(3 + 4{,}88)/1000} = 0{,}089$, total **0,189**. Degré 10 : $w(10) = 0{,}00608$, $\ln(1/(0{,}00608 \times 0{,}05)) = 8{,}10$, pénalité $\sqrt{(11 + 8{,}10)/1000} = 0{,}138$, total **0,198**. SRM choisit le **degré 2**, alors qu'ERM aurait pris le degré 10.

</details>

### Exercice 12 — Validation : combien de modèles peut-on comparer ? <span class="tag">ch. 7 ★★</span>

On compare r modèles sur un ensemble de validation de $m_v = 2000$ exemples, perte 0-1, δ = 0,05.

1. Quelle précision ε garantit le théorème du cours pour r = 1, puis r = 100 ?
2. Pourquoi ne faut-il pas réutiliser l'ensemble de validation comme ensemble de test final ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

1. $\varepsilon = \sqrt{\ln(2r/\delta)/(2m_v)}$. Pour r = 1 : $\sqrt{3{,}69/4000} = 0{,}030$. Pour r = 100 : $\sqrt{8{,}29/4000} = 0{,}046$. Comparer 100 modèles ne coûte que 50 % de précision en plus (dépendance en ln r).
2. Le modèle retenu est celui qui a la plus petite erreur de validation : cette erreur est biaisée vers le bas (on a « choisi » sur V). Pour une estimation non biaisée de l'erreur finale, il faut un ensemble de test jamais utilisé pour aucune décision.

</details>

### Exercice 13 — No-Free-Lunch <span class="tag">ch. 4 ★★★</span>

Soient $\mathcal{X}$ fini de cardinal $2m$ et un algorithme $A$ qui ne voit que $m$ points. Expliquez intuitivement pourquoi, pour la moitié des points jamais vus, aucun algorithme ne peut faire mieux que le hasard en moyenne sur toutes les fonctions cibles possibles. Quelle conséquence pratique en tirer ?

<details class="sol" markdown="1"><summary>Corrigé</summary>

Si l'on moyenne sur toutes les fonctions $f : \mathcal{X} \to \{0, 1\}$ cohérentes avec les $m$ exemples vus, les étiquettes des $m$ points non vus prennent toutes les valeurs possibles avec la même fréquence : quelle que soit la prédiction de A sur un point non vu, elle est fausse pour exactement la moitié des cibles. L'erreur moyenne sur les points non vus est donc $\frac{1}{2}$, soit au moins $\frac{1}{4}$ sur tout $\mathcal{X}$. Le théorème du cours en tire une distribution précise où l'erreur dépasse 1/8 avec probabilité ≥ 1/7.

**Conséquence** : il n'existe pas d'apprenant universel. Il faut un a priori (choix de H, régularisation, architecture) adapté au problème ; c'est ce biais inductif qui rend l'apprentissage possible.

</details>
