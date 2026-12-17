title: Synthèse et formules clés
description: Les complexités d'échantillon, la hiérarchie des notions d'apprentissage et les dix résultats à retenir.
---
Toute la théorie tient en une idée : on apprend lorsque le risque empirique $L_S$ est petit **et** proche du risque $L_D$, et cette proximité est contrôlée par la complexité de $H$ ($\ln|H|$, $d_{VC}(H)$ ou longueur de description) rapportée au nombre d'exemples $m$.

### Complexités d'échantillon

| Cadre | Hypothèses | Taille d'échantillon suffisante | Règle | Référence |
| --- | --- | --- | --- | --- |
| PAC | $H$ finie, réalisable | $\left\lceil \ln(\vert H\vert/\delta)/\varepsilon \right\rceil$ | ERM | corollaire 2.9 |
| Convergence uniforme | $H$ finie, perte dans $[0,1]$ | $\left\lceil \ln(2\vert H\vert/\delta)/(2\varepsilon^2) \right\rceil$ | — | théorème 3.8 |
| APAC | $H$ finie, perte dans $[0,1]$ | $\left\lceil 2\ln(2\vert H\vert/\delta)/\varepsilon^2 \right\rceil$ | ERM | corollaire 3.10 |
| APAC | $d_{VC}(H) = d < \infty$ | de l'ordre de $(d + \ln(1/\delta))/\varepsilon^2$ | ERM | théorème 4.15 |
| PAC | $d_{VC}(H) = d < \infty$ | au plus de l'ordre de $(d\ln(1/\varepsilon) + \ln(1/\delta))/\varepsilon$ | ERM | théorème 4.15 |
| NUL | $H = \bigcup_n H_n$, $d_{VC}(H_n) < \infty$ | $m^{CU}_{H_{n(h)}}\big(\varepsilon/2,\ 6\delta/(\pi n(h))^2\big)$ | SRM | théorème 6.6 |
| Validation | $r$ modèles, $m_v$ points de validation | écart $\le \sqrt{\ln(2r/\delta)/(2m_v)}$ | — | théorème 7.2 |

### Hiérarchie des notions d'apprentissage

De la plus forte à la plus faible, en classification binaire :

1. **Convergence uniforme $\Leftrightarrow$ APAC $\Leftrightarrow$ PAC $\Leftrightarrow$ $d_{VC}(H) < \infty$** (théorème fondamental 4.14).
2. **Apprentissage non uniforme** $\Leftrightarrow$ $H$ réunion dénombrable de classes de dimension VC finie (théorème 6.7).
3. **Consistance** : la taille d'échantillon peut aussi dépendre de $D$.

Chaque implication est stricte : les classifieurs polynomiaux sont non uniformément apprenables sans être PAC (exemple 6.9).

### Dix résultats à retenir

1. **Cadre** : $S \sim D^m$, $L_D(h) = \mathbb{E}_{z \sim D}[\ell(h, z)]$, $L_S(h) = \frac{1}{m}\sum_i \ell(h, z_i)$. Pour $h$ fixée, $L_S(h)$ estime sans biais $L_D(h)$ ; pas pour $h_S$.
2. **Mémorisation** : sans restriction de $H$, ERM peut avoir un risque empirique nul et un risque de $1/2$. Il faut un biais inductif.
3. **Classes finies, cas réalisable** : sous-additivité et $(1 - \varepsilon)^m \le e^{-\varepsilon m}$ donnent $\mathbb{P}(L_{D,f}(h_S) > \varepsilon) \le |H|\,e^{-\varepsilon m}$.
4. **Hoeffding** : $\mathbb{P}(|\bar\theta - \mu| \ge \varepsilon) \le 2e^{-2m\varepsilon^2/(b-a)^2}$, démontrée par la méthode de Chernoff et le lemme de Hoeffding.
5. **Représentativité** : si $S$ est $\frac{\varepsilon}{2}$-représentatif, $L_D(h_S) \le \inf_H L_D + \varepsilon$.
6. **No-Free-Lunch** : pour tout algorithme, il existe une tâche réalisable où il échoue avec probabilité au moins $1/7$.
7. **Sauer** : si $d_{VC}(H) = d$, alors $\tau_H(m) \le \sum_{i \le d}\binom{m}{i} \le (em/d)^d$ pour $m \ge d$.
8. **Biais / variance** : $\mathbb{E}_S[L_D(h_S)] = \text{biais}^2 + \text{variance} + \sigma^2$ en régression quadratique ; $\sigma^2$ est irréductible.
9. **SRM / MDL** : minimiser $L_S(h)$ plus une pénalité de complexité ; borne MDL $L_D(h) \le L_S(h) + \sqrt{(|h| + \ln(2/\delta))/(2m)}$.
10. **Validation** : pour $h$ indépendante de $V$, $|L_V(h) - L_D(h)| \le \sqrt{\ln(2/\delta)/(2m_v)}$ ; la validation croisée estime sans biais le risque moyen de l'algorithme.

### Références

- Shai Shalev-Shwartz et Shai Ben-David, *Understanding Machine Learning: From Theory to Algorithms*, Cambridge University Press, 2014 ([livre en PDF](https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf)).
- Yaser S. Abu-Mostafa, Malik Magdon-Ismail, Hsuan-Tien Lin, *Learning from Data*, AMLBook, 2012.
- Pedro Domingos, *A Unified Bias-Variance Decomposition and its Applications*, ICML 2000.
- Source : diapositives du cours *Machine Learning: Theory and Algorithms*, Pr. Hssayni, ENSIAS, chapitres 1 à 7.
