/* Piece sheets (en): div = outreach, est = student. Equations in LaTeX, rendered offline with lib/katex. */
(window.TEXTOS=window.TEXTOS||{}).en.piezasInfo={
 hr:{div:`<p>The high reflector closes one end of the laser. It sends almost all the light back into the gain medium so it keeps growing.</p>
<p>It is like the wall of a handball court: the ball comes back again and again, and gets another hit on every trip.</p>
<p>It is not a bathroom mirror. It is made of dozens of very thin layers of glass and oxides. It can reflect more than 99.9% of the light of a single color.</p>`,
 est:`<p>High-reflectivity (HR) dielectric mirror that defines one end of the resonator. It is usually a stack of quarter-wave layers with alternating high and low indices.</p>
<p class="eq">\\[ \\delta = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\]</p>
<p>\\( \\delta \\) is the logarithmic loss per round trip; \\( R_{1} \\) and \\( R_{2} \\) are the mirror reflectivities; \\( \\delta_{\\mathrm{int}} \\) lumps together internal losses (scattering, absorption).</p>
<p class="eq">\\[ M = \\begin{pmatrix} 1 & 0 \\\\ -\\frac{2}{R_{\\mathrm{c}}} & 1 \\end{pmatrix} \\qquad g = 1 - \\frac{L}{R_{\\mathrm{c}}} \\]</p>
<p>A mirror of radius \\( R_{\\mathrm{c}} \\) acts as a lens of focal length \\( f = R_{\\mathrm{c}}/2 \\). The parameter \\( g \\) enters the stability condition \\( 0 \\le g_{1}g_{2} \\le 1 \\), with \\( L \\) the cavity length.</p>
<ul><li>Reflectivity: 99.5% to more than 99.9%.</li><li>Typical stack: 15 to 40 layers (SiO₂/Ta₂O₅ or SiO₂/TiO₂).</li><li>Radii of curvature: flat to a few meters.</li><li>In end pumping it is usually dichroic: it reflects the laser and transmits the pump.</li></ul>
<p><b>Common mistake:</b> believing that a "100%" mirror is possible, or that a metal mirror is enough. A silver mirror (about 97%) adds about 30 times more loss than a 99.9% dielectric one.</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986), ch. 19','']]},

 oc:{div:`<p>The output coupler is the mirror where the beam comes out. It reflects most of the light and lets a small fraction escape.</p>
<p>It is like the gate of a dam: if you open it a little, the water builds up; if you open it too much, the reservoir never fills.</p>
<p>In a pointer or a crystal laser it usually lets through between 1% and 10% of the light. In an excimer laser it can let out up to 90%, because its gain is enormous.</p>`,
 est:`<p>Partially transmitting mirror that extracts useful power from the resonator. Its transmission \\( T = 1 - R \\) sets the useful loss per round trip.</p>
<p class="eq">\\[ P_{\\mathrm{out}} = T \\cdot P_{\\mathrm{int}} \\]</p>
<p>\\( P_{\\mathrm{int}} \\) is the power circulating inside the cavity that is incident on the coupler.</p>
<p class="eq">\\[ 2g_0\\ell = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\qquad \\text{(threshold)} \\]</p>
<p>\\( g_{0} \\) is the small-signal gain per unit length and \\( \\ell \\) the length of the medium. There is an optimum transmission: with small \\( T \\), power is wasted on internal losses; with large \\( T \\), threshold is not reached.</p>
<ul><li>He-Ne: \\( T \\approx 1\\,\\% \\).</li><li>CW Nd:YAG: \\( T \\approx 5\\,\\% \\) to 20%.</li><li>CO₂: \\( T \\approx 10\\,\\% \\) to 50%.</li><li>Excimers: \\( R \\approx 10\\,\\% \\) to 30%.</li></ul>
<p><b>Common mistake:</b> thinking that more transmission always gives more power. The \\( P_{\\mathrm{out}}(T) \\) curve has a maximum that depends on the gain and on the internal losses.</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986), ch. 12','']]},

 medio:{div:`<p>The gain medium is the heart of the laser. It can be a crystal, a gas or a liquid with a dye. This is where light is multiplied.</p>
<p>Imagine a row of standing dominoes. The pump stands them up and a passing photon knocks them all down in the same direction.</p>
<p>Every new photon is an exact copy of the one that triggered it: same color, same direction, same rhythm. That is why the beam is so orderly.</p>
<p>The most famous crystal is Nd:YAG, which emits infrared at 1064 nm. It is used in surgery, welding and metal marking.</p>`,
 est:`<p>Material with an optical transition in which pumping creates a population inversion. Stimulated emission amplifies the light passing through it.</p>
<p class="eq">\\[ g = \\sigma(N_2 - N_1) \\approx \\sigma N_2 \\qquad \\text{(four-level system)} \\]</p>
<p>\\( \\sigma \\) is the stimulated-emission cross section (cm²) and \\( N_{2} \\), \\( N_{1} \\) are the upper and lower population densities (cm⁻³).</p>
<p class="eq">\\[ I_{\\mathrm{sat}} = \\frac{h\\nu}{\\sigma\\tau} \\qquad g = \\frac{g_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>\\( \\tau \\) is the lifetime of the upper level. The gain saturates when the intensity approaches \\( I_{\\mathrm{sat}} \\).</p>
<ul><li>Nd:YAG: \\( \\sigma \\approx 2.8\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 230\\,\\mathrm{\\mu s} \\), \\( \\lambda = 1064\\,\\mathrm{nm} \\).</li><li>Ti:sapphire: \\( \\sigma \\approx 3\\times10^{-19}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 3.2\\,\\mathrm{\\mu s} \\), tunable 650–1100 nm.</li><li>He-Ne: \\( \\lambda = 632.8\\,\\mathrm{nm} \\), gain of only a few % per pass.</li><li>Rhodamine 6G: \\( \\sigma \\approx 2\\times10^{-16}\\,\\mathrm{cm^2} \\), \\( \\tau \\approx 4\\,\\mathrm{ns} \\).</li></ul>
<p><b>Common mistake:</b> believing that more than half of the atoms must always be excited. In a four-level system \\( N_{2} \\gt N_{1} \\) is enough, and \\( N_{1} \\) is almost empty.</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers (5th ed., 2010), ch. 2','']]},

 soporte:{div:`<p>The copper mount holds the crystal and carries heat away from it. No laser turns all its energy into light; the rest becomes heat.</p>
<p>It works like a frying pan that spreads the flame, but in reverse: it moves heat away from the crystal into water or air.</p>
<p>Copper conducts heat about 30 times better than a YAG crystal. A sheet of indium is placed between them so the contact is perfect.</p>`,
 est:`<p>Conductive mount that removes the heat generated in the gain medium. It limits the temperature gradient that causes thermal lensing and stress.</p>
<p class="eq">\\[ \\eta_{\\mathrm{heat}} \\approx 1 - \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\qquad \\text{(quantum defect)} \\]</p>
<p>\\( \\lambda_{\\mathrm{p}} \\) is the pump wavelength and \\( \\lambda_{\\mathrm{l}} \\) the laser wavelength. It is the minimum fraction of the absorbed power that turns into heat.</p>
<p class="eq">\\[ \\Delta T = \\frac{P_{\\mathrm{c}}}{4\\pi K\\ell} \\qquad f_{\\mathrm{t}} \\approx \\frac{\\pi K w^2}{P_{\\mathrm{c}} \\cdot dn/dT} \\]</p>
<p>\\( \\Delta T \\) is the center-to-edge difference of a uniformly heated rod; \\( P_{\\mathrm{c}} \\) the heat power; \\( K \\) the thermal conductivity; \\( \\ell \\) the length; \\( w \\) the pumped radius; \\( f_{\\mathrm{t}} \\) the approximate thermal focal length.</p>
<ul><li>Copper: \\( K \\approx 400\\,\\mathrm{W/(m\\cdot K)} \\).</li><li>YAG: \\( K \\approx 10\\text{–}14\\,\\mathrm{W/(m\\cdot K)} \\); \\( dn/dT \\approx 7\\text{–}9\\times10^{-6}\\,\\mathrm{K^{-1}} \\).</li><li>Quantum defect: Nd:YAG (808→1064 nm) ≈ 24%; Yb:YAG (940→1030 nm) ≈ 9%.</li></ul>
<p><b>Common mistake:</b> thinking that more cooling removes the thermal lens. The lens comes from the internal temperature gradient, not from the average temperature.</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering (6th ed., 2006), ch. 7','']]},

 tubo:{div:`<p>The gas tube is a sealed glass tube filled with a mixture of gases at low pressure. This is where the gain medium of gas lasers lives.</p>
<p>It is a relative of the neon tubes in shop signs: electricity makes the gas glow. The difference is that here there are also mirrors.</p>
<p>A He-Ne laser holds about ten parts of helium to one of neon. Its capillary is one or two millimeters in diameter.</p>`,
 est:`<p>Enclosure that confines the active gas and the discharge. In the He-Ne, the capillary defines the aperture that limits the transverse modes.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{D}} = \\frac{2\\nu_0}{c}\\sqrt{\\frac{2k_{\\mathrm{B}}T\\ln 2}{m}} \\]</p>
<p>Doppler width (FWHM) with \\( \\nu_{0} \\) the center frequency, \\( T \\) the gas temperature and \\( m \\) the mass of the emitting atom.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2L} \\qquad N_{\\mathrm{F}} = \\frac{a^2}{\\lambda L} \\]</p>
<p>\\( L \\) is the optical length of the cavity, \\( a \\) the capillary radius and \\( N_{\\mathrm{F}} \\) the Fresnel number, which measures diffraction losses.</p>
<ul><li>He-Ne: \\( \\Delta \\nu_{\\mathrm{D}} \\approx 1.5\\,\\mathrm{GHz} \\); total pressure ≈ 1–5 mbar.</li><li>30 cm He-Ne tube: \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 500\\,\\mathrm{MHz} \\).</li><li>Sealed CO₂: pressure ≈ 10–100 mbar with CO₂, N₂ and He.</li></ul>
<p><b>Common mistake:</b> believing that if the tube glows, the laser works. The discharge emits spontaneous light in all directions even when the mirrors are misaligned.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>The electrodes feed electric current into the gas. This creates a discharge, like a small, controlled lightning bolt.</p>
<p>The electrons in the discharge collide with the atoms and raise their energy. It is like shaking a box of marbles so they jump.</p>
<p>A He-Ne needs thousands of volts to start, but then it runs on only about 5 milliamperes.</p>`,
 est:`<p>Cathode and anode that sustain the electric discharge. The electrons excite the gas by collision: e⁻ + A → e⁻ + A*.</p>
<p class="eq">\\[ V_{\\mathrm{r}} = \\frac{B\\,p\\,d}{\\ln(A\\,p\\,d) - \\ln\\ln(1 + 1/\\gamma)} \\]</p>
<p>Paschen's law: \\( V_{\\mathrm{r}} \\) is the breakdown voltage, \\( p \\) the pressure, \\( d \\) the electrode spacing, \\( A \\) and \\( B \\) gas constants and \\( \\gamma \\) the secondary emission coefficient of the cathode.</p>
<p class="eq">\\[ V_{\\mathrm{supply}} = V_{\\mathrm{disch}}(I) + I R_{\\mathrm{b}} \\]</p>
<p>The discharge has negative differential resistance. A ballast resistor \\( R_{\\mathrm{b}} \\) in series stabilizes it.</p>
<ul><li>He-Ne: start-up 7–10 kV; operation 1–2 kV, 4–7 mA.</li><li>1 m sealed CO₂: 10–30 kV, tens of mA.</li><li>Large-area cold aluminum cathode in He-Ne.</li></ul>
<p><b>Common mistake:</b> connecting the discharge without a ballast. The current grows uncontrolled and destroys the tube or the power supply.</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers (5th ed., 2010), ch. 6','']]},

 bomba:{div:`<p>The pump source delivers the energy that the laser turns into light. It can be a laser diode, a lamp or an electric discharge.</p>
<p>It is like the pump that lifts water to a rooftop tank. Without it, the tank stays empty and nothing comes out of the tap.</p>
<p>Today the most common approach is pumping with 808 nm or 976 nm laser diodes. They turn more than half of the electricity they receive into light.</p>`,
 est:`<p>Source that excites the gain medium and creates the population inversion. Its spectrum must match an absorption band of the medium.</p>
<p class="eq">\\[ P_{\\mathrm{out}} = \\eta_{\\mathrm{s}}\\,(P_{\\mathrm{p}} - P_{\\mathrm{th}}) \\]</p>
<p>\\( \\eta_{\\mathrm{s}} \\) is the slope efficiency, \\( P_{\\mathrm{p}} \\) the pump power and \\( P_{\\mathrm{th}} \\) the threshold power.</p>
<p class="eq">\\[ \\eta_{\\mathrm{s}} = \\eta_{\\mathrm{abs}} \\cdot \\eta_{\\mathrm{q}} \\cdot \\eta_{\\mathrm{out}} \\cdot \\eta_{\\mathrm{ov}}, \\qquad \\eta_{\\mathrm{q}} = \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\]</p>
<p>Factors: pump absorption, quantum efficiency, the fraction of loss that is useful \\( (T/\\delta) \\) and the overlap between pump and laser mode.</p>
<ul><li>Nd: 808 nm; Yb: 915–940 or 976 nm; Er: 980 or 1480 nm.</li><li>Electrical efficiency of diodes: 50–70%.</li><li>The diode wavelength shifts ≈ 0.3 nm/K.</li></ul>
<p><b>Common mistake:</b> assuming that any intense light pumps. If the pump falls outside the absorption band, it passes through the medium with no effect.</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>The focusing lens concentrates the pump light into a small spot in the crystal. That way it excites just the region the beam travels through.</p>
<p>It is like using a magnifying glass in the sun: the same light, concentrated, has a much bigger effect.</p>
<p>The pump spot is usually a few tenths of a millimeter across. If it is too big, energy is wasted.</p>`,
 est:`<p>Optic that reshapes the pump beam so that it overlaps the resonator mode inside the medium (mode matching).</p>
<p class="eq">\\[ \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'} \\]</p>
<p>Thin lens: \\( f \\) is the focal length, \\( s \\) the object distance and \\( s' \\) the image distance.</p>
<p class="eq">\\[ w_0 \\approx \\frac{M^2\\lambda f}{\\pi w_{\\mathrm{in}}} \\qquad z_{\\mathrm{R}} = \\frac{\\pi w_0^2}{M^2\\lambda} \\]</p>
<p>\\( w_{0} \\) is the radius at the focus, \\( w_{\\mathrm{in}} \\) the radius at the lens, \\( M^{2} \\) the pump beam quality and \\( z_{\\mathrm{R}} \\) the Rayleigh range.</p>
<ul><li>Pump radius: 50–300 µm.</li><li>Fiber-coupled diodes: core 100–400 µm, \\( \\mathrm{NA} \\approx 0.15\\text{–}0.22 \\).</li><li>It is best to have \\( w_{\\mathrm{pump}} \\lesssim w_{\\mathrm{laser}} \\) in the medium.</li></ul>
<p><b>Common mistake:</b> believing that a smaller focus is always better. With high \\( M^{2} \\), the pump diverges quickly and overlap is lost along the crystal.</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>Flashlamps are quartz tubes with xenon or krypton gas. A strong discharge makes them shine for an instant with very intense white light.</p>
<p>They are cousins of a camera flash, but much more powerful.</p>
<p>They were the classic way to pump ruby and Nd:YAG lasers. The first laser, in 1960, used a helical lamp.</p>`,
 est:`<p>Noble-gas arc lamps that emit a broad spectrum. Only a small part falls within the absorption bands of the medium.</p>
<p class="eq">\\[ V = K_0\\sqrt{I} \\]</p>
<p>Voltage-current relation of the arc in the high-current regime. \\( K_{0} \\) (\\( \\Omega\\cdot\\mathrm{A}^{1/2} \\)) depends on length, diameter and pressure.</p>
<p class="eq">\\[ E_{\\mathrm{x}} \\approx 1.2\\times10^{4} \\cdot \\ell \\cdot d \\cdot \\sqrt{t_{\\mathrm{p}}} \\qquad \\text{life} \\propto \\left(\\frac{E}{E_{\\mathrm{x}}}\\right)^{-8.5} \\]</p>
<p>\\( E_{\\mathrm{x}} \\) is the explosion energy (J), with \\( \\ell \\) and \\( d \\) in cm and \\( t_{\\mathrm{p}} \\) the pulse duration in s. The lifetime drops very fast as \\( E \\) approaches \\( E_{\\mathrm{x}} \\).</p>
<ul><li>Gas: Xe (pulsed) or Kr (better match to Nd in CW).</li><li>Pulses: 0.1–10 ms; energies from J to kJ.</li><li>Total laser efficiency: 1–3%.</li></ul>
<p><b>Common mistake:</b> comparing the efficiency of the lamp with that of the laser. The lamp converts electricity into light well, but most of that light is not absorbed.</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering (6th ed., 2006), ch. 6','']]},

 refl:{div:`<p>The pump cavity reflector surrounds the lamp and the crystal. It gathers all the light from the lamp onto the crystal.</p>
<p>It works like the metal dish of a flashlight: without it, the light would escape in every direction.</p>
<p>Many are shaped like an elliptical cylinder plated with gold. The lamp sits at one focus of the ellipse and the crystal at the other.</p>`,
 est:`<p>Cavity that transfers the lamp radiation to the active rod. It can be specular (gold, silver) or diffuse (ceramic, BaSO₄).</p>
<p class="eq">\\[ \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad c = \\sqrt{a^2 - b^2} \\]</p>
<p>In an ellipse, every ray leaving one focus \\( (\\pm c, 0) \\) reaches the other after one reflection. \\( a \\) and \\( b \\) are the semi-axes.</p>
<p class="eq">\\[ \\eta_{\\mathrm{t}} = \\frac{P_{\\mathrm{rod}}}{P_{\\mathrm{lamp}}} \\]</p>
<p>Transfer efficiency: the fraction of the emitted light that reaches the rod.</p>
<ul><li>Gold: \\( R \\gt 95\\,\\% \\) in the near infrared.</li><li>Typical \\( \\eta_{\\mathrm{t}} \\): 40–80%.</li><li>Diffuse cavities give more uniform pumping.</li></ul>
<p><b>Common mistake:</b> believing that the ellipse focuses to a point. The lamp and the rod have finite size, so the image is blurred and some rays do not arrive.</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering (6th ed., 2006), ch. 6','']]},

 qsw:{div:`<p>The Q-switch is a very fast shutter inside the cavity. First it blocks the light while the medium stores energy. Then it opens all at once.</p>
<p>It is like a dam that fills up and then opens completely: a huge wave comes out in an instant.</p>
<p>This produces pulses of a few nanoseconds with powers of megawatts. They are used to remove tattoos and mark metals.</p>`,
 est:`<p>Loss modulator (acousto-optic, electro-optic or saturable absorber) that keeps the cavity below threshold while the inversion builds up.</p>
<p class="eq">\\[ E \\approx (N_{\\mathrm{i}} - N_{\\mathrm{f}})\\,h\\nu\\,V \\]</p>
<p>\\( N_{\\mathrm{i}} \\) and \\( N_{\\mathrm{f}} \\) are the initial and final inversions, \\( h\\nu \\) the photon energy and \\( V \\) the mode volume.</p>
<p class="eq">\\[ N_{\\mathrm{th}}\\ln\\frac{N_{\\mathrm{i}}}{N_{\\mathrm{f}}} = N_{\\mathrm{i}} - N_{\\mathrm{f}} \\]</p>
<p>\\( N_{\\mathrm{th}} \\) is the threshold inversion. This relation sets the extracted fraction as a function of \\( r = N_{\\mathrm{i}}/N_{\\mathrm{th}} \\).</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2L}{c\\delta} \\qquad P_{\\mathrm{peak}} \\approx \\frac{E}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( \\tau_{\\mathrm{c}} \\) is the photon lifetime; the pulse duration \\( \\tau_{\\mathrm{p}} \\) is a few \\( \\tau_{\\mathrm{c}} \\).</p>
<ul><li>Pulses: 1–100 ns; energies from µJ to J.</li><li>Pockels cell in KD*P: quarter-wave voltage ≈ 3–4 kV.</li><li>Passive: Cr⁴⁺:YAG for 1064 nm.</li></ul>
<p><b>Common mistake:</b> applying a Q-switch to short-lifetime media (He-Ne, dyes). Their upper level decays in ns and does not store energy.</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986), ch. 26','']]},

 med:{div:`<p>The power meter tells you how much energy per second the beam carries. It is measured in watts or milliwatts.</p>
<p>Many work like a thermometer: the beam heats a black plate and the device measures how much it warms up.</p>
<p>A red pointer emits less than 5 mW. An industrial cutting laser can reach 10 kW or more.</p>`,
 est:`<p>Calibrated detector of average power. Thermal ones (thermopile) absorb the beam; photodiode ones convert photons into current.</p>
<p class="eq">\\[ \\mathcal{R} = \\frac{\\eta q\\lambda}{hc} \\qquad (\\mathrm{A/W}) \\]</p>
<p>Photodiode responsivity: \\( \\eta \\) is the quantum efficiency, \\( q \\) the electron charge, \\( \\lambda \\) the wavelength.</p>
<p class="eq">\\[ P_{\\mathrm{avg}} = E_{\\mathrm{p}}\\,f_{\\mathrm{rep}} \\qquad P_{\\mathrm{peak}} \\approx \\frac{E_{\\mathrm{p}}}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( E_{\\mathrm{p}} \\) is the energy per pulse, \\( f_{\\mathrm{rep}} \\) the repetition rate and \\( \\tau_{\\mathrm{p}} \\) the duration.</p>
<ul><li>Si photodiode: \\( \\mathcal{R} \\approx 0.5\\,\\mathrm{A/W} \\) at 800 nm; range nW to mW.</li><li>Thermopile: mW to kW; response in seconds.</li><li>Pyroelectric meters for energy per pulse.</li></ul>
<p><b>Common mistake:</b> confusing average and peak power. A laser with 1 W average and 10 ns pulses at 10 kHz has 10 kW peak, which can damage the sensor.</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>The mounts hold the mirrors and have fine screws to tilt them. They are used to align the cavity.</p>
<p>Aligning a laser is like making two mirrors facing each other look exactly straight at each other. An error the width of a hair is enough to switch it off.</p>
<p>A quarter turn of a screw can tilt the mirror by only a few thousandths of a degree. That precision is necessary.</p>`,
 est:`<p>Kinematic mounts: three support points and two fine-pitch screws control the tilt on two axes with no mechanical play.</p>
<p class="eq">\\[ \\Delta\\theta = \\frac{p \\cdot n}{d} \\]</p>
<p>\\( p \\) is the screw pitch, \\( n \\) the number of turns and \\( d \\) the lever arm between the pivot and the screw.</p>
<p class="eq">\\[ \\Delta\\theta_{\\mathrm{beam}} = 2\\,\\Delta\\theta_{\\mathrm{mirror}} \\]</p>
<p>A mirror tilted by some angle deflects the reflected beam by twice that angle. In the cavity, the tilt shifts and rotates the optical axis.</p>
<ul><li>Typical pitch: 0.25–0.5 mm (80–100 turns per inch in fine screws).</li><li>With \\( p = 0.25\\,\\mathrm{mm} \\) and \\( d = 25\\,\\mathrm{mm} \\): 10 mrad per turn.</li><li>Tolerance of a stable resonator: tens to hundreds of µrad.</li></ul>
<p><b>Common mistake:</b> turning screws at random. You should first align with a guide beam and then "walk the beam" systematically with two mirrors.</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986), ch. 19','']]},

 fibra:{div:`<p>The doped fiber is a glass thread, thinner than a hair, with ytterbium or erbium atoms in its center. This is where the light is amplified.</p>
<p>It is like a very long hose of light: the light travels meters inside it and gains strength all along the way.</p>
<p>Ytterbium fiber lasers cut steel in factories. Some exceed 10 kW in a single mode.</p>`,
 est:`<p>Fiber with a rare-earth-doped core. In double-clad designs, the multimode pump travels in the inner cladding and is absorbed as it crosses the core.</p>
<p class="eq">\\[ \\mathrm{NA} = \\sqrt{n_1^2 - n_2^2} \\qquad V = \\frac{2\\pi a}{\\lambda} \\cdot \\mathrm{NA} \\]</p>
<p>\\( n_{1} \\) and \\( n_{2} \\) are the core and cladding indices, \\( a \\) the core radius. It is single-mode if \\( V \\lt 2.405 \\).</p>
<p class="eq">\\[ \\alpha_{\\mathrm{clad}} \\approx \\alpha_{\\mathrm{core}} \\cdot \\frac{A_{\\mathrm{core}}}{A_{\\mathrm{clad}}} \\]</p>
<p>The pump absorption by the cladding scales with the area ratio.</p>
<ul><li>Yb: emits 1030–1100 nm; Er: 1530–1610 nm; Tm: ≈ 2 µm.</li><li>Core: 5–30 µm; inner cladding: 125–400 µm.</li><li>Length: 1–30 m.</li></ul>
<p><b>Common mistake:</b> confusing the NA of the core with that of the inner cladding. The pump uses the second one, which is much larger (≈ 0.46).</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>The rear Bragg grating is a mirror engraved inside the fiber itself. It reflects almost all the light of a single color.</p>
<p>Imagine a staircase with thousands of very thin steps. Each one reflects a tiny bit, and together they reflect almost everything.</p>
<p>The lines are half a micrometer apart. They are written with ultraviolet light through a mask.</p>`,
 est:`<p>Periodic modulation of the index in the core. It reflects a narrow band around the Bragg wavelength and acts as the HR mirror of the fiber laser.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\]</p>
<p>\\( n_{\\mathrm{eff}} \\) is the effective index of the mode and \\( \\Lambda \\) the grating period.</p>
<p class="eq">\\[ R_{\\mathrm{max}} = \\tanh^2(\\kappa L) \\qquad \\kappa = \\frac{\\pi\\,\\Delta n\\,\\eta}{\\lambda} \\]</p>
<p>\\( \\kappa \\) is the coupling coefficient, \\( L \\) the grating length, \\( \\Delta n \\) the modulation amplitude and \\( \\eta \\) the fraction of power in the core.</p>
<ul><li>Rear reflectivity: &gt; 99%; width: 0.5–3 nm.</li><li>\\( \\Lambda \\approx 0.36\\,\\mathrm{\\mu m} \\) for \\( \\lambda_{\\mathrm{B}} = 1064\\,\\mathrm{nm} \\).</li><li>Sensitivity: ≈ 10 pm/K and ≈ 1.2 pm/µε near 1550 nm.</li></ul>
<p><b>Common mistake:</b> thinking that the grating reflects the pump. The pump is far from \\( \\lambda_{\\mathrm{B}} \\) and passes without seeing it.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings (2nd ed., 2009)','']]},

 fbg2:{div:`<p>The output Bragg grating is another mirror inside the fiber. This one reflects only part of the light and lets the rest out.</p>
<p>It plays the role of the output coupler, but with no loose parts. Everything stays inside the glass and cannot go out of alignment.</p>
<p>It usually reflects between 5% and 20%. The fiber has so much gain that this is enough.</p>`,
 est:`<p>Low-reflectivity Bragg grating that closes the cavity and extracts the power. Its band must fall within that of the rear grating.</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\qquad R = \\tanh^2(\\kappa L) \\]</p>
<p>A small \\( \\kappa L \\) is used to obtain a low \\( R \\).</p>
<p class="eq">\\[ \\Delta\\lambda \\approx \\frac{\\lambda_{\\mathrm{B}}^2}{\\pi n_{\\mathrm{eff}} L} \\cdot \\sqrt{(\\kappa L)^2 + \\pi^2} \\]</p>
<p>Bandwidth between zeros of a uniform grating. A longer grating gives a narrower band.</p>
<ul><li>\\( R \\): 5–20% (high power) or up to 50%.</li><li>Width: 0.05–1 nm, narrower than the rear grating.</li><li>A thermal mismatch between gratings reduces the overlap and the power.</li></ul>
<p><b>Common mistake:</b> believing that both gratings must be identical. The output one is usually narrower in order to fix the laser spectrum.</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>The spool winds the meters of doped fiber into a small space. That way a fiber laser fits in a box.</p>
<p>It is like coiling a garden hose: it fits in a corner, but if you bend it too much, the water stops flowing.</p>
<p>High-power fibers are coiled at radii of about 5 to 15 cm. Bending them carefully even filters out unwanted light.</p>`,
 est:`<p>Support that fixes the curvature of the fiber. The curvature introduces mode-dependent losses and acts as a modal filter.</p>
<p class="eq">\\[ \\alpha_{\\mathrm{bend}} \\propto \\exp(-C \\cdot R_{\\mathrm{c}}) \\]</p>
<p>The bend loss grows exponentially as the radius \\( R_{\\mathrm{c}} \\) decreases; \\( C \\) depends on the mode and the waveguide. Higher-order modes suffer first.</p>
<p class="eq">\\[ q_{\\mathrm{heat}} = \\frac{P_{\\mathrm{abs}}\\,(1 - \\lambda_{\\mathrm{p}}/\\lambda_{\\mathrm{l}})}{\\ell} \\]</p>
<p>Heat per unit length. The spool also conducts that heat away from the fiber.</p>
<ul><li>Coiling radius: 5–15 cm (large-mode-area fibers).</li><li>125 µm fibers tolerate radii of a few cm.</li><li>Heat: tens of W/m in kW lasers.</li></ul>
<p><b>Common mistake:</b> coiling "as tight as possible". Below the critical radius the fundamental mode is also lost and the fiber can break.</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>The splice joins two fibers by melting them with an electric arc. The combiner gathers the light of several pump diodes into a single fiber.</p>
<p>It is like welding two pipes so the water flows without leaks. If they end up misaligned, light is lost and the joint heats up.</p>
<p>A good splice loses less than 1% of the light. A combiner can gather 7 or 19 diodes into one fiber.</p>`,
 est:`<p>Fusion splice between fibers and (N+1)×1 pump combiner: bundles of pump fibers fused and tapered onto the cladding of the active fiber.</p>
<p class="eq">\\[ \\eta = \\left[\\frac{2w_1w_2}{w_1^2 + w_2^2}\\right]^2 \\]</p>
<p>Coupling between perfectly centered Gaussian modes of radii \\( w_{1} \\) and \\( w_{2} \\). The loss in dB is \\( -10\\log_{10}\\eta \\).</p>
<p class="eq">\\[ D_{\\mathrm{out}} \\cdot \\mathrm{NA}_{\\mathrm{out}} \\ge \\sqrt{N} \\cdot D_{\\mathrm{in}} \\cdot \\mathrm{NA}_{\\mathrm{in}} \\]</p>
<p>Conservation of brightness (étendue): \\( N \\) fibers cannot be concentrated into a smaller one without increasing the NA.</p>
<ul><li>Splice between identical fibers: &lt; 0.05 dB.</li><li>Combiner: pump transmission &gt; 95%.</li><li>A bad splice can heat up and burn the coating.</li></ul>
<p><b>Common mistake:</b> ignoring the light that escapes into the polymer coating. At high power it must be removed with a cladding light stripper.</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>The laser diode chip is a semiconductor crystal the size of a grain of salt. Here electric current is turned directly into laser light.</p>
<p>It is a relative of the LED, but with mirrors at its ends. That difference makes it a laser.</p>
<p>There is one in every barcode reader and every pointer. They also pump almost all modern crystal and fiber lasers.</p>`,
 est:`<p>p-n junction (with quantum wells) where electrons and holes recombine by stimulated emission. The cavity is formed by the faces of the chip itself.</p>
<p class="eq">\\[ \\lambda \\approx \\frac{hc}{E_{\\mathrm{g}}} \\;\\to\\; \\lambda(\\mathrm{\\mu m}) \\approx \\frac{1.24}{E_{\\mathrm{g}}(\\mathrm{eV})} \\]</p>
<p>\\( E_{\\mathrm{g}} \\) is the effective band-gap energy of the active material.</p>
<p class="eq">\\[ P = \\eta_{\\mathrm{d}}\\left(\\frac{h\\nu}{q}\\right)(I - I_{\\mathrm{th}}) \\qquad I_{\\mathrm{th}}(T) = I_0\\,e^{T/T_0} \\]</p>
<p>\\( \\eta_{\\mathrm{d}} \\) is the external differential efficiency, \\( I \\) the current and \\( T_{0} \\) the characteristic temperature.</p>
<ul><li>AlGaInP: 635–690 nm; GaAs/AlGaAs: 780–870 nm; InGaAs: 900–1100 nm; InGaAsP: 1300–1550 nm.</li><li>Cavity length: 0.3–5 mm.</li><li>Slope: ≈ 1 W/A near 900 nm.</li><li>\\( T_{0} \\): 50–200 K.</li></ul>
<p><b>Common mistake:</b> driving it with a fixed voltage. The current must be controlled; a brief spike or an electrostatic discharge destroys it.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine and Mašanović, Diode Lasers and Photonic Integrated Circuits (2nd ed., 2012)','']]},

 caras:{div:`<p>The chip facets are its two ends. They work as the mirrors of the laser diode.</p>
<p>They are made by cleaving the crystal, like cutting glass by scoring it. The surface ends up smooth at the atomic level.</p>
<p>An uncoated facet already reflects about a third of the light. With special coatings, one becomes almost a total mirror and the other lets the beam out.</p>`,
 est:`<p>Facets obtained by cleaving along crystal planes. They form a short Fabry-Perot resonator, often with HR and AR coatings.</p>
<p class="eq">\\[ R = \\left(\\frac{n - 1}{n + 1}\\right)^2 \\]</p>
<p>Fresnel reflection at normal incidence; with \\( n \\approx 3.5 \\) this gives \\( R \\approx 0.31 \\).</p>
<p class="eq">\\[ \\Delta\\lambda = \\frac{\\lambda^2}{2n_{\\mathrm{g}}L} \\]</p>
<p>Longitudinal mode spacing, with \\( n_{\\mathrm{g}} \\) the group index and \\( L \\) the chip length.</p>
<ul><li>Rear facet: \\( R \\approx 90\\text{–}98\\,\\% \\); front facet: \\( R \\approx 1\\text{–}10\\,\\% \\) in power diodes.</li><li>\\( n_{\\mathrm{g}} \\approx 4 \\); with \\( L = 1\\,\\mathrm{mm} \\) and \\( \\lambda = 980\\,\\mathrm{nm} \\): \\( \\Delta \\lambda \\approx 0.12\\,\\mathrm{nm} \\).</li><li>Catastrophic optical damage (COD) at the facet limits the power.</li></ul>
<p><b>Common mistake:</b> believing that the chip needs external mirrors. The facets themselves provide the feedback because the semiconductor gain is very high.</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>The heat sink carries heat away from the chip. A laser diode turns about half of its energy into light; the other half is heat.</p>
<p>It is like a car radiator: without it, the engine overheats in minutes.</p>
<p>If the chip heats up, its color changes and its lifetime shortens. That is why it is bonded with gold-tin solder to copper or ceramic bases.</p>`,
 est:`<p>Submount and heat sink that conduct heat away from the active region. The goal is low thermal resistance and a compatible expansion coefficient.</p>
<p class="eq">\\[ \\Delta T_{\\mathrm{j}} = R_{\\mathrm{th}} \\cdot P_{\\mathrm{diss}}, \\qquad P_{\\mathrm{diss}} = IV - P_{\\mathrm{opt}} \\]</p>
<p>\\( \\Delta T_{\\mathrm{j}} \\) is the junction temperature rise, \\( R_{\\mathrm{th}} \\) the thermal resistance (K/W) and \\( P_{\\mathrm{diss}} \\) the dissipated power.</p>
<p class="eq">\\[ \\frac{d\\lambda}{dT} \\approx 0.3\\,\\mathrm{nm/K} \\qquad \\text{(GaAs, Fabry-Perot diodes)} \\]</p>
<p>The shift with temperature follows the band gap.</p>
<ul><li>\\( R_{\\mathrm{th}} \\): 1–10 K/W for a single emitter; ≈ 0.3–1 K/W for a bar.</li><li>Materials: Cu, CuW, AlN, CVD diamond; AuSn solder.</li><li>Electrical efficiency: 50–70%.</li></ul>
<p><b>Common mistake:</b> fixing the case temperature and assuming the chip temperature is fixed. The junction is hotter and its temperature changes with the current.</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>The collimating lens straightens the light coming out of the diode. Without it, the beam would spread out like a fan.</p>
<p>The chip output is a very thin slit. That is why the light spreads a lot in one direction and little in the other, like water from a flattened hose.</p>
<p>It is usually a cylindrical lens less than a millimeter across, glued almost on top of the chip.</p>`,
 est:`<p>Optic that collimates the strongly astigmatic diode beam. The active region is ≈ 1 µm high and 1 to 100 µm wide.</p>
<p class="eq">\\[ \\theta \\approx \\frac{\\lambda}{\\pi w_0} \\qquad \\text{(half-angle, Gaussian beam)} \\]</p>
<p>\\( w_{0} \\) is the waist radius. That is why the fast axis (vertical) diverges much more than the slow axis.</p>
<p class="eq">\\[ D \\approx 2f\\tan\\theta_{1/2} \\]</p>
<p>\\( D \\) is the diameter of the collimated beam, \\( f \\) the focal length and \\( \\theta_{1/2} \\) the divergence half-angle.</p>
<ul><li>Fast axis: 30–40° (FWHM); slow axis: 6–12°.</li><li>Fast-axis collimator (FAC): \\( f \\approx 0.1\\text{–}1\\,\\mathrm{mm} \\), aspheric.</li><li>A slow-axis collimator or anamorphic prisms are also used.</li></ul>
<p><b>Common mistake:</b> expecting a round beam from a single spherical lens. The beam comes out elliptical and astigmatic, and each axis needs its own correction.</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>The dye jet is a thin sheet of liquid flowing at high speed. The dissolved dye is the gain medium.</p>
<p>It is like a flat water jet from a fountain, but made of a fluorescent dye that glows under the pump light.</p>
<p>Different dyes cover the whole visible range. Rhodamine 6G, the most widely used, emits yellow-orange.</p>`,
 est:`<p>Free liquid sheet, without windows, at Brewster's angle. The flow renews the molecules before they accumulate in the triplet state or degrade.</p>
<p class="eq">\\[ t_{\\mathrm{tr}} = \\frac{2w}{v} \\]</p>
<p>\\( w \\) is the radius of the pump focus and \\( v \\) the jet speed. It must be shorter than the triplet formation time.</p>
<p class="eq">\\[ g = \\sigma_{\\mathrm{e}}N_1 - \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\]</p>
<p>\\( \\sigma_{\\mathrm{e}} \\) is the emission cross section, \\( N_{1} \\) the population of the excited singlet and \\( \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\) the absorption from the triplet.</p>
<ul><li>Thickness: 0.1–0.3 mm; speed: ≈ 10 m/s.</li><li>Concentration: 10⁻⁴–10⁻³ mol/L.</li><li>Rhodamine 6G: ≈ 560–640 nm.</li></ul>
<p><b>Common mistake:</b> believing that the flow only cools. Its main role in CW operation is to remove molecules trapped in the triplet.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer (ed.), Dye Lasers (3rd ed., 1990)','']]},

 bombacol:{div:`<p>The circulation pump moves the dye from a reservoir to the jet nozzle and back.</p>
<p>It is like an aquarium pump: it keeps the liquid always moving and passes it through a filter.</p>
<p>The reservoir holds from half a liter to several liters. That way the same molecule is used only briefly before resting.</p>`,
 est:`<p>Pump (gear or centrifugal) that gives stable pressure to the nozzle. Pressure noise becomes amplitude noise in the laser.</p>
<p class="eq">\\[ v \\approx \\sqrt{\\frac{2\\Delta p}{\\rho}} \\]</p>
<p>Bernoulli's equation: \\( \\Delta p \\) is the pressure drop at the nozzle and \\( \\rho \\) the solvent density.</p>
<p class="eq">\\[ Q = v \\cdot A_{\\mathrm{noz}} \\]</p>
<p>\\( Q \\) is the flow rate and \\( A_{\\mathrm{noz}} \\) the nozzle exit area.</p>
<ul><li>Pressure: 1–10 bar.</li><li>Solvent: ethylene glycol (\\( \\rho \\approx 1.1\\,\\mathrm{g/cm^3} \\)), because of its viscosity.</li><li>≈ 1 µm filter to keep particles out of the jet.</li></ul>
<p><b>Common mistake:</b> ignoring bubbles and pulsations. A bubble in the jet scatters the beam and switches the laser off for an instant.</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>The Brewster windows close the ends of the tube. They are tilted at a precise angle.</p>
<p>At that angle, light vibrating in a certain direction passes without any reflection. It is as if the glass became invisible to it.</p>
<p>That is why many gas lasers emit polarized light. It is the same effect that polarized sunglasses use against glare.</p>`,
 est:`<p>Windows tilted at Brewster's angle: p polarization suffers no reflection. The s polarization loses at each surface and is suppressed.</p>
<p class="eq">\\[ \\tan\\theta_{\\mathrm{B}} = n \\]</p>
<p>\\( \\theta_{\\mathrm{B}} \\) is measured from the normal and \\( n \\) is the index of the window (with air on the other side).</p>
<p class="eq">\\[ R_{\\mathrm{s}} = \\frac{\\sin^2(\\theta_{\\mathrm{i}} - \\theta_{\\mathrm{t}})}{\\sin^2(\\theta_{\\mathrm{i}} + \\theta_{\\mathrm{t}})} \\qquad R_{\\mathrm{p}}(\\theta_{\\mathrm{B}}) = 0 \\]</p>
<p>Fresnel formulas. \\( \\theta_{\\mathrm{t}} \\) is the refracted angle.</p>
<ul><li>Fused silica \\( (n \\approx 1.45) \\): \\( \\theta_{\\mathrm{B}} \\approx 55.4^\\circ \\); \\( R_{\\mathrm{s}} \\approx 13\\,\\% \\) per surface.</li><li>ZnSe in CO₂ \\( (n \\approx 2.4) \\): \\( \\theta_{\\mathrm{B}} \\approx 67^\\circ \\).</li><li>Loss for p: limited by angular mismatch and dirt.</li></ul>
<p><b>Common mistake:</b> believing that the window absorbs the s light. It only reflects it off-axis; that loss keeps the s polarization from reaching threshold.</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>The cooling jacket is an outer tube through which water circulates. It removes the heat that the laser produces.</p>
<p>It works like a car cooling system: the water passes through, carries the heat away and leaves warmer.</p>
<p>A 100 W CO₂ laser needs water circulating all the time. Without it, the tube loses power within minutes.</p>`,
 est:`<p>Envelope with coolant (deionized water) circulation around the tube or rod. It keeps the temperature of the gas or the crystal stable.</p>
<p class="eq">\\[ P_{\\mathrm{heat}} = \\dot{m}\\,c_{\\mathrm{p}}\\,\\Delta T \\]</p>
<p>\\( \\dot{m} \\) is the mass flow rate, \\( c_{\\mathrm{p}} \\) the specific heat (water ≈ 4.18 kJ/(kg·K)) and \\( \\Delta T \\) the outlet-minus-inlet difference.</p>
<p class="eq">\\[ \\eta_{\\mathrm{laser}} = \\frac{P_{\\mathrm{out}}}{P_{\\mathrm{el}}} \\;\\to\\; P_{\\mathrm{heat}} \\approx (1 - \\eta)\\,P_{\\mathrm{el}} \\]</p>
<p>Almost all the electrical power that does not leave as beam ends up in the water.</p>
<ul><li>CO₂: efficiency 10–20%; cooling at 15–25 °C.</li><li>Flow rate: 1–10 L/min.</li><li>With 1 L/min and \\( \\Delta T = 5\\,\\mathrm{K} \\), ≈ 350 W are removed.</li></ul>
<p><b>Common mistake:</b> using tap water. The ions conduct current in high-voltage regions and form deposits that block the flow.</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>The discharge chamber of the excimer laser is a metal box filled with pressurized gas. Inside, a very brief electric discharge crosses the gas.</p>
<p>The gas forms molecules that exist only while they are excited. When they emit light, they fall apart immediately.</p>
<p>These lasers emit ultraviolet. They are used to make computer chips and for nearsightedness surgery.</p>`,
 est:`<p>Enclosure with a high-pressure transverse discharge and preionization. The medium is an excited dimer of a noble gas and a halogen (KrF*, ArF*, XeCl*).</p>
<p class="eq">\\[ \\mathrm{Kr}^* + \\mathrm{F_2} \\to \\mathrm{KrF}^* + \\mathrm{F} \\qquad \\mathrm{KrF}^* \\to \\mathrm{Kr} + \\mathrm{F} + h\\nu \\]</p>
<p>The lower state is repulsive and dissociates in ≈ 1 ps, so the inversion is automatic.</p>
<p class="eq">\\[ E_{\\mathrm{ph}}(\\mathrm{eV}) \\approx \\frac{1240}{\\lambda(\\mathrm{nm})} \\]</p>
<p>KrF at 248 nm gives photons of 5.0 eV; ArF at 193 nm, 6.4 eV.</p>
<ul><li>ArF 193 nm, KrF 248 nm, XeCl 308 nm, XeF 351 nm.</li><li>Pressure: 2–4 bar, mostly Ne or He; halogen ≈ 0.1%.</li><li>Pulses: 10–30 ns; 10 Hz to 6 kHz; energies from mJ to J.</li></ul>
<p><b>Common mistake:</b> thinking that "excimer" is always a dimer of identical atoms. Those used in practice are exciplexes, made of two different species.</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers (5th ed., 2010), ch. 10','']]},

 camara:{div:`<p>The reaction chamber is where two gases mix and react. The chemical reaction itself produces the excited molecules.</p>
<p>It is like a campfire that, instead of heat, gives orderly light. It needs no power outlet: the energy comes from the chemicals.</p>
<p>The hydrogen fluoride laser emits infrared near 2.7 µm. It was tested as a weapon with powers of megawatts.</p>`,
 est:`<p>Mixing zone where an exothermic reaction leaves products in high vibrational states. The typical example is the HF laser.</p>
<p class="eq">\\[ \\mathrm{F} + \\mathrm{H_2} \\to \\mathrm{HF}(v) + \\mathrm{H} \\qquad (\\Delta H \\approx -132\\,\\mathrm{kJ/mol}) \\]</p>
<p>\\( v \\) is the vibrational level. The reaction favors \\( v = 2 \\) and 3, which gives inversion between vibrational levels.</p>
<p class="eq">\\[ \\nu_{\\mathrm{P}}(J) = \\nu_v - (B' + B'')J + (B' - B'')J^2 \\]</p>
<p>P branch of the vibro-rotational transition. There can be gain with partial inversion, even without total vibrational inversion.</p>
<ul><li>HF: 2.6–3.0 µm; DF: 3.6–4.2 µm.</li><li>COIL (oxygen-iodine): 1.315 µm.</li><li>Cavity pressure: a few mbar to tens of mbar.</li></ul>
<p><b>Common mistake:</b> assuming that the light comes from combustion. It is stimulated emission between vibrational levels of the product molecules.</p>`,
 refs:[['Svelto, Principles of Lasers (5th ed., 2010), ch. 10','']]},

 toberas:{div:`<p>The nozzles accelerate the gas to supersonic speeds before it reaches the laser zone.</p>
<p>As it expands so fast, the gas cools, just as a spray can feels cold when it comes out of the can.</p>
<p>The cold gas empties the low energy levels. That makes it easier to have more molecules up than down.</p>`,
 est:`<p>Set of convergent-divergent nozzles. They expand the gas to lower its temperature and pressure, and freeze the vibrational distribution.</p>
<p class="eq">\\[ \\frac{T}{T_0} = \\left[1 + \\frac{(\\gamma - 1)M^2}{2}\\right]^{-1} \\]</p>
<p>Isentropic expansion: \\( T_{0} \\) is the stagnation temperature, \\( M \\) the Mach number and \\( \\gamma \\) the specific heat ratio.</p>
<p class="eq">\\[ \\frac{A}{A^*} = \\frac{1}{M}\\left[\\frac{2}{\\gamma + 1}\\left(1 + \\frac{(\\gamma - 1)M^2}{2}\\right)\\right]^{\\frac{\\gamma + 1}{2(\\gamma - 1)}} \\]</p>
<p>A* is the throat area. It sets the exit Mach number.</p>
<ul><li>Exit Mach number: 2–4.</li><li>Temperature after expansion: ≈ 100–400 K.</li><li>Also used in gas-dynamic CO₂ lasers.</li></ul>
<p><b>Common mistake:</b> believing that the nozzle only transports gas. Cooling by expansion is key for the inversion and for narrowing the line.</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>The exhaust removes the used gases from the laser chamber. It keeps the flow continuous and lowers the pressure.</p>
<p>It is like a car's exhaust pipe: without it, the gases would build up and the engine would choke.</p>
<p>In a chemical laser the exhaust gases are toxic and corrosive, like hydrogen fluoride. They must be treated before being released.</p>`,
 est:`<p>Diffuser and vacuum system or ejectors that recover pressure and remove the reaction products. They prevent collisional deactivation and thermal choking.</p>
<p class="eq">\\[ \\dot{m} = \\rho\\,v\\,A \\]</p>
<p>Mass flow that must be evacuated continuously: density times velocity times area.</p>
<p class="eq">\\[ \\frac{p_{\\mathrm{out}}}{p_{\\mathrm{cav}}} \\gt 1 \\qquad \\text{(pressure recovery in the diffuser)} \\]</p>
<p>The diffuser decelerates the supersonic flow and raises its pressure so it can be discharged.</p>
<ul><li>Cavity pressure: a few mbar to tens of mbar.</li><li>Gases: HF, He, DF; they require chemical scrubbing.</li><li>High-power systems consume kg of reagents per second.</li></ul>
<p><b>Common mistake:</b> seeing the exhaust as something secondary. If the pressure rises, the cold HF deactivates the excited molecules and the gain drops.</p>`,
 refs:[['Svelto, Principles of Lasers (5th ed., 2010), ch. 10','']]},

 canon:{div:`<p>The accelerator launches electrons at almost the speed of light. Those electrons are the "gain medium" of the free-electron laser.</p>
<p>It is like a very long launch track: each section gives the electrons an electric push.</p>
<p>The largest X-ray lasers use accelerators more than a kilometer long. With them, moving molecules are filmed.</p>`,
 est:`<p>Electron gun (photoinjector) followed by a radio-frequency linear accelerator. It produces beams of high energy, low emittance and high peak current.</p>
<p class="eq">\\[ \\gamma = \\frac{E}{m_{\\mathrm{e}}c^2} = 1 + \\frac{E_{\\mathrm{k}}}{0.511\\,\\mathrm{MeV}} \\]</p>
<p>\\( \\gamma \\) is the Lorentz factor, \\( E \\) the total energy and \\( E_{\\mathrm{k}} \\) the kinetic energy of the electron.</p>
<p class="eq">\\[ \\varepsilon_{\\mathrm{n}} \\le \\frac{\\gamma\\lambda}{4\\pi} \\]</p>
<p>Approximate criterion: the normalized emittance \\( \\varepsilon_{\\mathrm{n}} \\) must be comparable to or smaller than that of the light beam for efficient gain.</p>
<ul><li>Infrared FELs: 10–100 MeV.</li><li>Hard X-ray FELs: 6–17.5 GeV (LCLS, European XFEL).</li><li>Peak current: 1–5 kA; \\( \\varepsilon_{\\mathrm{n}} \\approx 0.3\\text{–}1\\,\\mathrm{mm\\cdot mrad} \\).</li></ul>
<p><b>Common mistake:</b> thinking that the electrons jump between atomic levels. They are free; the wavelength is set by their energy and the undulator.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang and Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>The undulator is a long row of magnets with alternating poles. It makes the electrons zigzag as they pass.</p>
<p>Every time an electron changes direction, it emits light. It is like a slalom skier who throws off flashes at every turn.</p>
<p>The faster the electrons go, the shorter the wavelength of the light. That is how it reaches X-rays.</p>`,
 est:`<p>Periodic magnet array that imposes a sinusoidal transverse motion. The interaction with the light bunches the electrons (microbunching) and produces coherent emission.</p>
<p class="eq">\\[ \\lambda = \\frac{\\lambda_{\\mathrm{u}}\\,(1 + K^2/2)}{2\\gamma^2} \\]</p>
<p>\\( \\lambda_{\\mathrm{u}} \\) is the undulator period, \\( \\gamma \\) the Lorentz factor and \\( K \\) the undulator parameter.</p>
<p class="eq">\\[ K = \\frac{eB_0\\lambda_{\\mathrm{u}}}{2\\pi m_{\\mathrm{e}}c} \\approx 0.934 \\cdot B_0[\\mathrm{T}] \\cdot \\lambda_{\\mathrm{u}}[\\mathrm{cm}] \\]</p>
<p>\\( B_{0} \\) is the peak magnetic field on axis.</p>
<ul><li>\\( \\lambda_{\\mathrm{u}} \\): 1–10 cm; \\( K \\approx 1\\text{–}4 \\).</li><li>Length: a few meters (infrared) to more than 100 m (X-rays).</li><li>Example: \\( \\gamma \\approx 2\\times10^{4} \\), \\( \\lambda_{\\mathrm{u}} = 3\\,\\mathrm{cm} \\), \\( K = 3 \\to \\lambda \\approx 0.2\\,\\mathrm{nm} \\).</li></ul>
<p><b>Common mistake:</b> forgetting the \\( 2\\gamma^2 \\) factor. Relativistic contraction and the Doppler effect reduce the period from centimeters to nanometers.</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang and Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>The beam dump receives the electrons after they have produced the light. It stops them safely.</p>
<p>It is like the net at the end of a shooting range: it stops what is no longer useful before it does any harm.</p>
<p>The electrons carry a lot of energy. When they slow down they produce heat and radiation, so the dump is buried in concrete.</p>`,
 est:`<p>Block of low-atomic-number material, cooled and surrounded by shielding. It absorbs the energy of the electron beam and contains the secondary radiation.</p>
<p class="eq">\\[ P = E_{\\mathrm{beam}} \\cdot \\bar{I} \\]</p>
<p>Deposited power: energy per electron (in eV, numerically V) times the average current \\( \\bar{I} \\).</p>
<p class="eq">\\[ X_0\\text{: radiation length; } \\quad I(x) \\propto e^{-x/X_0} \\]</p>
<p>High-energy electrons lose energy by bremsstrahlung over distances of the order of \\( X_{0} \\), generating showers.</p>
<ul><li>Materials: graphite, aluminum, copper; water cooling.</li><li>\\( X_{0} \\): ≈ 19 cm in graphite, ≈ 1.4 cm in copper.</li><li>Powers: W to hundreds of kW.</li></ul>
<p><b>Common mistake:</b> thinking that stopping the electrons is enough. The showers produce gamma rays and neutrons that require thick shielding.</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>The doubling crystal converts infrared light into light of half the wavelength. That is how 1064 nm infrared becomes 532 nm green.</p>
<p>It is as if two photons merged into one with twice the energy. The color changes without losing the order of the beam.</p>
<p>Green pointers contain a crystal like this, often KTP. That is why they can emit some dangerous infrared if they lack a filter.</p>`,
 est:`<p>Non-centrosymmetric nonlinear crystal. It generates second harmonic (SHG) through the second-order susceptibility \\( \\chi^{(2)} \\).</p>
<p class="eq">\\[ \\Delta k = k_{2\\omega} - 2k_{\\omega} = 0 \\;\\Leftrightarrow\\; n(2\\omega) = n(\\omega) \\]</p>
<p>Phase matching: achieved with birefringence, by choosing angle, polarization and temperature.</p>
<p class="eq">\\[ \\eta_{\\mathrm{SHG}} \\propto d_{\\mathrm{eff}}^2\\,L^2\\,I_{\\omega} \\cdot \\operatorname{sinc}^2(\\Delta k L/2) \\qquad L_{\\mathrm{c}} = \\pi/\\Delta k \\]</p>
<p>Efficiency at low conversion: \\( d_{\\mathrm{eff}} \\) is the effective nonlinear coefficient, \\( L \\) the length, \\( I_{\\omega} \\) the fundamental intensity and \\( L_{\\mathrm{c}} \\) the coherence length.</p>
<ul><li>KTP (KTiOPO₄), type II for 1064→532 nm: \\( d_{\\mathrm{eff}} \\approx 3\\,\\mathrm{pm/V} \\).</li><li>Length: 2–10 mm.</li><li>Others: LBO, BBO, PPLN (quasi-phase matching).</li></ul>
<p><b>Common mistake:</b> believing that conversion grows without limit with \\( L \\). If \\( \\Delta k \\neq 0 \\), the power oscillates with period \\( 2L_{\\mathrm{c}} \\); and with short pulses the spectral acceptance also limits it.</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics (3rd ed., 2008), ch. 2','']]},

 sesam:{div:`<p>The saturable absorber mirror is a mirror that at first absorbs a bit of light. When the light is very intense, it stops absorbing and reflects more.</p>
<p>It is like a door that only opens with a hard push. Intense flashes get through; weak light stays behind.</p>
<p>It produces pulses of picoseconds or femtoseconds. They are so short that light moves less than a millimeter during one.</p>`,
 est:`<p>Semiconductor mirror (SESAM): a Bragg mirror with absorbing quantum wells. Its loss decreases with fluence and favors intense peaks (passive mode locking).</p>
<p class="eq">\\[ \\alpha(I) = \\frac{\\alpha_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>Saturable absorption for continuous light: \\( \\alpha_{0} \\) is the unsaturated absorption and \\( I_{\\mathrm{sat}} \\) the saturation intensity.</p>
<p class="eq">\\[ E_{\\mathrm{p}}^2 \\gt E_{\\mathrm{sat,L}}\\,E_{\\mathrm{sat,A}}\\,\\Delta R \\]</p>
<p>Criterion against Q-switched mode locking: \\( E_{\\mathrm{p}} \\) is the intracavity pulse energy, \\( E_{\\mathrm{sat,L}} \\) and \\( E_{\\mathrm{sat,A}} \\) the saturation energies of the medium and of the absorber, and \\( \\Delta R \\) the modulation depth.</p>
<ul><li>Modulation depth \\( \\Delta R \\): 0.1–10%.</li><li>Saturation fluence: 10–100 µJ/cm².</li><li>Recovery time: ps to tens of ps.</li></ul>
<p><b>Common mistake:</b> believing that the pulse duration equals the recovery time. In solid-state lasers shorter pulses are obtained thanks to dispersion and soliton effects.</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>The microcavity is a complete laser in a crystal less than a millimeter long. The mirrors are coated on its two faces.</p>
<p>It is so short that only one "tone" of light fits. Like a very short guitar string that gives a clean, high note.</p>
<p>These lasers fit on a fingertip. They are used in green pointers, distance measurement and LIDAR.</p>`,
 est:`<p>Microchip laser: a very thin gain medium with direct coatings, often bonded to a saturable absorber or a doubling crystal.</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2nL} \\]</p>
<p>With very small \\( L \\), the mode spacing exceeds the gain bandwidth and a single longitudinal mode oscillates.</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2nL}{c\\delta} \\]</p>
<p>The photon lifetime is very short. With passive Q-switching it gives sub-ns pulses.</p>
<ul><li>Nd:YVO₄: \\( L \\approx 0.2\\text{–}1\\,\\mathrm{mm} \\); \\( n \\approx 2.17 \\).</li><li>\\( L = 0.5\\,\\mathrm{mm} \\), \\( n = 2.17 \\): \\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 140\\,\\mathrm{GHz} \\).</li><li>Nd:YAG + Cr⁴⁺:YAG: pulses of 0.3–2 ns.</li></ul>
<p><b>Common mistake:</b> thinking that "small" implies low peak power. Sub-ns pulses of µJ reach kW of peak power.</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>The microscope objective is a set of lenses that concentrates the beam into a tiny spot.</p>
<p>It is the same part used by school-lab microscopes, but here it is used in reverse: to focus light instead of to look.</p>
<p>With it, laser light is launched into a fiber a few micrometers wide, or material is cut with micrometer precision.</p>`,
 est:`<p>Aberration-corrected lens system with high numerical aperture. It focuses the beam close to the diffraction limit.</p>
<p class="eq">\\[ \\mathrm{NA} = n\\sin\\theta \\]</p>
<p>\\( n \\) is the index of the medium between lens and sample and \\( \\theta \\) the half-angle of the light cone.</p>
<p class="eq">\\[ d = \\frac{1.22\\,\\lambda}{\\mathrm{NA}} \\qquad w_0 \\approx \\frac{\\lambda}{\\pi\\,\\mathrm{NA}} \\]</p>
<p>\\( d \\) is the diameter up to the first zero of the Airy disk (filled pupil). \\( w_{0} \\) is the waist of a Gaussian beam in the paraxial approximation.</p>
<p class="eq">\\[ M = \\frac{f_{\\mathrm{tube}}}{f_{\\mathrm{obj}}} \\]</p>
<p>The nominal magnification depends on the manufacturer's tube focal length (for example, 180 or 200 mm).</p>
<ul><li>10×: \\( \\mathrm{NA} \\approx 0.25 \\); 40×: \\( \\mathrm{NA} \\approx 0.65 \\); 100× immersion: \\( \\mathrm{NA} \\approx 1.25\\text{–}1.4 \\).</li><li>Working distance: from 0.1 mm to more than 10 mm.</li><li>Single-mode fiber at 633 nm: mode diameter ≈ 4 µm.</li></ul>
<p><b>Common mistake:</b> choosing the objective by its magnification. To couple into a fiber, what matters is matching the focus size and the fiber NA.</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
