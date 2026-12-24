/**
 * Catalogo statico (MVP). In futuro sostituibile con un database/API di modelli
 * senza cambiare il resto: tutto passa da src/modules/catalog/index.ts.
 *
 * `family` raggruppa le varianti (es. tutti gli SH) ed è usata dalla Buy Box.
 */
export type CatalogModel = {
  id: string;
  brand: string;
  family: string;
  name: string;
  displacements: number[];
};

export const CATALOG: CatalogModel[] = [
  // Honda
  { id: "honda-sh", brand: "Honda", family: "SH", name: "SH", displacements: [125, 150, 300, 350] },
  { id: "honda-sh-mode", brand: "Honda", family: "SH Mode", name: "SH Mode", displacements: [125] },
  { id: "honda-pcx", brand: "Honda", family: "PCX", name: "PCX", displacements: [125, 150] },
  { id: "honda-forza", brand: "Honda", family: "Forza", name: "Forza", displacements: [125, 300, 350, 750] },
  { id: "honda-xadv", brand: "Honda", family: "X-ADV", name: "X-ADV", displacements: [750] },
  { id: "honda-cb125r", brand: "Honda", family: "CB125R", name: "CB125R", displacements: [125] },
  { id: "honda-cb500f", brand: "Honda", family: "CB500F", name: "CB500F", displacements: [500] },
  { id: "honda-cb650r", brand: "Honda", family: "CB650R", name: "CB650R", displacements: [650] },
  { id: "honda-cbr650r", brand: "Honda", family: "CBR650R", name: "CBR650R", displacements: [650] },
  { id: "honda-cb750-hornet", brand: "Honda", family: "CB750 Hornet", name: "CB750 Hornet", displacements: [750] },
  { id: "honda-cb1000r", brand: "Honda", family: "CB1000R", name: "CB1000R", displacements: [1000] },
  { id: "honda-nc750x", brand: "Honda", family: "NC750X", name: "NC750X", displacements: [750] },
  { id: "honda-transalp", brand: "Honda", family: "Transalp", name: "Transalp", displacements: [750] },
  { id: "honda-africa-twin", brand: "Honda", family: "Africa Twin", name: "Africa Twin", displacements: [1000, 1100] },
  { id: "honda-integra", brand: "Honda", family: "Integra", name: "Integra", displacements: [750] },
  // Piaggio
  { id: "piaggio-liberty", brand: "Piaggio", family: "Liberty", name: "Liberty", displacements: [50, 125, 150] },
  { id: "piaggio-beverly", brand: "Piaggio", family: "Beverly", name: "Beverly", displacements: [300, 350, 400, 500] },
  { id: "piaggio-medley", brand: "Piaggio", family: "Medley", name: "Medley", displacements: [125, 150] },
  { id: "piaggio-mp3", brand: "Piaggio", family: "MP3", name: "MP3", displacements: [300, 400, 500, 530] },
  { id: "piaggio-zip", brand: "Piaggio", family: "Zip", name: "Zip", displacements: [50, 125] },
  { id: "piaggio-fly", brand: "Piaggio", family: "Fly", name: "Fly", displacements: [50, 125, 150] },
  { id: "piaggio-typhoon", brand: "Piaggio", family: "Typhoon", name: "Typhoon", displacements: [50, 125] },
  { id: "piaggio-x10", brand: "Piaggio", family: "X10", name: "X10", displacements: [125, 350, 500] },
  // Vespa
  { id: "vespa-primavera", brand: "Vespa", family: "Primavera", name: "Primavera", displacements: [50, 125, 150] },
  { id: "vespa-sprint", brand: "Vespa", family: "Sprint", name: "Sprint", displacements: [50, 125, 150] },
  { id: "vespa-gts", brand: "Vespa", family: "GTS", name: "GTS", displacements: [125, 300, 310] },
  // Kymco
  { id: "kymco-agility", brand: "Kymco", family: "Agility", name: "Agility", displacements: [50, 125, 150, 200] },
  { id: "kymco-people", brand: "Kymco", family: "People", name: "People S", displacements: [125, 150, 200, 300] },
  { id: "kymco-xtown", brand: "Kymco", family: "X-Town", name: "X-Town", displacements: [125, 300] },
  { id: "kymco-downtown", brand: "Kymco", family: "Downtown", name: "Downtown", displacements: [125, 300, 350] },
  { id: "kymco-xciting", brand: "Kymco", family: "Xciting", name: "Xciting", displacements: [250, 300, 400, 500] },
  { id: "kymco-ak-550", brand: "Kymco", family: "AK 550", name: "AK 550", displacements: [550] },
  { id: "kymco-like", brand: "Kymco", family: "Like", name: "Like", displacements: [50, 125, 150] },
  { id: "kymco-super-8", brand: "Kymco", family: "Super 8", name: "Super 8", displacements: [50, 125] },
  // Yamaha
  { id: "yamaha-xmax", brand: "Yamaha", family: "X-MAX", name: "X-MAX", displacements: [125, 250, 300, 400] },
  { id: "yamaha-nmax", brand: "Yamaha", family: "NMAX", name: "NMAX", displacements: [125, 155] },
  { id: "yamaha-tmax", brand: "Yamaha", family: "T-MAX", name: "T-MAX", displacements: [500, 530, 560] },
  { id: "yamaha-mt-125", brand: "Yamaha", family: "MT-125", name: "MT-125", displacements: [125] },
  { id: "yamaha-mt-03", brand: "Yamaha", family: "MT-03", name: "MT-03", displacements: [321] },
  { id: "yamaha-mt-07", brand: "Yamaha", family: "MT-07", name: "MT-07", displacements: [700] },
  { id: "yamaha-mt-09", brand: "Yamaha", family: "MT-09", name: "MT-09", displacements: [850, 890] },
  { id: "yamaha-r125", brand: "Yamaha", family: "R125", name: "R125", displacements: [125] },
  { id: "yamaha-r3", brand: "Yamaha", family: "R3", name: "R3", displacements: [321] },
  { id: "yamaha-r6", brand: "Yamaha", family: "R6", name: "R6", displacements: [600] },
  { id: "yamaha-r1", brand: "Yamaha", family: "R1", name: "R1", displacements: [1000] },
  { id: "yamaha-tracer-7", brand: "Yamaha", family: "Tracer 7", name: "Tracer 7", displacements: [700] },
  { id: "yamaha-tracer-9", brand: "Yamaha", family: "Tracer 9", name: "Tracer 9", displacements: [850, 890] },
  { id: "yamaha-t-n-r-700", brand: "Yamaha", family: "Ténéré 700", name: "Ténéré 700", displacements: [700] },
  { id: "yamaha-xsr700", brand: "Yamaha", family: "XSR700", name: "XSR700", displacements: [700] },
  { id: "yamaha-xsr900", brand: "Yamaha", family: "XSR900", name: "XSR900", displacements: [850, 890] },
  { id: "yamaha-tricity", brand: "Yamaha", family: "Tricity", name: "Tricity", displacements: [125, 155, 300] },
  { id: "yamaha-aerox", brand: "Yamaha", family: "Aerox", name: "Aerox", displacements: [50, 155] },
  // SYM
  { id: "sym-symphony", brand: "SYM", family: "Symphony", name: "Symphony", displacements: [50, 125, 150, 200] },
  { id: "sym-jet", brand: "SYM", family: "Jet", name: "Jet 14", displacements: [50, 125, 200] },
  { id: "sym-cruisym", brand: "SYM", family: "Cruisym", name: "Cruisym", displacements: [125, 150, 250, 300] },
  { id: "sym-joymax-z", brand: "SYM", family: "Joymax Z", name: "Joymax Z", displacements: [125, 300] },
  { id: "sym-maxsym", brand: "SYM", family: "Maxsym", name: "Maxsym", displacements: [400, 600] },
  // Aprilia
  { id: "aprilia-srgt", brand: "Aprilia", family: "SR GT", name: "SR GT", displacements: [125, 200] },
  { id: "aprilia-rs-125", brand: "Aprilia", family: "RS 125", name: "RS 125", displacements: [125] },
  { id: "aprilia-rs-660", brand: "Aprilia", family: "RS 660", name: "RS 660", displacements: [660] },
  { id: "aprilia-tuono-660", brand: "Aprilia", family: "Tuono 660", name: "Tuono 660", displacements: [660] },
  { id: "aprilia-tuono-v4", brand: "Aprilia", family: "Tuono V4", name: "Tuono V4", displacements: [1100] },
  { id: "aprilia-rsv4", brand: "Aprilia", family: "RSV4", name: "RSV4", displacements: [1000, 1100] },
  { id: "aprilia-shiver-750", brand: "Aprilia", family: "Shiver 750", name: "Shiver 750", displacements: [750] },
  { id: "aprilia-dorsoduro-750", brand: "Aprilia", family: "Dorsoduro 750", name: "Dorsoduro 750", displacements: [750] },
  { id: "aprilia-tuareg-660", brand: "Aprilia", family: "Tuareg 660", name: "Tuareg 660", displacements: [660] },
  { id: "aprilia-scarabeo", brand: "Aprilia", family: "Scarabeo", name: "Scarabeo", displacements: [50, 125, 150, 200] },
  { id: "aprilia-sportcity", brand: "Aprilia", family: "Sportcity", name: "Sportcity", displacements: [125, 250] },
  // Suzuki
  { id: "suzuki-burgman", brand: "Suzuki", family: "Burgman", name: "Burgman", displacements: [125, 200, 400, 650] },
  { id: "suzuki-gsx-s750", brand: "Suzuki", family: "GSX-S750", name: "GSX-S750", displacements: [750] },
  { id: "suzuki-gsx-s1000", brand: "Suzuki", family: "GSX-S1000", name: "GSX-S1000", displacements: [1000] },
  { id: "suzuki-v-strom-650", brand: "Suzuki", family: "V-Strom 650", name: "V-Strom 650", displacements: [650] },
  { id: "suzuki-v-strom-1050", brand: "Suzuki", family: "V-Strom 1050", name: "V-Strom 1050", displacements: [1050] },
  { id: "suzuki-sv650", brand: "Suzuki", family: "SV650", name: "SV650", displacements: [650] },
  { id: "suzuki-gsx-r125", brand: "Suzuki", family: "GSX-R125", name: "GSX-R125", displacements: [125] },
  { id: "suzuki-gsx-r600", brand: "Suzuki", family: "GSX-R600", name: "GSX-R600", displacements: [600] },
  { id: "suzuki-gsx-r750", brand: "Suzuki", family: "GSX-R750", name: "GSX-R750", displacements: [750] },
  { id: "suzuki-gsx-r1000", brand: "Suzuki", family: "GSX-R1000", name: "GSX-R1000", displacements: [1000] },
  { id: "suzuki-hayabusa", brand: "Suzuki", family: "Hayabusa", name: "Hayabusa", displacements: [1300, 1340] },
  { id: "suzuki-address", brand: "Suzuki", family: "Address", name: "Address", displacements: [125] },
  // BMW
  { id: "bmw-c400", brand: "BMW", family: "C 400", name: "C 400 X / GT", displacements: [350] },
  { id: "bmw-r-1250-gs", brand: "BMW", family: "R 1250 GS", name: "R 1250 GS", displacements: [1250] },
  { id: "bmw-r-1300-gs", brand: "BMW", family: "R 1300 GS", name: "R 1300 GS", displacements: [1300] },
  { id: "bmw-r-1200-gs", brand: "BMW", family: "R 1200 GS", name: "R 1200 GS", displacements: [1200] },
  { id: "bmw-f-850-gs", brand: "BMW", family: "F 850 GS", name: "F 850 GS", displacements: [850] },
  { id: "bmw-f-800-gs", brand: "BMW", family: "F 800 GS", name: "F 800 GS", displacements: [800] },
  { id: "bmw-f-900-r-xr", brand: "BMW", family: "F 900 R / XR", name: "F 900 R / XR", displacements: [900] },
  { id: "bmw-g-310-r", brand: "BMW", family: "G 310 R", name: "G 310 R", displacements: [310] },
  { id: "bmw-g-310-gs", brand: "BMW", family: "G 310 GS", name: "G 310 GS", displacements: [310] },
  { id: "bmw-s-1000-rr", brand: "BMW", family: "S 1000 RR", name: "S 1000 RR", displacements: [1000] },
  { id: "bmw-s-1000-r", brand: "BMW", family: "S 1000 R", name: "S 1000 R", displacements: [1000] },
  { id: "bmw-r-ninet", brand: "BMW", family: "R nineT", name: "R nineT", displacements: [1170, 1200] },
  { id: "bmw-c-650-gt-sport", brand: "BMW", family: "C 650 GT / Sport", name: "C 650 GT / Sport", displacements: [650] },
  // Kawasaki
  { id: "kawasaki-z125", brand: "Kawasaki", family: "Z125", name: "Z125", displacements: [125] },
  { id: "kawasaki-z400", brand: "Kawasaki", family: "Z400", name: "Z400", displacements: [400] },
  { id: "kawasaki-z650", brand: "Kawasaki", family: "Z650", name: "Z650", displacements: [650] },
  { id: "kawasaki-z750", brand: "Kawasaki", family: "Z750", name: "Z750", displacements: [750] },
  { id: "kawasaki-z900", brand: "Kawasaki", family: "Z900", name: "Z900", displacements: [900] },
  { id: "kawasaki-z1000", brand: "Kawasaki", family: "Z1000", name: "Z1000", displacements: [1000] },
  { id: "kawasaki-ninja-125", brand: "Kawasaki", family: "Ninja 125", name: "Ninja 125", displacements: [125] },
  { id: "kawasaki-ninja-400", brand: "Kawasaki", family: "Ninja 400", name: "Ninja 400", displacements: [400] },
  { id: "kawasaki-ninja-650", brand: "Kawasaki", family: "Ninja 650", name: "Ninja 650", displacements: [650] },
  { id: "kawasaki-er-6n", brand: "Kawasaki", family: "ER-6n", name: "ER-6n", displacements: [650] },
  { id: "kawasaki-versys-650", brand: "Kawasaki", family: "Versys 650", name: "Versys 650", displacements: [650] },
  { id: "kawasaki-versys-1000", brand: "Kawasaki", family: "Versys 1000", name: "Versys 1000", displacements: [1000] },
  { id: "kawasaki-vulcan-s", brand: "Kawasaki", family: "Vulcan S", name: "Vulcan S", displacements: [650] },
  { id: "kawasaki-zx-6r", brand: "Kawasaki", family: "ZX-6R", name: "ZX-6R", displacements: [636] },
  { id: "kawasaki-zx-10r", brand: "Kawasaki", family: "ZX-10R", name: "ZX-10R", displacements: [1000] },
  // Ducati
  { id: "ducati-monster", brand: "Ducati", family: "Monster", name: "Monster", displacements: [600, 695, 796, 821, 937, 1200] },
  { id: "ducati-scrambler", brand: "Ducati", family: "Scrambler", name: "Scrambler", displacements: [400, 800, 1100] },
  { id: "ducati-multistrada", brand: "Ducati", family: "Multistrada", name: "Multistrada", displacements: [950, 1200, 1260] },
  { id: "ducati-panigale", brand: "Ducati", family: "Panigale", name: "Panigale", displacements: [899, 959, 1199, 1299] },
  { id: "ducati-panigale-v2", brand: "Ducati", family: "Panigale V2", name: "Panigale V2", displacements: [955] },
  { id: "ducati-panigale-v4", brand: "Ducati", family: "Panigale V4", name: "Panigale V4", displacements: [1100] },
  { id: "ducati-hypermotard", brand: "Ducati", family: "Hypermotard", name: "Hypermotard", displacements: [796, 821, 939, 950] },
  { id: "ducati-diavel", brand: "Ducati", family: "Diavel", name: "Diavel", displacements: [1200, 1260] },
  { id: "ducati-streetfighter-v2", brand: "Ducati", family: "Streetfighter V2", name: "Streetfighter V2", displacements: [955] },
  { id: "ducati-streetfighter-v4", brand: "Ducati", family: "Streetfighter V4", name: "Streetfighter V4", displacements: [1100] },
  { id: "ducati-supersport", brand: "Ducati", family: "SuperSport", name: "SuperSport", displacements: [939, 950] },
  { id: "ducati-desertx", brand: "Ducati", family: "DesertX", name: "DesertX", displacements: [937] },
];

/** Valore speciale per "il mio modello non c'è" */
export const OTHER_MODEL_ID = "other";
