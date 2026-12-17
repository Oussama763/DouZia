title: Formulaire
description: Toutes les définitions, bornes et formules du cours sur une page, à imprimer pour réviser.
---
Ce formulaire rassemble l'essentiel des chapitres 1 à 7 et des fiches modèles ; il s'imprime sur quelques pages (Ctrl + P). Les numéros renvoient aux énoncés du cours.

### Risques et pertes

$$L_D(h) = \mathbb{E}_{z \sim D}\big[\ell(h, z)\big] \qquad L_S(h) = \frac{1}{m}\sum_{i=1}^{m} \ell(h, z_i)$$

| Tâche | Perte $\ell\big(h, (x, y)\big)$ |
| --- | --- |
| Classification (perte 0-1) | $\mathbf{1}_{h(x) \neq y}$ |
| Régression (perte quadratique) | $\big(h(x) - y\big)^2$ |
| Régression logistique, $y \in \{-1, 1\}$ | $\ln\big(1 + e^{-y\langle w, x\rangle}\big)$ |
| SVM (perte charnière) | $\max\big(0,\ 1 - y\langle w, x\rangle\big)$ |

**ERM** : $h_S \in \underset{h \in H}{\arg\min}\; L_S(h)$.

**Classifieur de Bayes** (prop. 2.10) : avec $\eta(x) = \mathbb{P}(y = 1 \mid x)$, $f_D(x) = \mathbf{1}_{\eta(x) \ge 1/2}$, et pour tout $g$ : $L_D(g) - L_D(f_D) = \mathbb{E}_x\big[\,|2\eta(x) - 1|\,\mathbf{1}_{g(x) \neq f_D(x)}\big] \ge 0$.

### Notions d'apprentissage

Garanties « avec probabilité au moins $1 - \delta$ sur $S \sim D^m$, dès que $m \ge m_H(\cdot)$ » :

| Notion | Garantie | Taille d'échantillon |
| --- | --- | --- |
| PAC (réalisable) | $L_{D,f}(A(S)) \le \varepsilon$ | $m_H^{PAC}(\varepsilon, \delta)$ |
| APAC (agnostique) | $L_D(A(S)) \le \inf_{h \in H} L_D(h) + \varepsilon$ | $m_H^{APAC}(\varepsilon, \delta)$ |
| Convergence uniforme | $\forall h \in H,\ \vert L_S(h) - L_D(h)\vert \le \varepsilon$ | $m_H^{CU}(\varepsilon, \delta)$ |
| Non uniforme | $L_D(A(S)) \le L_D(h) + \varepsilon$ | $m_H^{NUL}(\varepsilon, \delta, h)$ |
| Consistance | $L_D(A(S)) \le L_D(h) + \varepsilon$ | $m_H^{CON}(\varepsilon, \delta, h, D)$ |

### Classes finies

$$m_H^{PAC}(\varepsilon, \delta) \le \left\lceil \frac{\ln(|H|/\delta)}{\varepsilon} \right\rceil \qquad m_H^{CU}(\varepsilon, \delta) \le \left\lceil \frac{\ln(2|H|/\delta)}{2\varepsilon^2} \right\rceil \qquad m_H^{APAC}(\varepsilon, \delta) \le \left\lceil \frac{2\ln(2|H|/\delta)}{\varepsilon^2} \right\rceil$$

- Réalisable (th. 2.5) : $\mathbb{P}\big(L_{D,f}(h_S) > \varepsilon\big) \le |H|\,e^{-\varepsilon m}$.
- Représentativité (lemme 3.2) : $S$ est $\frac{\varepsilon}{2}$-représentatif $\Longrightarrow$ $L_D(h_S) \le \inf_{h \in H} L_D(h) + \varepsilon$.
- Convergence uniforme (th. 3.8) : $\mathbb{P}\big(S \text{ non } \varepsilon\text{-représentatif}\big) \le 2|H|\,e^{-2m\varepsilon^2}$.

### Inégalités de probabilité

| Nom | Énoncé |
| --- | --- |
| Sous-additivité | $\mathbb{P}\big(\bigcup_k A_k\big) \le \sum_k \mathbb{P}(A_k)$ |
| Convexité | $1 - t \le e^{-t}$ pour tout $t \in \mathbb{R}$ |
| Markov | $\mathbb{P}(Z \ge a) \le \dfrac{\mathbb{E}[Z]}{a}$ pour $Z \ge 0$, $a > 0$ |
| Lemme de Hoeffding | $\mathbb{E}\big[e^{\lambda X}\big] \le e^{\lambda^2 (b - a)^2 / 8}$ si $X \in [a, b]$, $\mathbb{E}[X] = 0$ |
| Hoeffding | $\mathbb{P}\big(\vert\bar\theta - \mu\vert \ge \varepsilon\big) \le 2\exp\left(-\dfrac{2m\varepsilon^2}{(b - a)^2}\right)$ |

### Dimension VC

- $H$ **pulvérise** $C$ si $|H_C| = 2^{|C|}$ ; $d_{VC}(H) = \sup\{|C| : C \text{ pulvérisé par } H\}$.
- Prouver $d_{VC}(H) = d$ : exhiber un ensemble de cardinal $d$ pulvérisé, **et** montrer qu'aucun ensemble de cardinal $d + 1$ ne l'est.
- Seuils : $1$ · intervalles : $2$ · disques de $\mathbb{R}^2$ : $3$ · rectangles alignés : $4$ · demi-espaces affines de $\mathbb{R}^d$ : $d + 1$ · ensembles finis : $+\infty$.
- **Sauer** (th. 4.12) : $\tau_H(m) \le \displaystyle\sum_{i=0}^{d}\binom{m}{i} \le \left(\frac{em}{d}\right)^d$ pour $m \ge d \ge 1$.
- **Borne VC** (th. 4.13) : avec probabilité au moins $1 - \delta$, $\forall h \in H,\ |L_D(h) - L_S(h)| \le \dfrac{4 + \sqrt{\ln \tau_H(2m)}}{\delta\sqrt{2m}}$.
- **Théorème fondamental** (th. 4.14) : convergence uniforme $\Leftrightarrow$ APAC $\Leftrightarrow$ PAC $\Leftrightarrow$ ERM réussit $\Leftrightarrow$ $d_{VC}(H) < \infty$.
- **Version quantitative** (th. 4.15) : si $d_{VC}(H) = d$,

$$m_H^{APAC}(\varepsilon, \delta) \asymp \frac{d + \ln(1/\delta)}{\varepsilon^2} \qquad C_1\,\frac{d + \ln(1/\delta)}{\varepsilon} \le m_H^{PAC}(\varepsilon, \delta) \le C_2\,\frac{d\ln(1/\varepsilon) + \ln(1/\delta)}{\varepsilon}$$

- **No-Free-Lunch** (th. 4.2) : si $|\mathcal{X}| \ge 2m$, pour tout algorithme $A$, il existe $D$ et $f$ avec $L_D(f) = 0$ et $\mathbb{P}\big(L_D(A(S)) \ge \frac{1}{8}\big) \ge \frac{1}{7}$.

### Erreurs et biais / variance

$$L_D(h_S) = \underbrace{\inf_{h \in H} L_D(h)}_{\varepsilon_{\mathrm{app}}} + \underbrace{L_D(h_S) - \inf_{h \in H} L_D(h)}_{\varepsilon_{\mathrm{est}}}$$

$$\mathbb{E}_S\big[L_D(h_S)\big] = \underbrace{\mathbb{E}_x\big[(\bar h(x) - f(x))^2\big]}_{\text{biais}^2} + \underbrace{\mathbb{E}_x\big[\mathrm{Var}_S\, h_S(x)\big]}_{\text{variance}} + \underbrace{\sigma^2}_{\text{bruit}}, \qquad \bar h(x) = \mathbb{E}_S\big[h_S(x)\big]$$

Classe simple : biais fort, variance faible. Classe complexe : biais faible, variance forte. Quand $m$ augmente, la variance diminue.

### SRM et MDL

$$\varepsilon_n(m, \delta) = \min\big\{\varepsilon : m_{H_n}^{CU}(\varepsilon, \delta) \le m\big\} \qquad \sum_{n \ge 1} w(n) \le 1, \quad w(n) = \frac{6}{\pi^2 n^2}$$

$$h_S^{\mathrm{SRM}} \in \underset{h \in H}{\arg\min}\Big[L_S(h) + \varepsilon_{n(h)}\big(m,\ w(n(h))\,\delta\big)\Big] \qquad m_H^{NUL}(\varepsilon, \delta, h) \le m_{H_{n(h)}}^{CU}\big(\tfrac{\varepsilon}{2},\ w(n(h))\,\delta\big)$$

$$\sum_{\sigma \in \mathcal{S}} 2^{-|\sigma|} \le 1 \ \ (\text{Kraft}) \qquad L_D(h) \le L_S(h) + \sqrt{\frac{|h| + \ln(2/\delta)}{2m}} \ \ (\text{MDL})$$

### Validation

$$|L_V(h) - L_D(h)| \le \sqrt{\frac{\ln(2/\delta)}{2m_v}} \qquad \max_{1 \le j \le r} |L_V(h_j) - L_D(h_j)| \le \sqrt{\frac{\ln(2r/\delta)}{2m_v}}$$

**Validation croisée à $k$ plis** : $\mathrm{CV}_k(\theta) = \dfrac{1}{k}\displaystyle\sum_{i=1}^{k} L_{S_i}\big(A_\theta(S \setminus S_i)\big)$, puis $h = A_{\theta^\star}(S)$ avec $\theta^\star \in \arg\min_\theta \mathrm{CV}_k(\theta)$. Leave-one-out : $k = m$. Absence de biais (prop. 7.4) : $\mathbb{E}\big[\mathrm{CV}_k(\theta)\big] = \mathbb{E}\big[L_D(A_\theta(S'))\big]$ avec $|S'| = m - m/k$.

### Modèles

| Modèle | Formule clé |
| --- | --- |
| Perceptron | si $y_i\langle w, x_i\rangle \le 0$ : $w \leftarrow w + y_i x_i$ ; au plus $(R/\gamma)^2$ mises à jour |
| Moindres carrés | équations normales $X^\top X\,w = X^\top y$ |
| Ridge | $w = (X^\top X + \lambda m\, I)^{-1} X^\top y$ |
| Régression logistique | $\nabla_w \ell = -\dfrac{y\,x}{1 + e^{y\langle w, x\rangle}}$ |
| Descente de gradient | $w_{t+1} = w_t - \eta\,\nabla L_S(w_t)$ ; quadratique : converge si $0 < \eta < 2/\lambda_{\max}$ |
| Soft-SVM | $\displaystyle\min_{w}\ \lambda\|w\|^2 + \frac{1}{m}\sum_{i=1}^{m} \max\big(0,\ 1 - y_i\langle w, x_i\rangle\big)$ |
| Noyau gaussien | $K(x, x') = \exp\left(-\dfrac{\|x - x'\|^2}{2\sigma^2}\right)$ |
| Entropie binaire | $H(p) = -p\log_2 p - (1 - p)\log_2(1 - p)$ |
