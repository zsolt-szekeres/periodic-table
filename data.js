// Extra element data, one line per element in atomic-number order.
// Fields: symbol | 1st ionisation energy kJ/mol | covalent radius pm | crust abundance mg/kg |
// (unused: half-lives come from isotopes.js) | common oxidation states |
// main cosmic origins (B big bang, C cosmic rays, L low-mass stars, M massive stars, W white dwarfs,
// N neutron-star mergers, R radioactive decay, H human-made) | reduction couple | E° volts |
// more couples (couple:E;...) | solid colour | liquid colour | gas colour | metallic 1/0 | appearance | uses
// Colours: empty liquid = same as solid, empty gas = colourless, "-" = no such phase at 1 atm, "?" = never seen.
window.PTX=`H|1312|31|1400||+1, −1|B|2H⁺ + 2e⁻ → H₂|0||#e9f1f7|#f3f5f7||0|Colourless gas; condenses to a clear liquid and a white, snow-like solid.|Ammonia fertiliser, fuel refining, fuel cells
He|2372.3|28|0.008||0|B||||-|#f3f5f7||0|Colourless gas. Liquid helium is clear and below 2.17 K becomes a frictionless superfluid that creeps up container walls. It will not freeze at normal pressure.|Balloons, MRI magnet cooling, deep-sea breathing gas
Li|520.2|128|20||+1|B C L|Li⁺ + e⁻ → Li|-3.04||#c8c9cc|||1|Soft silvery-white metal, the lightest of all; floats on oil and tarnishes dark grey in air.|Rechargeable batteries, mood-stabilising drugs, ceramics
Be|899.5|96|2.8||+2|C|Be²⁺ + 2e⁻ → Be|-1.97||#b8bdc4|||1|Steel-grey, hard and brittle metal.|X-ray windows, aerospace alloys, telescope mirrors
B|800.6|84|10||+3|C|H₃BO₃ + 3H⁺ + 3e⁻ → B + 3H₂O|-0.87||#3b3330|#4a4040||0|Black-brown, very hard lustrous crystals, or a brown powder.|Borosilicate glass, detergents, neutron absorbers
C|1086.45|76|200||−4, −3, −2, −1, +1, +2, +3, +4|L M|CO₂ + 4H⁺ + 4e⁻ → C + 2H₂O|0.21||#222222|-||0|Black, soft graphite or transparent, ultra-hard diamond. At normal pressure it turns straight to vapour near 4100 K.|Steel, fuels, plastics, and all known life
N|1402.3|71|19||−3, +2, +3, +4, +5|L M|NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O|0.96||#f2f4f5|#f3f5f7||0|Colourless gas making up 78% of air; a clear liquid at 77 K and a white solid.|Fertilisers, explosives, cryogenic freezing
O|1313.9|66|461000||−2, −1|M|O₂ + 4H⁺ + 4e⁻ → 2H₂O|1.23|H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O:1.78|#a8c9ef|#8fb7ec||0|Colourless gas; liquid and solid oxygen are pale blue and are pulled towards a magnet.|Breathing, steelmaking, rocket oxidiser
F|1681|57|585||−1|M L|F₂ + 2e⁻ → 2F⁻|2.87||#f4f0b8|#f1e36a|#e3e08a|0|Pale yellow, ferociously reactive gas; condenses to a bright yellow liquid.|Toothpaste fluoride, Teflon, uranium enrichment
Ne|2080.7|58|0.005||0|M||||#f2f4f5|#f3f5f7||0|Colourless gas that glows red-orange in a discharge tube.|Neon signs, lasers, cryogenics
Na|495.8|166|23600||+1|M|Na⁺ + e⁻ → Na|-2.71||#d4d6d8|||1|Soft silvery metal you can cut with a knife; reacts violently with water.|Table salt, street lamps, reactor coolant
Mg|737.7|141|23300||+2|M|Mg²⁺ + 2e⁻ → Mg|-2.37||#c9ccd0|||1|Shiny grey metal; burns with a blinding white flame.|Light alloys, flares, chlorophyll
Al|577.5|121|82300||+3|M|Al³⁺ + 3e⁻ → Al|-1.66||#d0d4d9|||1|Light, silvery-white metal protected by a thin oxide skin.|Cans, aircraft, window frames
Si|786.5|111|282000||−4, +4|M W|SiO₂ + 4H⁺ + 4e⁻ → Si + 2H₂O|-0.99||#7c8592|#c2c8cf||1|Hard, brittle crystals with a blue-grey metallic lustre.|Computer chips, solar cells, glass
P|1011.8|107|1050||−3, +3, +5|M|P + 3H⁺ + 3e⁻ → PH₃|-0.05||#efe9c8|#efe3b0||0|Waxy white phosphorus glows in air; red and black forms are stable.|Fertilisers, matches, the backbone of DNA
S|999.6|105|350||−2, +4, +6|M W|S + 2H⁺ + 2e⁻ → H₂S|0.14||#f2d930|#c2551b|#d9a04a|0|Bright yellow brittle crystals; melts to a yellow liquid that turns blood-red as it heats.|Sulfuric acid, vulcanised rubber, fungicides
Cl|1251.2|102|145||−1, +1, +3, +5, +7|M|Cl₂ + 2e⁻ → 2Cl⁻|1.36||#f1efad|#e6c83c|#c8d84a|0|Yellow-green choking gas; amber-yellow as a liquid.|Water treatment, PVC, bleach
Ar|1520.6|106|3.5||0|M W||||#f2f4f5|#f3f5f7||0|Colourless, odourless gas; glows violet in a discharge.|Welding shield gas, light bulbs, window insulation
K|418.8|203|20900||+1|M|K⁺ + e⁻ → K|-2.93||#d2d3d6|||1|Soft silvery metal that tarnishes in seconds and burns lilac on water.|Potash fertiliser, nerve signals, soap
Ca|589.8|176|41500||+2|M W|Ca²⁺ + 2e⁻ → Ca|-2.87||#d8d8d3|||1|Dull silvery-grey metal.|Cement, bones and teeth, steel refining
Sc|633.1|170|22||+3|M|Sc³⁺ + 3e⁻ → Sc|-2.08||#cfcfcb|||1|Silvery-white metal that yellows slightly in air.|Aluminium alloys for sports gear, stadium lamps
Ti|658.8|160|5650||+4, +3, +2|M W|Ti²⁺ + 2e⁻ → Ti|-1.63||#a8a9ad|||1|Lustrous silver-grey metal, strong and light.|Aircraft, hip implants, white pigment
V|650.9|153|120||+5, +4, +3, +2|W M|V²⁺ + 2e⁻ → V|-1.13|VO₂⁺ + 2H⁺ + e⁻ → VO²⁺ + H₂O:1.00|#a7adb5|||1|Steel-blue-grey metal whose ions run through violet, green, blue and yellow.|Tool steels, flow batteries
Cr|652.9|139|102||+6, +3, +2|W M|Cr³⁺ + 3e⁻ → Cr|-0.74|Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O:1.36|#c6cbd2|||1|Hard, mirror-bright bluish-silver metal.|Chrome plating, stainless steel
Mn|717.3|139|950||+7, +4, +3, +2|W M|Mn²⁺ + 2e⁻ → Mn|-1.19|MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O:1.51|#9a9a98|||1|Hard, brittle grey-white metal.|Steel, batteries, permanganate
Fe|762.47|132|56300||+2, +3|W M|Fe²⁺ + 2e⁻ → Fe|-0.44|Fe³⁺ + e⁻ → Fe²⁺:0.77|#9c9ea2|||1|Lustrous grey metal that rusts red-brown.|Steel, haemoglobin, magnets
Co|760.4|126|25||+2, +3|M W|Co²⁺ + 2e⁻ → Co|-0.28|Co³⁺ + e⁻ → Co²⁺:1.92|#a5a8ae|||1|Hard, bluish-silver magnetic metal.|Battery cathodes, blue glass, vitamin B12
Ni|737.1|124|84||+2|W M|Ni²⁺ + 2e⁻ → Ni|-0.26||#bdb7a8|||1|Silvery metal with a faint golden tinge.|Stainless steel, coins, batteries
Cu|745.48|132|60||+1, +2|M|Cu²⁺ + 2e⁻ → Cu|0.34|Cu⁺ + e⁻ → Cu:0.52|#c87a4f|||1|Reddish-orange metal that weathers to green.|Wiring, plumbing, bronze and brass
Zn|906.4|122|70||+2|M|Zn²⁺ + 2e⁻ → Zn|-0.76||#b5bcc4|||1|Bluish-silver metal, brittle when cold.|Galvanising, brass, batteries
Ga|578.8|122|19||+3|M L|Ga³⁺ + 3e⁻ → Ga|-0.55||#c3c7cc|||1|Soft silvery metal that melts in your hand at 30 °C.|LEDs, semiconductors, thermometers
Ge|762.2|120|1.5||+2, +4|M L|Ge²⁺ + 2e⁻ → Ge|0.24||#b4b6b8|#c2c8cf||1|Brittle, lustrous grey-white metalloid.|Fibre optics, infrared lenses, transistors
As|944.45|119|1.8||−3, +3, +5|M|H₃AsO₃ + 3H⁺ + 3e⁻ → As + 3H₂O|0.25||#8d8f92|-||1|Brittle metallic-grey crystals, plus a yellow form. Turns straight to vapour at 889 K.|Gallium arsenide chips; once wood preservative
Se|941|120|0.05||−2, +4, +6|M|Se + 2H⁺ + 2e⁻ → H₂Se|-0.11||#7a7e85|#3a2628|#d8b23e|0|Grey metallic crystals, a red powder or a black glass; the grey form conducts better in light.|Glass decolouring, photocopiers, essential nutrient
Br|1139.9|120|2.4||−1, +1, +5|M|Br₂ + 2e⁻ → 2Br⁻|1.07||#5a1a12|#7d1e12|#b8502a|0|Dark red-brown fuming liquid, one of only two elements liquid at room temperature.|Flame retardants, water treatment
Kr|1350.8|116|0.0001||0, +2|M L||||#f2f4f5|#f3f5f7||0|Colourless gas; glows smoky white in a discharge.|Photo flash lamps, insulating windows
Rb|403|220|90||+1|L M|Rb⁺ + e⁻ → Rb|-2.98||#d0cec8|||1|Very soft silvery-white metal that ignites in air.|Atomic clocks, research
Sr|549.47|195|370||+2|L M|Sr²⁺ + 2e⁻ → Sr|-2.90||#d4d0c4|||1|Soft silvery metal that yellows in air; burns crimson.|Red fireworks, ferrite magnets
Y|599.9|190|33||+3|L|Y³⁺ + 3e⁻ → Y|-2.37||#c4c6c9|||1|Silvery metal.|LED phosphors, YBCO superconductors
Zr|640.1|175|165||+4|L|Zr⁴⁺ + 4e⁻ → Zr|-1.45||#bfbdb6|||1|Lustrous grey-white, corrosion-proof metal.|Nuclear fuel cladding, ceramics, cubic zirconia
Nb|652.1|164|20||+5|L|Nb₂O₅ + 10H⁺ + 10e⁻ → 2Nb + 5H₂O|-0.60||#a9adb6|||1|Grey metal that anodises to vivid colours.|Superconducting magnets, steel, jewellery
Mo|684.3|154|1.2||+4, +6|L M|Mo³⁺ + 3e⁻ → Mo|-0.20||#a8abaf|||1|Silvery-grey metal with a very high melting point.|High-strength steel, catalysts, enzymes
Tc|686.9|147|||+4, +7|R|TcO₂ + 4H⁺ + 4e⁻ → Tc + 2H₂O|0.27||#b0b2b5|||1|Silvery-grey radioactive metal, the lightest element with no stable isotope.|Medical imaging (Tc-99m)
Ru|710.2|146|0.001||+3, +4|N L|Ru²⁺ + 2e⁻ → Ru|0.46||#b5b8bb|||1|Hard, white platinum-group metal.|Hard-disk layers, electrical contacts
Rh|719.7|142|0.001||+3|N|Rh³⁺ + 3e⁻ → Rh|0.76||#d0d2d4|||1|Silvery, highly reflective metal.|Catalytic converters, mirrors
Pd|804.4|139|0.015||+2, +4|N L|Pd²⁺ + 2e⁻ → Pd|0.95||#c9c8c4|||1|Silvery-white metal that soaks up hydrogen like a sponge.|Catalytic converters, dentistry
Ag|731|145|0.075||+1|N|Ag⁺ + e⁻ → Ag|0.80||#dcdde0|||1|Brilliant white metal, the best electrical conductor.|Jewellery, solar cells, photography
Cd|867.8|144|0.15||+2|L N|Cd²⁺ + 2e⁻ → Cd|-0.40||#b7bcc3|||1|Soft bluish-white metal.|Ni-Cd batteries, yellow pigments
In|558.3|142|0.25||+3|N L|In³⁺ + 3e⁻ → In|-0.34||#c3c5cb|||1|Very soft silvery metal that squeaks ("cries") when bent.|Touch screens (ITO), solders
Sn|708.6|139|2.3||+2, +4|L N|Sn²⁺ + 2e⁻ → Sn|-0.14|Sn⁴⁺ + 2e⁻ → Sn²⁺:0.15|#c6c8c8|||1|Silvery metal; crumbles to grey powder in deep cold ("tin pest").|Solder, tin cans, bronze
Sb|830.6|139|0.2||−3, +3, +5|N|Sb₂O₃ + 6H⁺ + 6e⁻ → 2Sb + 3H₂O|0.15||#b4b6ba|||1|Brittle, silvery-blue metalloid.|Flame retardants, lead-acid batteries
Te|869.3|138|0.001||−2, +4, +6|N|Te + 2H⁺ + 2e⁻ → H₂Te|-0.46||#a9aaad||#dfb83a|1|Brittle, silvery-white metalloid.|CdTe solar panels, thermoelectrics
I|1008.4|139|0.45||−1, +1, +5, +7|N|I₂ + 2e⁻ → 2I⁻|0.54||#2c2640|#4a1e3c|#7a3fa0|1|Lustrous violet-black crystals that give off violet vapour.|Antiseptics, iodised salt, X-ray contrast
Xe|1170.4|140|0.00003||0, +2, +4, +6|N||||#f2f4f5|#f3f5f7||0|Colourless, dense gas; glows blue in a discharge.|Car headlights, anaesthesia, ion thrusters
Cs|375.7|244|3||+1|N|Cs⁺ + e⁻ → Cs|-3.03||#e0c98a|||1|Soft pale-gold metal that melts at 28 °C and explodes in water.|Atomic clocks, drilling fluids
Ba|502.8|215|425||+2|L|Ba²⁺ + 2e⁻ → Ba|-2.91||#c9c7bd|||1|Soft silvery metal; burns green.|X-ray contrast meals, green fireworks
La|538.1|207|39||+3|L|La³⁺ + 3e⁻ → La|-2.38||#c4c4bf|||1|Soft silvery-white metal.|Camera lenses, hybrid-car batteries
Ce|534.4|204|66.5||+3, +4|L|Ce³⁺ + 3e⁻ → Ce|-2.34|Ce⁴⁺ + e⁻ → Ce³⁺:1.72|#c2c0b6|||1|Iron-grey metal that throws sparks when scratched.|Lighter flints, glass polishing, catalysts
Pr|527.8|203|9.2||+3|L N|Pr³⁺ + 3e⁻ → Pr|-2.35||#c1c3b6|||1|Silvery metal that grows a green oxide coat.|Magnets, welders' goggles
Nd|533.1|201|41.5||+3|L N|Nd³⁺ + 3e⁻ → Nd|-2.32||#bfc0bc|||1|Silvery metal that tarnishes quickly.|The strongest permanent magnets, lasers
Pm|538.6|199|||+3|R|Pm³⁺ + 3e⁻ → Pm|-2.30||#c0c0bc|||1|Radioactive metal; its salts glow pale blue-green.|Nuclear batteries, luminous paint
Sm|544.5|198|7.05||+2, +3|N L|Sm³⁺ + 3e⁻ → Sm|-2.30||#c7c6bd|||1|Silvery metal.|Samarium-cobalt magnets, cancer treatment
Eu|547.1|198|2||+2, +3|N|Eu³⁺ + 3e⁻ → Eu|-1.99|Eu³⁺ + e⁻ → Eu²⁺:-0.36|#cfcabb|||1|Soft silvery metal, the most reactive lanthanide.|Red phosphors, anti-forgery ink on euro notes
Gd|593.4|196|6.2||+3|N|Gd³⁺ + 3e⁻ → Gd|-2.28||#c1c2bf|||1|Silvery-white metal, magnetic just below room temperature.|MRI contrast agents, neutron shielding
Tb|565.8|194|1.2||+3, +4|N|Tb³⁺ + 3e⁻ → Tb|-2.28||#c3c3bd|||1|Soft silvery-white metal.|Green phosphors, Terfenol-D actuators
Dy|573|192|5.2||+3|N|Dy³⁺ + 3e⁻ → Dy|-2.29||#c5c6c2|||1|Bright silvery metal.|Heat-resistant magnets in electric-car motors
Ho|581|192|1.3||+3|N|Ho³⁺ + 3e⁻ → Ho|-2.33||#c6c6c0|||1|Silvery metal with the highest magnetic moment of any element.|Lasers, magnet pole pieces
Er|589.3|189|3.5||+3|N|Er³⁺ + 3e⁻ → Er|-2.33||#c7c6c3|||1|Silvery metal; its oxide is pink.|Fibre-optic amplifiers, pink glass
Tm|596.7|190|0.52||+3|N|Tm³⁺ + 3e⁻ → Tm|-2.32||#c4c5c4|||1|Silvery-grey metal, the rarest stable lanthanide.|Portable X-ray sources
Yb|603.4|187|3.2||+2, +3|N L|Yb³⁺ + 3e⁻ → Yb|-2.19||#cbcbc6|||1|Soft silvery metal.|Atomic clocks, fibre lasers
Lu|523.5|187|0.8||+3|N|Lu³⁺ + 3e⁻ → Lu|-2.28||#c3c4c5|||1|Dense silvery-white metal.|PET scanner crystals, catalysts
Hf|658.5|175|3||+4|L N|Hf⁴⁺ + 4e⁻ → Hf|-1.55||#b8b8b4|||1|Lustrous silvery-grey metal.|Reactor control rods, chip gate insulators
Ta|728.4|170|2||+5|L N|Ta₂O₅ + 10H⁺ + 10e⁻ → 2Ta + 5H₂O|-0.75||#a4a9b4|||1|Blue-grey metal that shrugs off almost all acids.|Phone capacitors, surgical implants
W|758.8|162|1.25||+4, +6|L N|WO₂ + 4H⁺ + 4e⁻ → W + 2H₂O|-0.12||#9b9c9e|||1|Steel-grey metal with the highest melting point of any element.|Lamp filaments, drill bits, armour
Re|755.8|151|0.0007||+4, +7|N|Re³⁺ + 3e⁻ → Re|0.30||#b1b3b6|||1|Silvery-grey, dense, very high-melting metal.|Jet-engine superalloys
Os|814.2|144|0.0015||+4, +8|N|OsO₄ + 8H⁺ + 8e⁻ → Os + 4H₂O|0.84||#a3aebf|||1|Bluish-white metal, the densest element.|Fountain-pen tips, microscopy stain
Ir|865.2|141|0.001||+3, +4|N|Ir³⁺ + 3e⁻ → Ir|1.16||#d1d3d5|||1|Hard, brittle silvery metal, the most corrosion-resistant.|Spark plugs, crucibles
Pt|864.4|136|0.005||+2, +4|N|Pt²⁺ + 2e⁻ → Pt|1.18||#d3d2ce|||1|Heavy, greyish-white noble metal.|Catalytic converters, jewellery, chemotherapy
Au|890.1|136|0.004||+1, +3|N|Au³⁺ + 3e⁻ → Au|1.50|Au⁺ + e⁻ → Au:1.69|#e3b543|||1|Soft, bright yellow metal that never tarnishes.|Jewellery, electronics, reserves
Hg|1007.1|132|0.085||+1, +2|L N|Hg²⁺ + 2e⁻ → Hg|0.85|Hg₂²⁺ + 2e⁻ → 2Hg:0.80|#c9ccd1|||1|Heavy, silvery liquid metal at room temperature.|Fluorescent lamps; once thermometers
Tl|589.4|145|0.85||+1, +3|L|Tl⁺ + e⁻ → Tl|-0.34|Tl³⁺ + 2e⁻ → Tl⁺:1.25|#b5b8bc|||1|Soft, bluish-grey metal.|Infrared optics, heart scans
Pb|715.6|146|14||+2, +4|L|Pb²⁺ + 2e⁻ → Pb|-0.13|PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O:1.69|#8e939b|||1|Soft, dull blue-grey heavy metal.|Car batteries, radiation shielding
Bi|702.9|148|0.0085||+3|N L|Bi³⁺ + 3e⁻ → Bi|0.31||#c9b9bf|||1|Silvery-pink metal that grows iridescent stair-step crystals.|Stomach remedies, lead-free solder
Po|812.2|140|2e-10||−2, +2, +4|R|Po⁴⁺ + 4e⁻ → Po|0.76||#b8b8b8|||1|Silvery radioactive metal that glows blue from its own radiation.|Static eliminators, space heat sources
At|899|150|3e-20||−1, +1|R||||?|||0|Never seen in bulk: any visible amount would probably vaporise from its own radioactive heat.|Research into targeted alpha cancer therapy
Rn|1037.1|150|4e-13||0, +2|R||||#f0c93a|#f3f5f7||0|Colourless gas; the clear liquid and the solid glow from their own radiation, the solid steel-blue, then yellow, then orange-red as it is cooled.|Radiotherapy; a lung-cancer hazard in homes
Fr|393|260|1e-18||+1|R|Fr⁺ + e⁻ → Fr|-2.9||?|||1|Never seen in bulk: at most a few hundred thousand atoms have been held at once.|Research only
Ra|509.3|221|9e-7||+2|R|Ra²⁺ + 2e⁻ → Ra|-2.80||#e6e8ea|||1|Pure white metal that blackens in air; its compounds glow faintly blue.|Cancer therapy (Ra-223); once luminous dials
Ac|519.1|215|5.5e-10||+3|R|Ac³⁺ + 3e⁻ → Ac|-2.20||#d6d7d9|||1|Soft silvery-white metal that glows pale blue in the dark.|Targeted alpha therapy, neutron sources
Th|608.5|206|9.6||+4|N|Th⁴⁺ + 4e⁻ → Th|-1.83||#b7b6ae|||1|Silvery metal that slowly tarnishes black.|Gas mantles, possible reactor fuel
Pa|568.3|200|1.4e-6||+5|R||||#c3c4c4|||1|Bright silvery radioactive metal.|Research; dating ocean sediments
U|597.6|196|2.7||+4, +6|N|U³⁺ + 3e⁻ → U|-1.64||#9fa1a3|||1|Dense silvery-grey metal that tarnishes dark.|Nuclear fuel, armour-piercing shells
Np|604.5|190|3e-12||+6, +5, +4|H|Np³⁺ + 3e⁻ → Np|-1.77||#a9aaab|||1|Silvery radioactive metal.|Neutron detectors, making Pu-238
Pu|581.4|187|3e-11||+4, +3|H|Pu³⁺ + 3e⁻ → Pu|-1.98||#9c9a96|||1|Silvery metal that tarnishes yellow-olive and feels warm from its own decay.|Nuclear weapons, spacecraft power (Pu-238)
Am|576.4|180|||+3|H|Am³⁺ + 3e⁻ → Am|-2.05||#c2c4c6|||1|Soft silvery-white radioactive metal.|Smoke detectors
Cm|578.2|169|||+3|H|Cm³⁺ + 3e⁻ → Cm|-2.04||#b9babc|||1|Silvery metal that glows purple-red from its own radiation.|X-ray spectrometers on Mars rovers
Bk|598||||+3, +4|H|Bk³⁺ + 3e⁻ → Bk|-2.00||#bfc0c2|||1|Silvery radioactive metal, made a few milligrams at a time.|Target for making heavier elements
Cf|606.1||||+3|H|Cf³⁺ + 3e⁻ → Cf|-1.94||#c3c4c5|||1|Silvery metal; only milligrams have ever been isolated.|Neutron sources for reactor start-up and ore analysis
Es|614.46||||+3|H|Es³⁺ + 3e⁻ → Es|-1.91||#c9cacc|||1|Silvery metal that glows blue and damages its own crystal lattice with radiation.|Research only
Fm|627.2||||+3|H|Fm³⁺ + 3e⁻ → Fm|-1.89||?|||1||
Md|634.9||||+2, +3|H|Md³⁺ + 3e⁻ → Md|-1.65||?|||1||
No|639.3||||+2|H|No²⁺ + 2e⁻ → No|-2.50||?|||1||
Lr|478.6||||+3|H|Lr³⁺ + 3e⁻ → Lr|-1.96||?|||1||
Rf|||||+4|H||||?|||1||
Db|||||+5|H||||?|||1||
Sg|||||+6|H||||?|||1||
Bh|||||+7|H||||?|||1||
Hs|||||+8|H||||?|||1||
Mt||||||H||||?|||1||
Ds||||||H||||?|||1||
Rg||||||H||||?|||1||
Cn||||||H||||?|||1||
Nh||||||H||||?|||1||
Fl||||||H||||?|||1||
Mc||||||H||||?|||1||
Lv||||||H||||?|||1||
Ts||||||H||||?|||1||
Og||||||H||||?|||0||`;
// Electron affinity in kJ/mol (energy released when a free atom gains an electron); ~ estimated or calculated, - no value
window.PTEA='72.8 <0 59.6 <0 27.0 121.8 <0 141.0 328.2 <0 52.9 <0 41.8 134.1 72.0 200.4 348.6 <0 48.4 2.4 17.3 7.3 50.9 65.2 <0 14.8 63.9 111.7 119.2 <0 29.1 118.9 77.6 195.0 324.5 <0 46.9 5.0 30.0 41.8 88.5 72.1 ~61.4 100.9 110.3 54.2 125.9 <0 37.0 107.3 101.1 190.2 295.2 <0 45.5 14.0 53.8 57.9 10.5 9.4 ~14.9 ~12.5 11.2 20.5 12.7 1.4 <0.5 <0.5 3.1 <0.5 23.0 17.2 31.7 78.8 5.8 104.0 150.9 205.0 222.7 <0 30.9 34.4 90.9 ~143.1 233.1 <0 ~47.4 ~16.4 ~47.4 58.6 ~37.1 30.4 ~30.2 ~8.2 ~7.3 ~31.0 ~3.0 ~1.7 ~0.2 ~<0 ~16.3 ~<0 ~44.9 - - - - - - - ~151.0 - ~74.9 - ~35.3 ~74.9 ~165.9 ~7.3';
// All oxidation states known from compounds, common and rare; the common ones are in PTX
window.PTOX='-1 1;;-1 1;-2 0 1 2;-5 -1 0 1 2 3;-4 -3 -2 -1 0 1 2 3 4;-3 -2 -1 0 1 2 3 4 5;-2 -1 0 1 2;-1 0;0;-1 1;0 1 2;-2 -1 0 1 2 3;-4 -3 -2 -1 0 1 2 3 4;-3 -2 -1 0 1 2 3 4 5;-2 -1 0 1 2 3 4 5 6;-1 0 1 2 3 4 5 6 7;0;-1 1;1 2;0 1 2 3;-2 -1 0 1 2 3 4;-3 -1 0 1 2 3 4 5;-4 -2 -1 0 1 2 3 4 5 6;-3 -2 -1 0 1 2 3 4 5 6 7;-2 -1 0 1 2 3 4 5 6 7;-3 -1 0 1 2 3 4 5;-2 -1 0 1 2 3 4;-2 -1 0 1 2 3 4;-2 0 1 2;-5 -4 -3 -2 -1 0 1 2 3;-4 -3 -2 -1 0 1 2 3 4;-3 -2 -1 0 1 2 3 4 5;-2 -1 0 1 2 3 4 5 6;-1 1 2 3 4 5 7;2;-1 1;1 2;0 1 2 3;-2 0 1 2 3 4;-3 -1 0 1 2 3 4 5;-4 -2 -1 0 1 2 3 4 5 6;-1 0 1 2 3 4 5 6 7;-2 -1 0 1 2 3 4 5 6 7 8;-3 -1 0 1 2 3 4 5 6 7;0 1 2 3 4 5;-2 -1 0 1 2 3;-2 0 1 2;-5 -2 -1 0 1 2 3;-4 -3 -2 -1 0 1 2 3 4;-3 -2 -1 0 1 2 3 4 5;-2 -1 0 1 2 3 4 5 6;-1 1 2 3 4 5 6 7;0 2 4 6 8;-1 1;1 2;0 1 2 3;2 3 4;0 1 2 3 4 5;0 2 3 4;2 3;0 1 2 3;0 2 3;0 1 2 3;0 1 2 3 4;0 2 3 4;0 2 3;0 2 3;1 2 3;1 2 3;0 2 3;-2 0 1 2 3 4;-3 -1 0 1 2 3 4 5;-4 -2 -1 0 1 2 3 4 5 6;-3 -1 0 1 2 3 4 5 6 7;-2 -1 0 1 2 3 4 5 6 7 8;-3 -2 -1 0 1 2 3 4 5 6 7 8 9;-3 -2 -1 0 1 2 3 4 5 6;-3 -2 -1 0 1 2 3 5;-2 1 2;-5 -2 -1 1 2 3;-4 -2 -1 0 1 2 3 4;-3 -2 -1 1 2 3 4 5;-2 2 4 5 6;-1 1 3 5 7;2 6;1;2;2 3;-1 1 2 3 4;2 3 4 5;-1 1 2 3 4 5 6;2 3 4 5 6 7;2 3 4 5 6 7 8;2 3 4 5 6 7;2 3 4 5 6;2 3 4 5;2 3 4 5;2 3 4;2 3;2 3;2 3;3;4;5;0 6;7;8;;;;2;;;;;;';
// Specific heat at 25 °C, J/(g·K); CRC Handbook, see sources.csv
window.PTCP='14.304 5.193 3.582 1.825 1.026 0.709 1.04 0.918 0.824 1.03 1.228 1.023 0.897 0.705 0.769 0.71 0.479 0.52 0.757 0.647 0.568 0.523 0.489 0.449 0.479 0.449 0.421 0.444 0.385 0.388 0.371 0.32 0.329 0.321 0.474 0.248 0.363 0.301 0.298 0.278 0.265 0.251 0.248 0.238 0.243 0.244 0.235 0.232 0.233 0.228 0.207 0.202 0.214 0.158 0.242 0.204 0.195 0.192 0.193 0.19 - 0.197 0.182 0.236 0.182 0.17 0.165 0.168 0.16 0.155 0.154 0.144 0.14 0.132 0.137 0.13 0.131 0.133 0.129 0.14 0.129 0.129 0.122 0.126 - 0.094 - - 0.12 0.118 - 0.116 0.124 0.145 - - - - - - - - - - - - - - - - - - - - - - - -';
// Electrical resistivity at 290–300 K, nΩ·m; CRC Handbook (293 K), Kittel (295 K) and others, see sources.csv
// ~ estimate, s semiconductor, i insulator
window.PTRHO='i i 92.8 35.6 s 13750 i i i i 47.7 43.9 26.5 s i i i i 72 33.6 562 431 197 125 1440 96.1 58 69.3 16.78 59 148.5 s 333 s i i 128 132 596 421 145 53.4 140~ 74 48 105.4 15.87 72.7 87.5 110 413 s i i 205 332 615 744 700 643 750~ 940 900 1310 1150 926 814 860 676 250 582 331 131 52.8 186 91 51 105 22.14 961 164 208 1160 460 - i - 760~ - 152 191 257 1180 1430 689 1250 - - - - - - - - - - - - - - - - - - - - - -';
// Thermal conductivity at 300 K (gases at 1 atm), W/(m·K); Ho, Powell & Liley 1972, https://doi.org/10.1063/1.3253100, read from the scanned tables
// ~ estimated or extrapolated there, ! a rough estimate good to about ±50 %, - left out. Carbon (Acheson graphite), gallium, selenium and tellurium: plain average over the directions of the sample
window.PTTC='0.1815 0.152 84.7 200 27.0 134 0.02598 0.02674 0.0279 0.0493 141 156 237 148 0.235 0.269 0.0089 0.01772 102.4 201~ 15.8 21.9 30.7 93.7 7.82 80.2 100 90.7 401 116 48.3 59.9 50.0 2.37 0.122 0.00949 58.2 35.3~ 17.2~ 22.7 53.7 138 50.6 117 150 71.8 429 96.8 81.6 66.6 24.3 2.43 0.449 0.00569 35.9 18.4~ 13.5 11.4 12.5 16.5 17.9~ 13.3 13.9~ 10.5 11.1 10.7 16.2 14.3 16.9 34.9~ 16.4 23.0 57.5 174 47.9 87.6 147 71.6 317 8.34 46.1 35.3 7.86 20! - 0.00364~ - 18.6! 12! 54.0 47! 27.6 6.3~ 6.74 10! 10! 10! 10!';
// Magnetic type at 25 °C: F ferro-, A antiferro-, P para-, D diamagnetic
window.PTMAG='DDPDDDDPDDPPPDDDDDPPPPPAPFFFDDDDDDDDPPPPPPPPPPDDDPDDDDPPPPPPPPPPPPPPPPPPPPPPPPDDDDD--D---PPPPPPPPPP-------------------';
// Mohs hardness (Wikipedia, checked against pymatgen). Carbon: graphite; diamond is 10. Mercury: frozen.
window.PTMOHS=',,0.6,5.5,9.3,1.5,,,,,0.5,2.5,2.75,6.5,,2,,,0.4,1.75,,6,7,8.5,6,4,5,4,3,2.5,1.5,6,3.5,2,,,0.3,1.5,,5,6,5.5,,6.5,6,4.75,2.5,2,1.2,1.5,3,2.25,,,0.2,1.25,2.5,2.5,,,,,,,,,,,,,,5.5,6.5,7.5,7,7,6.5,3.5,2.5,1.5,1.2,1.5,2.25,,,,,,,3,,6,,,,,,,,,,,,,,,,,,,,,,,,,,';
