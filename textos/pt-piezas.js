/* Piece sheets (pt): div = outreach, est = student. Equations in LaTeX, rendered offline with lib/katex. */
(window.TEXTOS=window.TEXTOS||{}).pt.piezasInfo={
 hr:{div:`<p>O espelho de alta refletividade fecha uma das extremidades do laser. Ele devolve quase toda a luz ao meio ativo para que ela continue crescendo.</p>
<p>É como a parede de uma quadra de squash: a bola volta uma e outra vez, e a cada viagem recebe mais uma pancada.</p>
<p>Não é um espelho de banheiro. É feito de dezenas de camadas finíssimas de vidro e óxidos. Pode refletir mais de 99.9 % da luz de uma única cor.</p>`,
 est:`<p>Espelho dielétrico de alta refletividade (HR) que define uma extremidade do ressonador. Costuma ser uma pilha de camadas de quarto de onda com índices alto e baixo alternados.</p>
<p class="eq">\\[ \\delta = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\]</p>
<p>\\( \\delta \\) é a perda logarítmica por volta; \\( R_{1} \\) e \\( R_{2} \\) são as refletividades dos espelhos; \\( \\delta_{\\mathrm{int}} \\) reúne as perdas internas (espalhamento, absorção).</p>
<p class="eq">\\[ M = \\begin{pmatrix} 1 & 0 \\\\ -\\frac{2}{R_{\\mathrm{c}}} & 1 \\end{pmatrix} \\qquad g = 1 - \\frac{L}{R_{\\mathrm{c}}} \\]</p>
<p>Um espelho de raio \\( R_{\\mathrm{c}} \\) atua como uma lente de distância focal \\( f = R_{\\mathrm{c}}/2 \\). O parâmetro \\( g \\) entra na condição de estabilidade \\( 0 \\le g_{1}g_{2} \\le 1 \\), com \\( L \\) o comprimento da cavidade.</p>
<ul><li>Refletividade: 99.5 % a mais de 99.9 %.</li><li>Pilha típica: 15 a 40 camadas (SiO₂/Ta₂O₅ ou SiO₂/TiO₂).</li><li>Raios de curvatura: plano a alguns metros.</li><li>No bombeio longitudinal costuma ser dicroico: reflete o laser e transmite o bombeio.</li></ul>
<p><b>Erro comum:</b> acreditar que um espelho «100 %» é possível ou que um espelho metálico basta. Um espelho de prata (cerca de 97 %) acrescenta cerca de 30 vezes mais perda que um dielétrico de 99.9 %.</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986), cap. 19','']]},

 oc:{div:`<p>O acoplador de saída é o espelho por onde o feixe sai. Ele reflete a maior parte da luz e deixa escapar uma pequena fração.</p>
<p>É como a comporta de uma represa: se você abre pouco, a água se acumula; se abre demais, o reservatório nunca enche.</p>
<p>Em um apontador ou em um laser de cristal, costuma deixar passar entre 1 % e 10 % da luz. Em um laser de excímero pode deixar sair até 90 %, porque o ganho é enorme.</p>`,
 est:`<p>Espelho parcialmente transmissor que extrai potência útil do ressonador. Sua transmissão \\( T = 1 - R \\) fixa a perda útil por volta.</p>
<p class="eq">\\[ P_{\\text{saída}} = T \\cdot P_{\\mathrm{int}} \\]</p>
<p>\\( P_{\\mathrm{int}} \\) é a potência que circula dentro da cavidade e incide sobre o acoplador.</p>
<p class="eq">\\[ 2g_0\\ell = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\qquad \\text{(limiar)} \\]</p>
<p>\\( g_{0} \\) é o ganho de pequeno sinal por unidade de comprimento e \\( \\ell \\) o comprimento do meio. Existe uma transmissão ótima: com \\( T \\) pequeno, desperdiça-se potência em perdas internas; com \\( T \\) grande, não se alcança o limiar.</p>
<ul><li>He-Ne: \\( T \\approx 1\\,\\% \\).</li><li>Nd:YAG contínuo: \\( T \\approx 5\\,\\% \\) a 20 %.</li><li>CO₂: \\( T \\approx 10\\,\\% \\) a 50 %.</li><li>Excímeros: \\( R \\approx 10\\,\\% \\) a 30 %.</li></ul>
<p><b>Erro comum:</b> pensar que mais transmissão sempre dá mais potência. A curva \\( P_{\\text{saída}}(T) \\) tem um máximo que depende do ganho e das perdas internas.</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986), cap. 12','']]},

 medio:{div:`<p>O meio ativo é o coração do laser. Pode ser um cristal, um gás ou um líquido com corante. É ali que a luz se multiplica.</p>
<p>Imagine uma fila de peças de dominó em pé. O bombeio as levanta e um fóton que passa derruba todas na mesma direção.</p>
<p>Cada fóton novo é uma cópia exata do que o provocou: mesma cor, mesma direção, mesmo ritmo. Por isso o feixe é tão ordenado.</p>
<p>O cristal mais famoso é o Nd:YAG, que emite infravermelho em 1064 nm. É usado em cirurgia, soldagem e marcação de metais.</p>`,
 est:`<p>Material com uma transição óptica em que o bombeio cria inversão de população. A emissão estimulada amplifica a luz que passa por ele.</p>
<p class="eq">\\[ g = \\sigma(N_2 - N_1) \\approx \\sigma N_2 \\qquad \\text{(sistema de quatro níveis)} \\]</p>
<p>\\( \\sigma \\) é a seção eficaz de emissão estimulada (cm²) e \\( N_{2} \\), \\( N_{1} \\) são as densidades de população superior e inferior (cm⁻³).</p>
<p class="eq">\\[ I_{\\mathrm{sat}} = \\frac{h\\nu}{\\sigma\\tau} \\qquad g = \\frac{g_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>\\( \\tau \\) é o tempo de vida do nível superior. O ganho satura quando a intensidade se aproxima de \\( I_{\\mathrm{sat}} \\).</p>
<ul><li>Nd:YAG: \\( \\sigma \\approx 2.8\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 230\\,\\mathrm{\\mu s} \\), \\( \\lambda = 1064\\,\\mathrm{nm} \\).</li><li>Ti:safira: \\( \\sigma \\approx 3\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 3.2\\,\\mathrm{\\mu s} \\), sintonizável 650–1100 nm.</li><li>He-Ne: \\( \\lambda = 632.8\\,\\mathrm{nm} \\), ganho de apenas alguns % por passagem.</li><li>Rodamina 6G: \\( \\sigma \\approx 2\\times10^{-16}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 4\\,\\mathrm{ns} \\).</li></ul>
<p><b>Erro comum:</b> acreditar que sempre é preciso ter mais da metade dos átomos excitados. Em um sistema de quatro níveis basta \\( N_{2} \\gt N_{1} \\), e \\( N_{1} \\) está quase vazio.</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 2','']]},

 soporte:{div:`<p>O suporte de cobre segura o cristal e retira o calor dele. Nenhum laser transforma toda a energia em luz; o resto vira calor.</p>
<p>Funciona como uma frigideira que espalha a chama, mas ao contrário: afasta o calor do cristal em direção à água ou ao ar.</p>
<p>O cobre conduz o calor cerca de 30 vezes melhor que um cristal de YAG. Entre os dois se coloca uma folha de índio para que o contato seja perfeito.</p>`,
 est:`<p>Montagem condutora que extrai o calor gerado no meio ativo. Limita o gradiente de temperatura que causa lente térmica e tensões.</p>
<p class="eq">\\[ \\eta_{\\mathrm{calor}} \\approx 1 - \\frac{\\lambda_{\\mathrm{b}}}{\\lambda_{\\mathrm{l}}} \\qquad \\text{(defeito quântico)} \\]</p>
<p>\\( \\lambda_{\\mathrm{b}} \\) é o comprimento de onda de bombeio e \\( \\lambda_{\\mathrm{l}} \\) o do laser. É a fração mínima da potência absorvida que se transforma em calor.</p>
<p class="eq">\\[ \\Delta T = \\frac{P_{\\mathrm{c}}}{4\\pi K\\ell} \\qquad f_{\\mathrm{t}} \\approx \\frac{\\pi K w^2}{P_{\\mathrm{c}} \\cdot dn/dT} \\]</p>
<p>\\( \\Delta T \\) é a diferença centro-borda de uma barra aquecida uniformemente; \\( P_{\\mathrm{c}} \\) a potência de calor; \\( K \\) a condutividade térmica; \\( \\ell \\) o comprimento; \\( w \\) o raio bombeado; \\( f_{\\mathrm{t}} \\) a distância focal térmica aproximada.</p>
<ul><li>Cobre: \\( K \\approx 400\\,\\mathrm{W/(m\\cdot K)} \\).</li><li>YAG: \\( K \\approx 10\\text{–}14\\,\\mathrm{W/(m\\cdot K)} \\); \\( dn/dT \\approx 7\\text{–}9\\times10^{-6}\\,\\mathrm{K^{-1}} \\).</li><li>Defeito quântico: Nd:YAG (808→1064 nm) ≈ 24 %; Yb:YAG (940→1030 nm) ≈ 9 %.</li></ul>
<p><b>Erro comum:</b> pensar que resfriar mais elimina a lente térmica. A lente vem do gradiente interno de temperatura, não da temperatura média.</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 7','']]},

 tubo:{div:`<p>O tubo de gás é um tubo de vidro selado, cheio de uma mistura de gases a baixa pressão. É onde vive o meio ativo dos lasers de gás.</p>
<p>É parente do tubo de neon dos letreiros: a eletricidade faz o gás brilhar. A diferença é que aqui, além disso, há espelhos.</p>
<p>Um laser de He-Ne leva cerca de dez partes de hélio para uma de neon. Seu capilar mede um ou dois milímetros de diâmetro.</p>`,
 est:`<p>Recinto que confina o gás ativo e a descarga. No He-Ne, o capilar define a abertura que limita os modos transversais.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{D}} = \\frac{2\\nu_0}{c}\\sqrt{\\frac{2k_{\\mathrm{B}}T\\ln 2}{m}} \\]</p>
<p>Largura Doppler (FWHM), com \\( \\nu_{0} \\) a frequência central, \\( T \\) a temperatura do gás e \\( m \\) a massa do átomo emissor.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2L} \\qquad N_{\\mathrm{F}} = \\frac{a^2}{\\lambda L} \\]</p>
<p>\\( L \\) é o comprimento óptico da cavidade, \\( a \\) o raio do capilar e \\( N_{\\mathrm{F}} \\) o número de Fresnel, que mede as perdas por difração.</p>
<ul><li>He-Ne: \\( \\Delta \\nu_{\\mathrm{D}} \\approx 1.5\\,\\mathrm{GHz} \\); pressão total ≈ 1–5 mbar.</li><li>Tubo de He-Ne de 30 cm: \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 500\\,\\mathrm{MHz} \\).</li><li>CO₂ selado: pressão ≈ 10–100 mbar com CO₂, N₂ e He.</li></ul>
<p><b>Erro comum:</b> acreditar que, se o tubo brilha, o laser funciona. A descarga emite luz espontânea em todas as direções mesmo que os espelhos estejam desalinhados.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>Os eletrodos levam a corrente elétrica ao gás. Assim se forma uma descarga, como um pequeno raio controlado.</p>
<p>Os elétrons da descarga colidem com os átomos e aumentam a energia deles. É como sacudir uma caixa de bolinhas de gude para que saltem.</p>
<p>Um He-Ne precisa de milhares de volts para acender, mas depois trabalha com apenas uns 5 miliampères.</p>`,
 est:`<p>Cátodo e ânodo que sustentam a descarga elétrica. Os elétrons excitam o gás por colisão: e⁻ + A → e⁻ + A*.</p>
<p class="eq">\\[ V_{\\mathrm{r}} = \\frac{B\\,p\\,d}{\\ln(A\\,p\\,d) - \\ln\\ln(1 + 1/\\gamma)} \\]</p>
<p>Lei de Paschen: \\( V_{\\mathrm{r}} \\) é a tensão de ruptura, \\( p \\) a pressão, \\( d \\) a distância entre eletrodos, \\( A \\) e \\( B \\) constantes do gás e \\( \\gamma \\) o coeficiente de emissão secundária do cátodo.</p>
<p class="eq">\\[ V_{\\mathrm{fonte}} = V_{\\mathrm{desc}}(I) + I R_{\\mathrm{b}} \\]</p>
<p>A descarga tem resistência diferencial negativa. Um resistor de lastro \\( R_{\\mathrm{b}} \\) em série a estabiliza.</p>
<ul><li>He-Ne: partida 7–10 kV; operação 1–2 kV, 4–7 mA.</li><li>CO₂ selado de 1 m: 10–30 kV, dezenas de mA.</li><li>Cátodo frio de alumínio de grande área no He-Ne.</li></ul>
<p><b>Erro comum:</b> ligar a descarga sem lastro. A corrente cresce sem controle e destrói o tubo ou a fonte.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 6','']]},

 bomba:{div:`<p>A fonte de bombeio entrega a energia que o laser converte em luz. Pode ser um diodo laser, uma lâmpada ou uma descarga elétrica.</p>
<p>É como a bomba que sobe água para a caixa-d'água. Sem ela, o reservatório fica vazio e nada sai pela torneira.</p>
<p>Hoje o mais comum é bombear com diodos laser de 808 nm ou 976 nm. Eles convertem em luz mais da metade da eletricidade que recebem.</p>`,
 est:`<p>Fonte que excita o meio ativo e cria a inversão de população. Seu espectro deve coincidir com uma banda de absorção do meio.</p>
<p class="eq">\\[ P_{\\text{saída}} = \\eta_{\\mathrm{s}}\\,(P_{\\mathrm{b}} - P_{\\mathrm{lim}}) \\]</p>
<p>\\( \\eta_{\\mathrm{s}} \\) é a eficiência de inclinação, \\( P_{\\mathrm{b}} \\) a potência de bombeio e \\( P_{\\mathrm{lim}} \\) a potência de limiar.</p>
<p class="eq">\\[ \\eta_{\\mathrm{s}} = \\eta_{\\mathrm{abs}} \\cdot \\eta_{\\mathrm{q}} \\cdot \\eta_{\\text{saída}} \\cdot \\eta_{\\mathrm{sobr}}, \\qquad \\eta_{\\mathrm{q}} = \\frac{\\lambda_{\\mathrm{b}}}{\\lambda_{\\mathrm{l}}} \\]</p>
<p>Fatores: absorção do bombeio, eficiência quântica, fração da perda que é útil \\( (T/\\delta) \\) e sobreposição entre o bombeio e o modo do laser.</p>
<ul><li>Nd: 808 nm; Yb: 915–940 ou 976 nm; Er: 980 ou 1480 nm.</li><li>Eficiência elétrica de diodos: 50–70 %.</li><li>O comprimento de onda do diodo se desloca ≈ 0.3 nm/K.</li></ul>
<p><b>Erro comum:</b> supor que qualquer luz intensa bombeia. Se o bombeio cai fora da banda de absorção, atravessa o meio sem efeito.</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>A lente de focalização concentra a luz de bombeio em um ponto pequeno do cristal. Assim se excita justamente a zona por onde o feixe viaja.</p>
<p>É como usar uma lupa ao sol: a mesma luz, concentrada, faz muito mais efeito.</p>
<p>O ponto de bombeio costuma medir algumas décimas de milímetro. Se for grande demais, desperdiça-se energia.</p>`,
 est:`<p>Óptica que transforma o feixe de bombeio para que ele se sobreponha ao modo do ressonador dentro do meio (acoplamento de modos).</p>
<p class="eq">\\[ \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'} \\]</p>
<p>Lente delgada: \\( f \\) é a distância focal, \\( s \\) a distância ao objeto e \\( s' \\) à imagem.</p>
<p class="eq">\\[ w_0 \\approx \\frac{M^2\\lambda f}{\\pi w_{\\mathrm{ent}}} \\qquad z_{\\mathrm{R}} = \\frac{\\pi w_0^2}{M^2\\lambda} \\]</p>
<p>\\( w_{0} \\) é o raio no foco, \\( w_{\\mathrm{ent}} \\) o raio na lente, \\( M^{2} \\) a qualidade do feixe de bombeio e \\( z_{\\mathrm{R}} \\) o comprimento de Rayleigh.</p>
<ul><li>Raio de bombeio: 50–300 µm.</li><li>Diodos acoplados a fibra: núcleo 100–400 µm, \\( \\mathrm{NA} \\approx 0.15\\text{–}0.22 \\).</li><li>Convém \\( w_{\\mathrm{bomb}} \\lesssim w_{\\mathrm{laser}} \\) no meio.</li></ul>
<p><b>Erro comum:</b> acreditar que um foco menor é sempre melhor. Com \\( M^{2} \\) alto, o bombeio diverge rápido e se perde sobreposição ao longo do cristal.</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>As lâmpadas de flash são tubos de quartzo com gás xenônio ou criptônio. Uma descarga forte as faz brilhar por um instante com luz branca muito intensa.</p>
<p>São primas do flash de uma câmera fotográfica, mas muito mais potentes.</p>
<p>Foram a forma clássica de bombear lasers de rubi e de Nd:YAG. O primeiro laser, de 1960, usou uma lâmpada em espiral.</p>`,
 est:`<p>Lâmpadas de arco em gás nobre que emitem um espectro largo. Só uma pequena parte cai nas bandas de absorção do meio.</p>
<p class="eq">\\[ V = K_0\\sqrt{I} \\]</p>
<p>Relação tensão-corrente do arco em regime de alta corrente. \\( K_{0} \\) (\\( \\Omega\\cdot\\mathrm{A}^{1/2} \\)) depende do comprimento, do diâmetro e da pressão.</p>
<p class="eq">\\[ E_{\\mathrm{x}} \\approx 1.2\\times10^{4} \\cdot \\ell \\cdot d \\cdot \\sqrt{t_{\\mathrm{p}}} \\qquad \\text{vida} \\propto \\left(\\frac{E}{E_{\\mathrm{x}}}\\right)^{-8.5} \\]</p>
<p>\\( E_{\\mathrm{x}} \\) é a energia de explosão (J), com \\( \\ell \\) e \\( d \\) em cm e \\( t_{\\mathrm{p}} \\) a duração do pulso em s. A vida útil cai muito rápido ao se aproximar de \\( E_{\\mathrm{x}} \\).</p>
<ul><li>Gás: Xe (pulsos) ou Kr (melhor ajuste ao Nd em contínuo).</li><li>Pulsos: 0.1–10 ms; energias de J a kJ.</li><li>Eficiência total do laser: 1–3 %.</li></ul>
<p><b>Erro comum:</b> comparar a eficiência da lâmpada com a do laser. A lâmpada converte bem eletricidade em luz, mas a maior parte dessa luz não é absorvida.</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 6','']]},

 refl:{div:`<p>O refletor da cavidade de bombeio envolve a lâmpada e o cristal. Ele junta toda a luz da lâmpada sobre o cristal.</p>
<p>Funciona como o refletor metálico de uma lanterna: sem ele, a luz escaparia para todos os lados.</p>
<p>Muitos têm forma de cilindro elíptico banhado a ouro. A lâmpada fica em um foco da elipse e o cristal no outro.</p>`,
 est:`<p>Cavidade que transfere a radiação da lâmpada para a barra ativa. Pode ser especular (ouro, prata) ou difusa (cerâmica, BaSO₄).</p>
<p class="eq">\\[ \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad c = \\sqrt{a^2 - b^2} \\]</p>
<p>Em uma elipse, todo raio que sai de um foco \\( (\\pm c, 0) \\) chega ao outro após uma reflexão. \\( a \\) e \\( b \\) são os semieixos.</p>
<p class="eq">\\[ \\eta_{\\mathrm{t}} = \\frac{P_{\\mathrm{barra}}}{P_{\\text{lâmpada}}} \\]</p>
<p>Eficiência de transferência: fração da luz emitida que chega à barra.</p>
<ul><li>Ouro: \\( R \\gt 95\\,\\% \\) no infravermelho próximo.</li><li>\\( \\eta_{\\mathrm{t}} \\) típica: 40–80 %.</li><li>As cavidades difusas dão um bombeio mais uniforme.</li></ul>
<p><b>Erro comum:</b> acreditar que a elipse focaliza em um ponto. A lâmpada e a barra têm tamanho finito, então a imagem é borrada e alguns raios não chegam.</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering (6.ª ed., 2006), cap. 6','']]},

 qsw:{div:`<p>O Q-switch é um obturador muito rápido dentro da cavidade. Primeiro ele bloqueia a luz enquanto o meio acumula energia. Depois se abre de uma vez.</p>
<p>É como uma represa que se enche e depois se abre por completo: sai uma onda enorme em um instante.</p>
<p>Assim se obtêm pulsos de alguns nanossegundos com potências de megawatts. São usados para remover tatuagens e marcar metais.</p>`,
 est:`<p>Modulador de perdas (acustoóptico, eletro-óptico ou absorvedor saturável) que mantém a cavidade abaixo do limiar enquanto a inversão cresce.</p>
<p class="eq">\\[ E \\approx (N_{\\mathrm{i}} - N_{\\mathrm{f}})\\,h\\nu\\,V \\]</p>
<p>\\( N_{\\mathrm{i}} \\) e \\( N_{\\mathrm{f}} \\) são as inversões inicial e final, \\( h\\nu \\) a energia do fóton e \\( V \\) o volume do modo.</p>
<p class="eq">\\[ N_{\\mathrm{lim}}\\ln\\frac{N_{\\mathrm{i}}}{N_{\\mathrm{f}}} = N_{\\mathrm{i}} - N_{\\mathrm{f}} \\]</p>
<p>\\( N_{\\mathrm{lim}} \\) é a inversão de limiar. Essa relação fixa a fração extraída conforme \\( r = N_{\\mathrm{i}}/N_{\\mathrm{lim}} \\).</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2L}{c\\delta} \\qquad P_{\\mathrm{pico}} \\approx \\frac{E}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( \\tau_{\\mathrm{c}} \\) é o tempo de vida do fóton; a duração do pulso \\( \\tau_{\\mathrm{p}} \\) é de alguns \\( \\tau_{\\mathrm{c}} \\).</p>
<ul><li>Pulsos: 1–100 ns; energias de µJ a J.</li><li>Pockels em KD*P: tensão de quarto de onda ≈ 3–4 kV.</li><li>Passivo: Cr⁴⁺:YAG para 1064 nm.</li></ul>
<p><b>Erro comum:</b> aplicar Q-switch a meios de vida curta (He-Ne, corantes). O nível superior deles decai em ns e não armazena energia.</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986), cap. 26','']]},

 med:{div:`<p>O medidor de potência diz quanta energia por segundo o feixe carrega. Mede-se em watts ou miliwatts.</p>
<p>Muitos funcionam como um termômetro: o feixe aquece uma placa preta e o aparelho mede quanto ela esquenta.</p>
<p>Um apontador vermelho emite menos de 5 mW. Um laser de corte industrial pode chegar a 10 kW ou mais.</p>`,
 est:`<p>Detector calibrado de potência média. Os térmicos (termopilha) absorvem o feixe; os de fotodiodo convertem fótons em corrente.</p>
<p class="eq">\\[ \\mathcal{R} = \\frac{\\eta q\\lambda}{hc} \\qquad (\\mathrm{A/W}) \\]</p>
<p>Responsividade de um fotodiodo: \\( \\eta \\) é a eficiência quântica, \\( q \\) a carga do elétron, \\( \\lambda \\) o comprimento de onda.</p>
<p class="eq">\\[ P_{\\text{méd}} = E_{\\mathrm{p}}\\,f_{\\mathrm{rep}} \\qquad P_{\\mathrm{pico}} \\approx \\frac{E_{\\mathrm{p}}}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( E_{\\mathrm{p}} \\) é a energia por pulso, \\( f_{\\mathrm{rep}} \\) a taxa de repetição e \\( \\tau_{\\mathrm{p}} \\) a duração.</p>
<ul><li>Fotodiodo de Si: \\( \\mathcal{R} \\approx 0.5\\,\\mathrm{A/W} \\) em 800 nm; faixa de nW a mW.</li><li>Termopilha: mW a kW; resposta em segundos.</li><li>Medidores piroelétricos para energia por pulso.</li></ul>
<p><b>Erro comum:</b> confundir potência média e de pico. Um laser de 1 W médio com pulsos de 10 ns a 10 kHz tem 10 kW de pico, que podem danificar o sensor.</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>As montagens seguram os espelhos e têm parafusos finos para inclinar. Com eles se alinha a cavidade.</p>
<p>Alinhar um laser é como fazer dois espelhos frente a frente se enxergarem exatamente de frente. Um erro da largura de um fio de cabelo basta para apagá-lo.</p>
<p>Um quarto de volta do parafuso pode inclinar o espelho apenas alguns milésimos de grau. Essa precisão é necessária.</p>`,
 est:`<p>Montagens cinemáticas: três pontos de apoio e dois parafusos de passo fino controlam a inclinação em dois eixos sem folga mecânica.</p>
<p class="eq">\\[ \\Delta\\theta = \\frac{p \\cdot n}{d} \\]</p>
<p>\\( p \\) é o passo do parafuso, \\( n \\) o número de voltas e \\( d \\) o braço de alavanca entre o pivô e o parafuso.</p>
<p class="eq">\\[ \\Delta\\theta_{\\mathrm{feixe}} = 2\\,\\Delta\\theta_{\\mathrm{espelho}} \\]</p>
<p>Um espelho inclinado de um ângulo desvia o feixe refletido o dobro. Na cavidade, a inclinação desloca e gira o eixo óptico.</p>
<ul><li>Passo típico: 0.25–0.5 mm (80–100 voltas por polegada em parafusos finos).</li><li>Com \\( p = 0.25\\,\\mathrm{mm} \\) e \\( d = 25\\,\\mathrm{mm} \\): 10 mrad por volta.</li><li>Tolerância de um ressonador estável: dezenas a centenas de µrad.</li></ul>
<p><b>Erro comum:</b> girar parafusos ao acaso. Deve-se alinhar primeiro com um feixe-guia e depois «caminhar o feixe» com dois espelhos de forma sistemática.</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986), cap. 19','']]},

 fibra:{div:`<p>A fibra dopada é um fio de vidro, mais fino que um cabelo, com átomos de itérbio ou érbio no centro. É ali que a luz é amplificada.</p>
<p>É como uma mangueira de luz muito comprida: a luz viaja metros por dentro e ganha força o caminho todo.</p>
<p>Os lasers de fibra de itérbio cortam aço nas fábricas. Alguns passam de 10 kW com um único modo.</p>`,
 est:`<p>Fibra com núcleo dopado com terras raras. Em dupla casca, o bombeio multimodo viaja pela casca interna e é absorvido ao cruzar o núcleo.</p>
<p class="eq">\\[ \\mathrm{NA} = \\sqrt{n_1^2 - n_2^2} \\qquad V = \\frac{2\\pi a}{\\lambda} \\cdot \\mathrm{NA} \\]</p>
<p>\\( n_{1} \\) e \\( n_{2} \\) são os índices do núcleo e da casca, \\( a \\) o raio do núcleo. É monomodo se \\( V \\lt 2.405 \\).</p>
<p class="eq">\\[ \\alpha_{\\mathrm{rev}} \\approx \\alpha_{\\text{núcleo}} \\cdot \\frac{A_{\\text{núcleo}}}{A_{\\mathrm{rev}}} \\]</p>
<p>A absorção do bombeio pela casca escala com a razão de áreas.</p>
<ul><li>Yb: emite 1030–1100 nm; Er: 1530–1610 nm; Tm: ≈ 2 µm.</li><li>Núcleo: 5–30 µm; casca interna: 125–400 µm.</li><li>Comprimento: 1–30 m.</li></ul>
<p><b>Erro comum:</b> confundir a NA do núcleo com a da casca interna. O bombeio usa a segunda, que é muito maior (≈ 0.46).</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>A rede de Bragg traseira é um espelho gravado dentro da própria fibra. Reflete quase toda a luz de uma única cor.</p>
<p>Imagine uma escada com milhares de degraus finíssimos. Cada um reflete um pouquinho, e juntos refletem quase tudo.</p>
<p>As linhas estão separadas por meio micrômetro. São gravadas com luz ultravioleta através de uma máscara.</p>`,
 est:`<p>Modulação periódica do índice no núcleo. Reflete uma banda estreita em torno do comprimento de onda de Bragg e faz o papel do espelho HR do laser de fibra.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{ef}}\\Lambda \\]</p>
<p>\\( n_{\\mathrm{ef}} \\) é o índice efetivo do modo e \\( \\Lambda \\) o período da rede.</p>
<p class="eq">\\[ R_{\\text{máx}} = \\tanh^2(\\kappa L) \\qquad \\kappa = \\frac{\\pi\\,\\Delta n\\,\\eta}{\\lambda} \\]</p>
<p>\\( \\kappa \\) é o coeficiente de acoplamento, \\( L \\) o comprimento da rede, \\( \\Delta n \\) a amplitude da modulação e \\( \\eta \\) a fração de potência no núcleo.</p>
<ul><li>Refletividade traseira: &gt; 99 %; largura: 0.5–3 nm.</li><li>\\( \\Lambda \\approx 0.36\\,\\mathrm{\\mu m} \\) para \\( \\lambda_{\\mathrm{B}} = 1064\\,\\mathrm{nm} \\).</li><li>Sensibilidade: ≈ 10 pm/K e ≈ 1.2 pm/µε perto de 1550 nm.</li></ul>
<p><b>Erro comum:</b> pensar que a rede reflete o bombeio. O bombeio está longe de \\( \\lambda_{\\mathrm{B}} \\) e passa sem vê-la.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings (2.ª ed., 2009)','']]},

 fbg2:{div:`<p>A rede de Bragg de saída é outro espelho dentro da fibra. Este reflete apenas uma parte da luz e deixa sair o resto.</p>
<p>Faz o papel do acoplador de saída, mas sem peças soltas. Tudo fica dentro do vidro e não se desalinha.</p>
<p>Costuma refletir entre 5 % e 20 %. A fibra tem tanto ganho que isso basta.</p>`,
 est:`<p>Rede de Bragg de baixa refletividade que fecha a cavidade e extrai a potência. Sua banda deve cair dentro da banda da rede traseira.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{ef}}\\Lambda \\qquad R = \\tanh^2(\\kappa L) \\]</p>
<p>Usa-se \\( \\kappa L \\) pequeno para obter \\( R \\) baixa.</p>
<p class="eq">\\[ \\Delta\\lambda \\approx \\frac{\\lambda_{\\mathrm{B}}^2}{\\pi n_{\\mathrm{ef}} L} \\cdot \\sqrt{(\\kappa L)^2 + \\pi^2} \\]</p>
<p>Largura de banda entre zeros de uma rede uniforme. Uma rede mais longa dá uma banda mais estreita.</p>
<ul><li>\\( R \\): 5–20 % (alta potência) ou até 50 %.</li><li>Largura: 0.05–1 nm, mais estreita que a rede traseira.</li><li>Um descasamento térmico entre as redes reduz a sobreposição e a potência.</li></ul>
<p><b>Erro comum:</b> acreditar que as duas redes devem ser idênticas. A de saída costuma ser mais estreita para fixar o espectro do laser.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>O carretel enrola os metros de fibra dopada em pouco espaço. Assim um laser de fibra cabe em uma caixa.</p>
<p>É como enrolar uma mangueira de jardim: cabe em um canto, mas se você a dobra demais, a água deixa de passar.</p>
<p>As fibras de alta potência são enroladas em raios de uns 5 a 15 cm. Dobrá-las com cuidado até filtra a luz indesejada.</p>`,
 est:`<p>Suporte que fixa a curvatura da fibra. A curvatura introduz perdas que dependem do modo e serve como filtro modal.</p>
<p class="eq">\\[ \\alpha_{\\mathrm{curv}} \\propto \\exp(-C \\cdot R_{\\mathrm{c}}) \\]</p>
<p>A perda por curvatura cresce exponencialmente ao diminuir o raio \\( R_{\\mathrm{c}} \\); \\( C \\) depende do modo e do guia. Os modos de ordem alta sofrem primeiro.</p>
<p class="eq">\\[ q_{\\mathrm{calor}} = \\frac{P_{\\mathrm{abs}}\\,(1 - \\lambda_{\\mathrm{b}}/\\lambda_{\\mathrm{l}})}{\\ell} \\]</p>
<p>Calor por unidade de comprimento. O carretel também conduz esse calor para fora da fibra.</p>
<ul><li>Raio de enrolamento: 5–15 cm (fibras de área modal grande).</li><li>Fibras de 125 µm toleram raios de poucos cm.</li><li>Calor: dezenas de W/m em lasers de kW.</li></ul>
<p><b>Erro comum:</b> enrolar «o mais apertado possível». Abaixo do raio crítico se perde também o modo fundamental e a fibra pode quebrar.</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>A emenda une duas fibras fundindo-as com um arco elétrico. O combinador junta a luz de vários diodos de bombeio em uma única fibra.</p>
<p>É como soldar dois tubos para que a água passe sem vazamentos. Se ficarem desalinhados, perde-se luz e a junção esquenta.</p>
<p>Uma boa emenda perde menos de 1 % da luz. Um combinador pode juntar 7 ou 19 diodos em uma fibra.</p>`,
 est:`<p>Emenda por fusão entre fibras e combinador de bombeio (N+1)×1: feixes de fibras de bombeio fundidas e afinadas sobre a casca da fibra ativa.</p>
<p class="eq">\\[ \\eta = \\left[\\frac{2w_1w_2}{w_1^2 + w_2^2}\\right]^2 \\]</p>
<p>Acoplamento entre modos gaussianos de raios \\( w_{1} \\) e \\( w_{2} \\) perfeitamente centrados. A perda em dB é \\( -10\\log_{10}\\eta \\).</p>
<p class="eq">\\[ D_{\\text{saída}} \\cdot \\mathrm{NA}_{\\text{saída}} \\ge \\sqrt{N} \\cdot D_{\\mathrm{ent}} \\cdot \\mathrm{NA}_{\\mathrm{ent}} \\]</p>
<p>Conservação do brilho (étendue): não é possível concentrar \\( N \\) fibras em uma menor sem aumentar a NA.</p>
<ul><li>Emenda entre fibras iguais: &lt; 0.05 dB.</li><li>Combinador: transmissão de bombeio &gt; 95 %.</li><li>Uma emenda ruim pode esquentar e queimar o revestimento.</li></ul>
<p><b>Erro comum:</b> ignorar a luz que escapa para o revestimento de polímero. Em alta potência ela deve ser retirada com um removedor de luz da casca.</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>O chip de diodo laser é um cristal semicondutor do tamanho de um grão de sal. Ali a corrente elétrica se converte diretamente em luz laser.</p>
<p>É parente do LED, mas com espelhos nas extremidades. Essa diferença o torna um laser.</p>
<p>Há um em cada leitor de código de barras e em cada apontador. Também bombeiam quase todos os lasers de cristal e de fibra modernos.</p>`,
 est:`<p>Junção p-n (com poços quânticos) onde elétrons e lacunas se recombinam de forma estimulada. A cavidade é formada pelas faces do próprio chip.</p>
<p class="eq">\\[ \\lambda \\approx \\frac{hc}{E_{\\mathrm{g}}} \\;\\to\\; \\lambda(\\mathrm{\\mu m}) \\approx \\frac{1.24}{E_{\\mathrm{g}}(\\mathrm{eV})} \\]</p>
<p>\\( E_{\\mathrm{g}} \\) é a energia da banda proibida efetiva do material ativo.</p>
<p class="eq">\\[ P = \\eta_{\\mathrm{d}}\\left(\\frac{h\\nu}{q}\\right)(I - I_{\\mathrm{lim}}) \\qquad I_{\\mathrm{lim}}(T) = I_0\\,e^{T/T_0} \\]</p>
<p>\\( \\eta_{\\mathrm{d}} \\) é a eficiência diferencial externa, \\( I \\) a corrente e \\( T_{0} \\) a temperatura característica.</p>
<ul><li>AlGaInP: 635–690 nm; GaAs/AlGaAs: 780–870 nm; InGaAs: 900–1100 nm; InGaAsP: 1300–1550 nm.</li><li>Comprimento da cavidade: 0.3–5 mm.</li><li>Inclinação: ≈ 1 W/A perto de 900 nm.</li><li>\\( T_{0} \\): 50–200 K.</li></ul>
<p><b>Erro comum:</b> alimentá-lo com tensão fixa. É preciso controlar a corrente; um pico breve ou uma descarga eletrostática o destrói.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine e Mašanović, Diode Lasers and Photonic Integrated Circuits (2.ª ed., 2012)','']]},

 caras:{div:`<p>As faces do chip são suas duas extremidades. Funcionam como os espelhos do diodo laser.</p>
<p>Obtêm-se partindo o cristal, como quando se corta um vidro riscando-o. A superfície fica lisa em nível atômico.</p>
<p>Uma face sem revestimento já reflete cerca de um terço da luz. Com camadas especiais, uma vira quase espelho total e a outra deixa sair o feixe.</p>`,
 est:`<p>Facetas obtidas por clivagem ao longo de planos cristalinos. Formam um ressonador Fabry-Pérot curto, muitas vezes com revestimentos HR e AR.</p>
<p class="eq">\\[ R = \\left(\\frac{n - 1}{n + 1}\\right)^2 \\]</p>
<p>Reflexão de Fresnel em incidência normal; com \\( n \\approx 3.5 \\) resulta \\( R \\approx 0.31 \\).</p>
<p class="eq">\\[ \\Delta\\lambda = \\frac{\\lambda^2}{2n_{\\mathrm{g}}L} \\]</p>
<p>Separação dos modos longitudinais, com \\( n_{\\mathrm{g}} \\) o índice de grupo e \\( L \\) o comprimento do chip.</p>
<ul><li>Face traseira: \\( R \\approx 90\\text{–}98\\,\\% \\); face frontal: \\( R \\approx 1\\text{–}10\\,\\% \\) em diodos de potência.</li><li>\\( n_{\\mathrm{g}} \\approx 4 \\); com \\( L = 1\\,\\mathrm{mm} \\) e \\( \\lambda = 980\\,\\mathrm{nm} \\): \\( \\Delta \\lambda \\approx 0.12\\,\\mathrm{nm} \\).</li><li>O dano óptico catastrófico (COD) na face limita a potência.</li></ul>
<p><b>Erro comum:</b> acreditar que o chip precisa de espelhos externos. As próprias faces dão a realimentação porque o ganho do semicondutor é muito alto.</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>O dissipador afasta o calor do chip. Um diodo laser converte em luz cerca da metade da energia; a outra metade é calor.</p>
<p>É como o radiador de um carro: sem ele, o motor superaquece em minutos.</p>
<p>Se o chip esquenta, sua cor muda e sua vida útil encurta. Por isso ele é colado com solda de ouro e estanho a bases de cobre ou cerâmica.</p>`,
 est:`<p>Submontagem e dissipador que conduzem o calor da zona ativa. Busca-se resistência térmica baixa e coeficiente de dilatação compatível.</p>
<p class="eq">\\[ \\Delta T_{\\mathrm{j}} = R_{\\mathrm{th}} \\cdot P_{\\mathrm{dis}}, \\qquad P_{\\mathrm{dis}} = IV - P_{\\text{ópt}} \\]</p>
<p>\\( \\Delta T_{\\mathrm{j}} \\) é o aumento de temperatura da junção, \\( R_{\\mathrm{th}} \\) a resistência térmica (K/W) e \\( P_{\\mathrm{dis}} \\) a potência dissipada.</p>
<p class="eq">\\[ \\frac{d\\lambda}{dT} \\approx 0.3\\,\\mathrm{nm/K} \\qquad \\text{(GaAs, diodos Fabry-Pérot)} \\]</p>
<p>O deslocamento com a temperatura acompanha a banda proibida.</p>
<ul><li>\\( R_{\\mathrm{th}} \\): 1–10 K/W para um emissor; ≈ 0.3–1 K/W para uma barra.</li><li>Materiais: Cu, CuW, AlN, diamante CVD; solda AuSn.</li><li>Eficiência elétrica: 50–70 %.</li></ul>
<p><b>Erro comum:</b> fixar a temperatura do invólucro e supor fixa a do chip. A junção está mais quente e sua temperatura muda com a corrente.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>A lente colimadora endireita a luz que sai do diodo. Sem ela, o feixe se abriria como um leque.</p>
<p>A saída do chip é uma fenda finíssima. Por isso a luz se abre muito em uma direção e pouco na outra, como a água de uma mangueira amassada.</p>
<p>Costuma ser uma lente cilíndrica de menos de um milímetro, colada quase em cima do chip.</p>`,
 est:`<p>Óptica que colima o feixe muito astigmático do diodo. A zona ativa mede ≈ 1 µm de altura e de 1 a 100 µm de largura.</p>
<p class="eq">\\[ \\theta \\approx \\frac{\\lambda}{\\pi w_0} \\qquad \\text{(semiângulo, feixe gaussiano)} \\]</p>
<p>\\( w_{0} \\) é o raio da cintura. Por isso o eixo rápido (vertical) diverge muito mais que o eixo lento.</p>
<p class="eq">\\[ D \\approx 2f\\tan\\theta_{1/2} \\]</p>
<p>\\( D \\) é o diâmetro do feixe colimado, \\( f \\) a distância focal e \\( \\theta_{1/2} \\) o semiângulo de divergência.</p>
<ul><li>Eixo rápido: 30–40° (FWHM); eixo lento: 6–12°.</li><li>Colimador de eixo rápido (FAC): \\( f \\approx 0.1\\text{–}1\\,\\mathrm{mm} \\), asférico.</li><li>Usa-se também um colimador de eixo lento ou prismas anamórficos.</li></ul>
<p><b>Erro comum:</b> esperar um feixe redondo com uma só lente esférica. O feixe sai elíptico e astigmático, e cada eixo exige sua própria correção.</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>O jato de corante é uma lâmina fina de líquido que flui em alta velocidade. O corante dissolvido é o meio ativo.</p>
<p>É como um jato de água plano de uma fonte, mas de um corante fluorescente que brilha com a luz do bombeio.</p>
<p>Com corantes diferentes se cobre todo o visível. A rodamina 6G, a mais usada, emite amarelo-alaranjado.</p>`,
 est:`<p>Lâmina líquida livre, sem janelas, em ângulo de Brewster. O fluxo renova as moléculas antes que se acumulem no estado tripleto ou se degradem.</p>
<p class="eq">\\[ t_{\\text{trânsito}} = \\frac{2w}{v} \\]</p>
<p>\\( w \\) é o raio do foco de bombeio e \\( v \\) a velocidade do jato. Deve ser menor que o tempo de formação de tripletos.</p>
<p class="eq">\\[ g = \\sigma_{\\mathrm{e}}N_1 - \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\]</p>
<p>\\( \\sigma_{\\mathrm{e}} \\) é a seção de emissão, \\( N_{1} \\) a população do singleto excitado e \\( \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\) a absorção a partir do tripleto.</p>
<ul><li>Espessura: 0.1–0.3 mm; velocidade: ≈ 10 m/s.</li><li>Concentração: 10⁻⁴–10⁻³ mol/L.</li><li>Rodamina 6G: ≈ 560–640 nm.</li></ul>
<p><b>Erro comum:</b> acreditar que o fluxo só resfria. Sua função principal em contínuo é retirar as moléculas presas no tripleto.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer (ed.), Dye Lasers (3.ª ed., 1990)','']]},

 bombacol:{div:`<p>A bomba de circulação move o corante de um reservatório até o bocal do jato e de volta.</p>
<p>É como a bomba de um aquário: mantém o líquido sempre em movimento e o faz passar por um filtro.</p>
<p>O reservatório tem de meio litro a vários litros. Assim a mesma molécula é usada pouco antes de descansar.</p>`,
 est:`<p>Bomba (de engrenagens ou centrífuga) que dá pressão estável ao bocal. O ruído de pressão vira ruído de amplitude no laser.</p>
<p class="eq">\\[ v \\approx \\sqrt{\\frac{2\\Delta p}{\\rho}} \\]</p>
<p>Equação de Bernoulli: \\( \\Delta p \\) é a queda de pressão no bocal e \\( \\rho \\) a densidade do solvente.</p>
<p class="eq">\\[ Q = v \\cdot A_{\\mathrm{bocal}} \\]</p>
<p>\\( Q \\) é a vazão e \\( A_{\\mathrm{bocal}} \\) a área de saída do bocal.</p>
<ul><li>Pressão: 1–10 bar.</li><li>Solvente: etilenoglicol (\\( \\rho \\approx 1.1\\,\\mathrm{g/cm^3} \\)), por sua viscosidade.</li><li>Filtro de ≈ 1 µm para evitar partículas no jato.</li></ul>
<p><b>Erro comum:</b> ignorar as bolhas e pulsações. Uma bolha no jato espalha o feixe e apaga o laser por um instante.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>As janelas de Brewster fecham as extremidades do tubo. Estão inclinadas em um ângulo preciso.</p>
<p>Nesse ângulo, a luz que vibra em certa direção passa sem refletir nada. É como se o vidro ficasse invisível para ela.</p>
<p>Por isso muitos lasers de gás saem polarizados. É o mesmo efeito que os óculos de sol polarizados usam contra os reflexos.</p>`,
 est:`<p>Janelas inclinadas no ângulo de Brewster: a polarização p não sofre reflexão. A s perde em cada superfície e fica suprimida.</p>
<p class="eq">\\[ \\tan\\theta_{\\mathrm{B}} = n \\]</p>
<p>\\( \\theta_{\\mathrm{B}} \\) é medido a partir da normal e \\( n \\) é o índice da janela (com ar do outro lado).</p>
<p class="eq">\\[ R_{\\mathrm{s}} = \\frac{\\sin^2(\\theta_{\\mathrm{i}} - \\theta_{\\mathrm{t}})}{\\sin^2(\\theta_{\\mathrm{i}} + \\theta_{\\mathrm{t}})} \\qquad R_{\\mathrm{p}}(\\theta_{\\mathrm{B}}) = 0 \\]</p>
<p>Fórmulas de Fresnel. \\( \\theta_{\\mathrm{t}} \\) é o ângulo refratado.</p>
<ul><li>Sílica fundida \\( (n \\approx 1.45) \\): \\( \\theta_{\\mathrm{B}} \\approx 55.4^\\circ \\); \\( R_{\\mathrm{s}} \\approx 13\\,\\% \\) por superfície.</li><li>ZnSe em CO₂ \\( (n \\approx 2.4) \\): \\( \\theta_{\\mathrm{B}} \\approx 67^\\circ \\).</li><li>Perda para p: limitada por desajuste angular e sujeira.</li></ul>
<p><b>Erro comum:</b> acreditar que a janela absorve a luz s. Ela apenas a reflete para fora do eixo; essa perda impede que a polarização s alcance o limiar.</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>A camisa de resfriamento é um tubo externo por onde circula água. Ela retira o calor que o laser produz.</p>
<p>Funciona como o sistema de arrefecimento de um carro: a água passa, leva o calor embora e sai mais morna.</p>
<p>Um laser de CO₂ de 100 W precisa de água circulando o tempo todo. Sem ela, o tubo perde potência em minutos.</p>`,
 est:`<p>Envoltório com circulação de refrigerante (água deionizada) ao redor do tubo ou da barra. Mantém estável a temperatura do gás ou do cristal.</p>
<p class="eq">\\[ P_{\\mathrm{calor}} = \\dot{m}\\,c_{\\mathrm{p}}\\,\\Delta T \\]</p>
<p>\\( \\dot{m} \\) é a vazão mássica, \\( c_{\\mathrm{p}} \\) o calor específico (água ≈ 4.18 kJ/(kg·K)) e \\( \\Delta T \\) a diferença entre saída e entrada.</p>
<p class="eq">\\[ \\eta_{\\mathrm{laser}} = \\frac{P_{\\text{saída}}}{P_{\\text{elét}}} \\;\\to\\; P_{\\mathrm{calor}} \\approx (1 - \\eta)\\,P_{\\text{elét}} \\]</p>
<p>Quase toda a potência elétrica que não sai como feixe termina na água.</p>
<ul><li>CO₂: eficiência 10–20 %; resfriamento a 15–25 °C.</li><li>Vazão: 1–10 L/min.</li><li>Com 1 L/min e \\( \\Delta T = 5\\,\\mathrm{K} \\), retiram-se ≈ 350 W.</li></ul>
<p><b>Erro comum:</b> usar água da torneira. Os íons conduzem corrente em zonas de alta tensão e formam depósitos que bloqueiam o fluxo.</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>A câmara de descarga do laser de excímero é uma caixa metálica cheia de gás sob pressão. Dentro, uma descarga elétrica brevíssima atravessa o gás.</p>
<p>O gás forma moléculas que só existem enquanto estão excitadas. Ao emitir luz, elas se desfazem de imediato.</p>
<p>Esses lasers emitem ultravioleta. São usados para fabricar chips de computador e para a cirurgia de miopia.</p>`,
 est:`<p>Recinto com descarga transversal de alta pressão e pré-ionização. O meio é um dímero excitado de gás nobre e halogênio (KrF*, ArF*, XeCl*).</p>
<p class="eq">\\[ \\mathrm{Kr}^* + \\mathrm{F_2} \\to \\mathrm{KrF}^* + \\mathrm{F} \\qquad \\mathrm{KrF}^* \\to \\mathrm{Kr} + \\mathrm{F} + h\\nu \\]</p>
<p>O estado inferior é repulsivo e se dissocia em ≈ 1 ps, de modo que a inversão é automática.</p>
<p class="eq">\\[ E_{\\text{fóton}}(\\mathrm{eV}) \\approx \\frac{1240}{\\lambda(\\mathrm{nm})} \\]</p>
<p>KrF em 248 nm dá fótons de 5.0 eV; ArF em 193 nm, de 6.4 eV.</p>
<ul><li>ArF 193 nm, KrF 248 nm, XeCl 308 nm, XeF 351 nm.</li><li>Pressão: 2–4 bar, sobretudo Ne ou He; halogênio ≈ 0.1 %.</li><li>Pulsos: 10–30 ns; 10 Hz a 6 kHz; energias de mJ a J.</li></ul>
<p><b>Erro comum:</b> pensar que «excímero» é sempre um dímero de átomos iguais. Os usados na prática são exciplexos, de duas espécies diferentes.</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 camara:{div:`<p>A câmara de reação é onde dois gases se misturam e reagem. A própria reação química produz as moléculas excitadas.</p>
<p>É como uma fogueira que, em vez de calor, dá luz ordenada. Não precisa de tomada: a energia vem dos produtos químicos.</p>
<p>O laser de fluoreto de hidrogênio emite infravermelho perto de 2.7 µm. Foi testado como arma com potências de megawatts.</p>`,
 est:`<p>Zona de mistura onde uma reação exotérmica deixa os produtos em estados vibracionais altos. O exemplo típico é o laser de HF.</p>
<p class="eq">\\[ \\mathrm{F} + \\mathrm{H_2} \\to \\mathrm{HF}(v) + \\mathrm{H} \\qquad (\\Delta H \\approx -132\\,\\mathrm{kJ/mol}) \\]</p>
<p>\\( v \\) é o nível vibracional. A reação favorece \\( v = 2 \\) e 3, o que dá inversão entre níveis vibracionais.</p>
<p class="eq">\\[ \\nu_{\\mathrm{P}}(J) = \\nu_v - (B' + B'')J + (B' - B'')J^2 \\]</p>
<p>Ramo P da transição vibro-rotacional. Pode haver ganho com inversão parcial, mesmo sem inversão vibracional total.</p>
<ul><li>HF: 2.6–3.0 µm; DF: 3.6–4.2 µm.</li><li>COIL (oxigênio-iodo): 1.315 µm.</li><li>Pressão na cavidade: poucos mbar a dezenas de mbar.</li></ul>
<p><b>Erro comum:</b> supor que a luz sai da combustão. É emissão estimulada entre níveis vibracionais das moléculas produzidas.</p>`,
 refs:[['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 toberas:{div:`<p>Os bocais aceleram o gás a velocidades supersônicas antes que chegue à zona do laser.</p>
<p>Ao se expandir tão rápido, o gás esfria, como um spray que parece frio ao sair da lata.</p>
<p>O gás frio esvazia os níveis baixos de energia. Assim fica mais fácil ter mais moléculas em cima do que embaixo.</p>`,
 est:`<p>Conjunto de bocais convergentes-divergentes. Expandem o gás para baixar sua temperatura e pressão, e congelam a distribuição vibracional.</p>
<p class="eq">\\[ \\frac{T}{T_0} = \\left[1 + \\frac{(\\gamma - 1)M^2}{2}\\right]^{-1} \\]</p>
<p>Expansão isentrópica: \\( T_{0} \\) é a temperatura de estagnação, \\( M \\) o número de Mach e \\( \\gamma \\) a razão de calores específicos.</p>
<p class="eq">\\[ \\frac{A}{A^*} = \\frac{1}{M}\\left[\\frac{2}{\\gamma + 1}\\left(1 + \\frac{(\\gamma - 1)M^2}{2}\\right)\\right]^{\\frac{\\gamma + 1}{2(\\gamma - 1)}} \\]</p>
<p>A* é a área da garganta. Ela fixa o Mach de saída.</p>
<ul><li>Mach de saída: 2–4.</li><li>Temperatura após a expansão: ≈ 100–400 K.</li><li>Também são usados em lasers gasodinâmicos de CO₂.</li></ul>
<p><b>Erro comum:</b> acreditar que o bocal só transporta gás. O resfriamento por expansão é chave para a inversão e para estreitar a linha.</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>A exaustão tira os gases usados da câmara do laser. Mantém o fluxo contínuo e baixa a pressão.</p>
<p>É como o cano de escape de um carro: sem ele, os gases se acumulariam e o motor engasgaria.</p>
<p>Em um laser químico os gases de saída são tóxicos e corrosivos, como o fluoreto de hidrogênio. É preciso tratá-los antes de liberá-los.</p>`,
 est:`<p>Difusor e sistema de vácuo ou ejetores que recuperam pressão e retiram os produtos da reação. Evitam a desativação por colisões e o bloqueio térmico.</p>
<p class="eq">\\[ \\dot{m} = \\rho\\,v\\,A \\]</p>
<p>Vazão mássica que deve ser evacuada continuamente: densidade vezes velocidade vezes área.</p>
<p class="eq">\\[ \\frac{p_{\\text{saída}}}{p_{\\mathrm{cav}}} \\gt 1 \\qquad \\text{(recuperação no difusor)} \\]</p>
<p>O difusor desacelera o fluxo supersônico e eleva sua pressão para descarregá-lo.</p>
<ul><li>Pressão na cavidade: poucos mbar a dezenas de mbar.</li><li>Gases: HF, He, DF; exigem lavagem química.</li><li>Sistemas de alta potência consomem kg de reagentes por segundo.</li></ul>
<p><b>Erro comum:</b> ver a exaustão como algo secundário. Se a pressão sobe, o HF frio desativa as moléculas excitadas e o ganho cai.</p>`,
 refs:[['Svelto, Principles of Lasers (5.ª ed., 2010), cap. 10','']]},

 canon:{div:`<p>O acelerador lança elétrons quase à velocidade da luz. Esses elétrons são o «meio ativo» do laser de elétrons livres.</p>
<p>É como uma pista de lançamento muito longa: cada trecho dá um empurrão elétrico nos elétrons.</p>
<p>Os maiores lasers de raios X usam aceleradores de mais de um quilômetro. Com eles se filmam moléculas em movimento.</p>`,
 est:`<p>Canhão de elétrons (fotoinjetor) seguido de um acelerador linear de radiofrequência. Produz feixes de alta energia, baixa emitância e alta corrente de pico.</p>
<p class="eq">\\[ \\gamma = \\frac{E}{m_{\\mathrm{e}}c^2} = 1 + \\frac{E_{\\mathrm{k}}}{0.511\\,\\mathrm{MeV}} \\]</p>
<p>\\( \\gamma \\) é o fator de Lorentz, \\( E \\) a energia total e \\( E_{\\mathrm{k}} \\) a energia cinética do elétron.</p>
<p class="eq">\\[ \\varepsilon_{\\mathrm{n}} \\le \\frac{\\gamma\\lambda}{4\\pi} \\]</p>
<p>Critério aproximado: a emitância normalizada \\( \\varepsilon_{\\mathrm{n}} \\) deve ser comparável ou menor que a do feixe de luz para haver ganho eficiente.</p>
<ul><li>FEL infravermelhos: 10–100 MeV.</li><li>FEL de raios X duros: 6–17.5 GeV (LCLS, European XFEL).</li><li>Corrente de pico: 1–5 kA; \\( \\varepsilon_{\\mathrm{n}} \\approx 0.3\\text{–}1\\,\\mathrm{mm\\cdot mrad} \\).</li></ul>
<p><b>Erro comum:</b> pensar que os elétrons passam entre níveis atômicos. Eles estão livres; o comprimento de onda é fixado por sua energia e pelo ondulador.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang e Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>O ondulador é uma longa fila de ímãs com polos alternados. Faz os elétrons ziguezaguearem ao passar.</p>
<p>Cada vez que um elétron muda de direção, emite luz. É como um esquiador de slalom que lança lampejos a cada curva.</p>
<p>Quanto mais rápidos os elétrons, menor o comprimento de onda da luz. Assim se chega até os raios X.</p>`,
 est:`<p>Arranjo periódico de ímãs que impõe um movimento transversal senoidal. A interação com a luz agrupa os elétrons (microbunching) e produz emissão coerente.</p>
<p class="eq">\\[ \\lambda = \\frac{\\lambda_{\\mathrm{u}}\\,(1 + K^2/2)}{2\\gamma^2} \\]</p>
<p>\\( \\lambda_{\\mathrm{u}} \\) é o período do ondulador, \\( \\gamma \\) o fator de Lorentz e \\( K \\) o parâmetro do ondulador.</p>
<p class="eq">\\[ K = \\frac{eB_0\\lambda_{\\mathrm{u}}}{2\\pi m_{\\mathrm{e}}c} \\approx 0.934 \\cdot B_0[\\mathrm{T}] \\cdot \\lambda_{\\mathrm{u}}[\\mathrm{cm}] \\]</p>
<p>\\( B_{0} \\) é o campo magnético máximo no eixo.</p>
<ul><li>\\( \\lambda_{\\mathrm{u}} \\): 1–10 cm; \\( K \\approx 1\\text{–}4 \\).</li><li>Comprimento: alguns metros (infravermelho) a mais de 100 m (raios X).</li><li>Exemplo: \\( \\gamma \\approx 2\\times10^{4} \\), \\( \\lambda_{\\mathrm{u}} = 3\\,\\mathrm{cm} \\), \\( K = 3 \\to \\lambda \\approx 0.2\\,\\mathrm{nm} \\).</li></ul>
<p><b>Erro comum:</b> esquecer o fator \\( 2\\gamma^2 \\). A contração relativística e o efeito Doppler reduzem o período de centímetros a nanômetros.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang e Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>O absorvedor do feixe recebe os elétrons depois de terem produzido a luz. Ele os freia de forma segura.</p>
<p>É como a rede no fim de um estande de tiro: detém o que já não serve antes que cause dano.</p>
<p>Os elétrons carregam muita energia. Ao frear produzem calor e radiação, por isso o absorvedor fica enterrado em concreto.</p>`,
 est:`<p>Bloco de material de baixo número atômico, resfriado e cercado por blindagem. Absorve a energia do feixe de elétrons e contém a radiação secundária.</p>
<p class="eq">\\[ P = E_{\\mathrm{feixe}} \\cdot \\bar{I} \\]</p>
<p>Potência depositada: energia por elétron (em eV, numericamente V) vezes a corrente média \\( \\bar{I} \\).</p>
<p class="eq">\\[ X_0\\text{: comprimento de radiação; } \\quad I(x) \\propto e^{-x/X_0} \\]</p>
<p>Os elétrons de alta energia perdem energia por bremsstrahlung em distâncias da ordem de \\( X_{0} \\), gerando cascatas.</p>
<ul><li>Materiais: grafite, alumínio, cobre; resfriamento por água.</li><li>\\( X_{0} \\): ≈ 19 cm no grafite, ≈ 1.4 cm no cobre.</li><li>Potências: W a centenas de kW.</li></ul>
<p><b>Erro comum:</b> pensar que basta deter os elétrons. As cascatas produzem raios gama e nêutrons que exigem blindagem espessa.</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>O cristal duplicador converte luz infravermelha em luz com a metade do comprimento de onda. Assim o infravermelho de 1064 nm vira verde de 532 nm.</p>
<p>É como se dois fótons se fundissem em um com o dobro da energia. A cor muda sem perder a ordem do feixe.</p>
<p>Os apontadores verdes têm um cristal assim, muitas vezes de KTP. Por isso podem emitir algum infravermelho perigoso se faltar o filtro.</p>`,
 est:`<p>Cristal não linear não centrossimétrico. Gera segundo harmônico (SHG) por meio da suscetibilidade de segunda ordem \\( \\chi^{(2)} \\).</p>
<p class="eq">\\[ \\Delta k = k_{2\\omega} - 2k_{\\omega} = 0 \\;\\Leftrightarrow\\; n(2\\omega) = n(\\omega) \\]</p>
<p>Casamento de fases: obtido com birrefringência, escolhendo ângulo, polarização e temperatura.</p>
<p class="eq">\\[ \\eta_{\\mathrm{SHG}} \\propto d_{\\mathrm{ef}}^2\\,L^2\\,I_{\\omega} \\cdot \\operatorname{sinc}^2(\\Delta k L/2) \\qquad L_{\\mathrm{c}} = \\pi/\\Delta k \\]</p>
<p>Eficiência em baixa conversão: \\( d_{\\mathrm{ef}} \\) é o coeficiente não linear efetivo, \\( L \\) o comprimento, \\( I_{\\omega} \\) a intensidade fundamental e \\( L_{\\mathrm{c}} \\) o comprimento de coerência.</p>
<ul><li>KTP (KTiOPO₄), tipo II para 1064→532 nm: \\( d_{\\mathrm{ef}} \\approx 3\\,\\mathrm{pm/V} \\).</li><li>Comprimento: 2–10 mm.</li><li>Outros: LBO, BBO, PPLN (quase-casamento de fases).</li></ul>
<p><b>Erro comum:</b> acreditar que a conversão cresce sem fim com \\( L \\). Se \\( \\Delta k \\neq 0 \\), a potência oscila com período \\( 2L_{\\mathrm{c}} \\); e em pulsos curtos a aceitância espectral também limita.</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics (3.ª ed., 2008), cap. 2','']]},

 sesam:{div:`<p>O espelho absorvedor saturável é um espelho que, no início, absorve um pouco de luz. Quando a luz é muito intensa, deixa de absorver e reflete mais.</p>
<p>É como uma porta que só se abre com um empurrão forte. Os lampejos intensos passam; a luz fraca fica.</p>
<p>Com ele se obtêm pulsos de picossegundos ou femtossegundos. São tão curtos que a luz avança menos de um milímetro durante um deles.</p>`,
 est:`<p>Espelho semicondutor (SESAM): um espelho de Bragg com poços quânticos absorventes. Sua perda diminui com a fluência e favorece os picos intensos (travamento de modos passivo).</p>
<p class="eq">\\[ \\alpha(I) = \\frac{\\alpha_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>Absorção saturável para luz contínua: \\( \\alpha_{0} \\) é a absorção não saturada e \\( I_{\\mathrm{sat}} \\) a intensidade de saturação.</p>
<p class="eq">\\[ E_{\\mathrm{p}}^2 \\gt E_{\\mathrm{sat,L}}\\,E_{\\mathrm{sat,A}}\\,\\Delta R \\]</p>
<p>Critério contra o travamento de modos com Q-switch: \\( E_{\\mathrm{p}} \\) é a energia do pulso intracavidade, \\( E_{\\mathrm{sat,L}} \\) e \\( E_{\\mathrm{sat,A}} \\) as energias de saturação do meio e do absorvedor e \\( \\Delta R \\) a profundidade de modulação.</p>
<ul><li>Profundidade de modulação \\( \\Delta R \\): 0.1–10 %.</li><li>Fluência de saturação: 10–100 µJ/cm².</li><li>Tempo de recuperação: ps a dezenas de ps.</li></ul>
<p><b>Erro comum:</b> acreditar que a duração do pulso é igual ao tempo de recuperação. Em sólidos obtêm-se pulsos mais curtos graças à dispersão e a efeitos de sóliton.</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>A microcavidade é um laser completo em um cristal de menos de um milímetro. Os espelhos são depositados nas duas faces.</p>
<p>É tão curta que só cabe um «tom» de luz. Como uma corda de violão muito curta que dá uma nota limpa e aguda.</p>
<p>Esses lasers cabem na ponta de um dedo. São usados em apontadores verdes, medição de distâncias e LIDAR.</p>`,
 est:`<p>Laser de microchip: meio ativo muito delgado com revestimentos diretos, muitas vezes unido a um absorvedor saturável ou a um cristal duplicador.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2nL} \\]</p>
<p>Com \\( L \\) muito pequeno, a separação entre modos supera a largura do ganho e oscila um único modo longitudinal.</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2nL}{c\\delta} \\]</p>
<p>O tempo de vida do fóton é muito curto. Com Q-switch passivo dá pulsos de sub-ns.</p>
<ul><li>Nd:YVO₄: \\( L \\approx 0.2\\text{–}1\\,\\mathrm{mm} \\); \\( n \\approx 2.17 \\).</li><li>\\( L = 0.5\\,\\mathrm{mm} \\), \\( n = 2.17 \\): \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 140\\,\\mathrm{GHz} \\).</li><li>Nd:YAG + Cr⁴⁺:YAG: pulsos de 0.3–2 ns.</li></ul>
<p><b>Erro comum:</b> pensar que «pequeno» implica pouca potência de pico. Os pulsos sub-ns de µJ alcançam kW de potência de pico.</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>A objetiva de microscópio é um conjunto de lentes que concentra o feixe em um ponto minúsculo.</p>
<p>É a mesma peça que os microscópios do laboratório escolar usam, mas aqui é usada ao contrário: para focalizar luz em vez de para ver.</p>
<p>Com ela se injeta luz laser em uma fibra de poucos micrômetros ou se corta material com precisão de mícrons.</p>`,
 est:`<p>Sistema de lentes corrigido de aberrações, com grande abertura numérica. Focaliza o feixe perto do limite de difração.</p>
<p class="eq">\\[ \\mathrm{NA} = n\\sin\\theta \\]</p>
<p>\\( n \\) é o índice do meio entre a lente e a amostra e \\( \\theta \\) o semiângulo do cone de luz.</p>
<p class="eq">\\[ d = \\frac{1.22\\,\\lambda}{\\mathrm{NA}} \\qquad w_0 \\approx \\frac{\\lambda}{\\pi\\,\\mathrm{NA}} \\]</p>
<p>\\( d \\) é o diâmetro até o primeiro zero do disco de Airy (pupila cheia). \\( w_{0} \\) é a cintura de um feixe gaussiano na aproximação paraxial.</p>
<p class="eq">\\[ M = \\frac{f_{\\mathrm{tubo}}}{f_{\\mathrm{obj}}} \\]</p>
<p>A ampliação nominal depende da distância focal do tubo do fabricante (por exemplo, 180 ou 200 mm).</p>
<ul><li>10×: \\( \\mathrm{NA} \\approx 0.25 \\); 40×: \\( \\mathrm{NA} \\approx 0.65 \\); 100× de imersão: \\( \\mathrm{NA} \\approx 1.25\\text{–}1.4 \\).</li><li>Distância de trabalho: de 0.1 mm a mais de 10 mm.</li><li>Fibra monomodo em 633 nm: diâmetro de modo ≈ 4 µm.</li></ul>
<p><b>Erro comum:</b> escolher a objetiva pela ampliação. Para acoplar a uma fibra importa igualar o tamanho do foco e a NA da fibra.</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
