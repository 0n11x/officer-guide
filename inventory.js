// =========================================================================
// MV JSW SALEM — EXCEL SHEET TABLE & CHECKLIST INVENTORY MODULE (inventory.js)
// =========================================================================

const EXCEL_INVENTORY_SHEETS = {
  midstore: {
    tabLabel: "Mid-Store",
    title: "MID-STORE (FIRE FIGHTING EQUIPMENT)",
    remarks: "Vessel: MV JSW SALEM • Flag: Panama",
    hasCheck: false,
    headers: ["ITEMS", "QUANTITY", "SERIAL / EXPIRY / NOTES"],
    rows: [
      ["FOAM APPLICATOR W/ 4x20L CONCENTRATED FOAM (HELI USE)", "2 SETS", "EXPIRATION: AUGUST 2032"],
      ["CONCENTRATED FOAM FLUOROPROTEIN 3% 25L", "2 CONTAINERS", "EXPIRATION: AUGUST 2032"],
      ["PORTABLE CO2 FIRE EXTINGUISHER 5 KG.", "4 btls", "-"],
      ["PORTABLE DRY POWDER FIRE EXTINGUISHER 6 KG.", "8 btls", "-"],
      ["SELF CONTAINED AIR BREATHING APPARATUS", "2 set", "Bottle Serial # OH3590, OH3577"],
      ["SCBA SPARE BOTTLES", "4 btls", "Bottle Serial # OH3554, OH3567, OH3578, OH3574"],
      ["FIREMAN'S OUTFIT", "2 set", "-"],
      ["FIREMAN'S GLOVES", "2 pairs", "-"],
      ["FIREMAN'S BOOTS", "2 pairs", "-"],
      ["SAFETY LAMP", "2 pcs", "Renewed Batt.: Jan 2025 & Next Change: Oct 2028"],
      ["HELI OPS: FIRST AID KIT", "1 set", "Expiry Date: JULY 2027"],
      ["HELI OPS: RED EMERGENCY SIGNALING LAMP OR BATTONS", "2 pcs", "-"],
      ["HELI OPS: AXE", "2 pcs", "-"],
      ["HELI OPS: CROW BAR", "1 pc", "-"],
      ["HELI OPS: ADJUSTABLE WRENCH", "1 pc", "-"],
      ["HELI OPS: FIRE RESISTANT BLANKET", "1 pc", "-"],
      ["HELI OPS: 60CM BOLT / WIRE CUTTER", "1 pc", "-"],
      ["HELI OPS: GRAB OF SALVING HOOK", "1 pc", "-"],
      ["HELI OPS: HEAVY DUTY HACK SAW W/ SPARE BLADES", "1 pc", "6 Blade Spare"],
      ["HELI OPS: LADDER", "1 pc", "-"],
      ["HELI OPS: LIFELINE 15mtrs X 5mm", "1 rl", "-"],
      ["HELI OPS: SIDE-CUTTING PLIERS", "1 pc", "-"],
      ["HELI OPS: ASSORTED SCREWDRIVERS", "1 set", "-"],
      ["HELI OPS: HARNESS KNIFE WITH SHEATH", "1 pc", "-"],
      ["HELI OPS: RUBBER GLOVES", "2 prs", "-"],
      ["HELI OPS: WIND SACK", "1 pc", "-"]
    ]
  },

  firestation: {
    tabLabel: "Fire Station",
    title: "FIRE STATION",
    remarks: "Vessel: JSW SALEM • Flag: PANAMA",
    hasCheck: false,
    headers: ["ITEM", "QUANTITY", "SERIAL # / REMARKS"],
    rows: [
      ["SELF CONTAINED AIR BREATHING APPARATUS", "1 set", "Bottle Serial # 003092"],
      ["SCBA CYLINDER BOTTLE ( SPARE )", "2 btls", "Bottle Serial # 002630, 001364"],
      ["SCBA CYLINDER BOTTLE ( FOR TRAINING )", "2 btls", "Bottle Serial # 001218, 001048"],
      ["FIREMAN'S OUTFIT", "1 sets", "-"],
      ["SAFETY LAMP", "1 pc", "Renewed Batt.: JAN 2025 & Next Change: OCT 2028"],
      ["FIREMAN'S BOOTS", "1 pair", "-"],
      ["FIREMAN'S GLOVES", "1 pair", "-"],
      ["SAFETY AXE", "1 pc", "-"],
      ["SAFETY LINE FIRE PROOF", "1 pc", "-"],
      ["SAFETY BELT", "1 pc", "-"],
      ["PORTABLE FOAM FIRE EXTINGUISHER 9L", "12 btls", "-"],
      ["PORTABLE CO2 FIRE EXTINGUISHER 5KG", "1 btl", "-"],
      ["INTERNATIONAL SHORE CONNECTION", "2 sets", "-"],
      ["EMERGENCY ESCAPE BREATHING DEVICE ( EEBD )", "1 unit", "-"],
      ["AIR COMPRESSOR FOR SCBA", "1 unit", "-"]
    ]
  },

  bdeck: {
    tabLabel: "B-Deck Stn",
    title: "B-DECK FIRE STATION",
    remarks: "Vessel: JSW SALEM • Flag: PANAMA",
    hasCheck: false,
    headers: ["ITEM", "QUANTITY", "REMARKS / SERIAL"],
    rows: [
      ["SELF CONTAINED BREATHING APPARATUS", "1 PC", "Cylinder Serial Number: 002479"],
      ["FIREMAN'S OUTFIT", "1 SET", "-"],
      ["FIREMAN'S BOOTS", "1 PC", "-"],
      ["SAFETY LAMP", "1 PC", "RENEWED BATTERY: JAN 2025 | NEXT RENEWAL: OCT 2028"],
      ["SAFETY LINE", "1 PC", "-"],
      ["FIREMAN'S GLOVES", "1 PAIR", "-"],
      ["FIREMAN'S AXE", "1 PC", "-"],
      ["EEBD SPARE (SABRE ELSA)", "1 PC", "-"],
      ["PORTABLE CO2 FIRE EXTINGUISHER 5 KG", "12 PCS", "-"],
      ["PORTABLE DRY POWDER FIRE EXTINGUISHER 6 KG", "24 PCS", "-"],
      ["SPARE TORCH / SAFETY LAMP", "1 PC / 6 PCS", "-"],
      ["SPARE LIGHTS FOR LIFEJACKETS & IMMERSION SUIT", "14 PCS", "-"],
      ["SPARE LIFEBOAT WINDPROOF MATCHES", "2 PCS", "-"],
      ["SOLAS TAPE", "2 COIL", "-"],
      ["IMMERSION SUIT REPAIR KIT", "1 SET", "-"],
      ["WAX FOR IMMERSION SUIT ZIPPER", "3 PCS", "-"],
      ["BATTERY SIZE C", "38 PCS", "-"],
      ["BATTERY SIDE A", "64 PCS", "-"],
      ["SPARE SELF IGNITING LIGHT", "5 PCS", "-"],
      ["ROPE POLYPROPHELINE", "1 COIL", "-"],
      ["LIFEJACKET", "5 PCS", "-"],
      ["FIRE HOSE NOZZLE", "2 PCS", "-"],
      ["SCBA MASK", "4 PCS", "-"],
      ["WHISTLE", "9 PCS", "-"],
      ["STROBE LIGHT CASING", "3 PCS", "-"],
      ["WOODEN MALLET", "2 PCS", "-"],
      ["SPANNER", "5 PCS", "-"],
      ["FIREMAN'S BOOTS (SPARE)", "2 PAIRS", "-"],
      ["WATER MAKER KIT", "1 SET", "-"],
      ["FIREMAN'S OUTFIT (SPARE)", "2 PCS", "-"],
      ["MAGNETIC COMPASS FOR RESCUE BOAT", "1 PC", "-"],
      ["JACK KNIFE", "2 PCS", "-"]
    ]
  },

  upperdeck: {
    tabLabel: "U-Deck Lkr",
    title: "UPPER DECK LOCKER",
    remarks: "Vessel: JSW SALEM • Flag: PANAMA",
    hasCheck: false,
    headers: ["ITEM", "QUANTITY", "SPECIFICATION"],
    rows: [
      ["SMOKE DETECTOR TESTER", "1 CAN", "-"],
      ["PORTABLE DRY POWDER FIRE EXTINGUISHER 2KG", "10 BOTTLES", "-"],
      ["PORTABLE CO2 FIRE EXTINGUISHER 5KG", "10 BOTTLES", "-"],
      ["AFFF Agent for Movable Foam Extinguisher (20Ltrs)", "4 CONTAINERS", "-"],
      ["CO2 REPELLANT FOR AIR-FORM 135L (SPARE)", "2 BOTTLES", "-"],
      ["CASTROL BIOLUB FOR RESCUE BOAT", "10 LITERS", "-"],
      ["EMPTY STAINLESS FOAM CASK 20L", "2 PCS", "-"],
      ["SPARE CO2 NOZZLE", "3 PCS", "-"],
      ["SPARE FOAM NOZZLE", "5 PCS", "-"],
      ["FIRE HOSE NOZZLE", "8 PCS", "-"],
      ["SPARE FIRE HOSE COUPLING FOR FOAM APPLICATOR HOSE", "1 PAIR", "-"],
      ["FIRE HOSE COUPLING", "4 PAIR", "-"],
      ["SPARE FIRE HOSE FOR DECK (30m w/ coupling)", "2 COILS", "50mm dia x 30 mtrs w/ coupling"],
      ["SPARE FIRE HOSE FOR DECK (20m w/ coupling)", "3 COILS", "50mm dia x 20 mtrs w/ coupling"],
      ["SPARE FIRE HOSE FOR DECK (30m w/out coupling)", "5 COILS", "50mm dia x 30 mtrs w/out coupling"],
      ["SPARE FIRE HOSE FOR DECK (20m w/out coupling)", "9 COILS", "50mm dia x 20 mtrs w/out coupling"],
      ["SPARE FIRE HOSE FOR ENGINE (15m w/out coupling)", "4 COILS", "50mm dia x 15 mtrs w/out coupling"],
      ["CHAIN FOR HYDRANT", "25 PCS", "-"],
      ["SPARE SPANNER", "4 PCS", "-"],
      ["HYDRANT CAP", "5 PCS", "-"],
      ["COPPER WIRE", "3 COILS", "-"],
      ["FIRE EXTINGUISHER BRACKET (PIN)", "6 PCS", "-"],
      ["LIFEBOAT / RESCUE BOAT FLOATER", "4 PCS", "-"],
      ["FIRE EXTINGUISHER BRACKET (STROP)", "6 PCS", "-"]
    ]
  },

  ljsuits: {
    tabLabel: "LJ & Suits",
    title: "IMMERSION SUIT AND LIFE JACKET",
    remarks: "TOTAL: 42 Life Jackets / 36 Immersion Suits • Next Leak & Pressure Test: 11 MAY 2027 • Annual Insp: 30 Mar 2026 (Singapore)",
    hasCheck: false,
    headers: ["DECK", "LOCATION", "LJ", "SUIT", "SERIAL NO."],
    rows: [
      ["Bridge", "Bridge", "2", "2", "B120087, B120055"],
      ["Capt.'s Deck", "Captain's Cabin", "1", "1", "B120087"],
      ["C Deck", "Chief Engr. Cabin", "1", "1", "B120087"],
      ["C Deck", "Owner's Room", "1", "1", "B120087"],
      ["C Deck", "Pilot Cabin", "1", "1", "B120077"],
      ["B Deck", "Chief Officer", "1", "1", "B120058"],
      ["B Deck", "Second Officer", "1", "1", "B120062"],
      ["B Deck", "Third Officer", "1", "1", "B120063"],
      ["B Deck", "Officer 'A' (Spare)", "1", "1", "B120079"],
      ["B Deck", "First Engr.", "1", "1", "B120074"],
      ["B Deck", "Second Engr.", "1", "1", "B120084"],
      ["B Deck", "Third Engr.", "1", "1", "B120080"],
      ["B Deck", "Electrician", "1", "1", "B120085"],
      ["A Deck", "Bosun", "1", "1", "B120065"],
      ["A Deck", "A/B A", "1", "1", "B120056"],
      ["A Deck", "A/B B", "1", "1", "B120064"],
      ["A Deck", "A/B C", "1", "1", "B120072"],
      ["A Deck", "O/S1", "1", "1", "B120087"],
      ["A Deck", "O/S2", "1", "1", "B120054"],
      ["A Deck", "O/S3", "1", "1", "B120073"],
      ["A Deck", "No.1 Oiler", "1", "1", "B120060"],
      ["A Deck", "Oiler A", "1", "1", "B120081"],
      ["A Deck", "Oiler B", "1", "1", "B120078"],
      ["A Deck", "Oiler C", "1", "1", "B120061"],
      ["A Deck", "C/Cook", "1", "1", "B120070"],
      ["A Deck", "Wiper", "1", "1", "B120087"],
      ["A Deck", "O/S (D) Spare", "1", "1", "B120071"],
      ["A Deck", "O/S (E) Spare", "1", "1", "B120051"],
      ["Boat Deck", "Second Cook", "1", "1", "B120069"],
      ["Boat Deck", "Messman", "1", "1", "B120068"],
      ["Boat Deck", "OFFICER'S MESS", "1", "0", "-"],
      ["Boat Deck", "CREW MESS", "1", "0", "-"],
      ["Upper Deck", "Hospital", "1", "1", "B120053"],
      ["Upper Deck", "Bosun Store", "6", "2", "B120053, B120053"],
      ["Second Deck", "Engine Control Room", "2", "2", "B120082, B120083"],
      ["TOTAL", "ALL LOCATIONS", "42", "36", "Next Test: 11 MAY 2027"]
    ]
  },

  eebd: {
    tabLabel: "EEBD",
    title: "EMERGENCY ESCAPE BREATHING DEVICE (EEBD)",
    remarks: "Annual Insp: 30 Mar 2026 (Singapore) • Hydrostatic Test: 12 Apr 2026 (Lanshan, China)",
    hasCheck: true,
    headers: ["#", "QNTY", "LOCATION", "MAKER"],
    rows: [
      ["1", "1", "Wheel house", "Haizou"],
      ["2", "1", "B-DECK (Fire Locker) SPARE", "Sabre (ELSA)"],
      ["3", "1", "Officer lounge (Boat Deck)", "Haizou"],
      ["4", "1", "Fire station (Upper Deck)", "Shanghai Fang Zhan"],
      ["5", "1", "Ship's office (Upper Deck)", "Haizou"],
      ["6", "1", "E.C.R", "Haizou"],
      ["7", "1", "Engine room (2nd Deck)", "Haizou"],
      ["8", "1", "Engine Workshop (3rd Deck)", "Haizou"],
      ["9", "1", "Engine room (3rd Deck)", "Haizou"],
      ["10", "1", "Engine room (Lower Deck)", "Haizou"],
      ["11", "1", "Engine room (Lower Deck)", "Haizou"]
    ]
  },

  scba: {
    tabLabel: "SCBA",
    title: "SELF CONTAINED BREATHING APPARATUS (CYLINDERS)",
    remarks: "Annual Insp: 30 Mar 2026 (Singapore) • Hydrostatic Test: 12 Apr 2026 (Lanshan, China)",
    hasCheck: true,
    headers: ["#", "QNTY", "LOCATION", "MAKER", "CAP.", "SERIAL NO."],
    rows: [
      ["1", "1", "Fire Station", "Haizou", "5.0 kgs", "003092"],
      ["2", "1", "Fire Station", "Haizou", "5.0 kgs", "002630"],
      ["3", "1", "Fire Station", "Haizou", "5.0 kgs", "001218"],
      ["4", "1", "Fire Station", "Haizou", "5.0 kgs", "001364"],
      ["5", "1", "Fire Station", "Haizou", "5.0 kgs", "001048"],
      ["6", "1", "Fire Station", "Haizou", "5.0 kgs", "002904"],
      ["7", "1", "Fire Station", "Haizou", "5.0 kgs", "002912"],
      ["8", "1", "Fire Station", "Haizou", "5.0 kgs", "002479"],
      ["9", "1", "Fire Station", "Life Gem", "5.0 kgs", "3D60292"],
      ["10", "1", "Fire Station", "Life Gem", "5.0 kgs", "3D60321"],
      ["11", "1", "Helicopter", "Scott", "5.0 kgs", "OH 3554"],
      ["12", "1", "Helicopter", "Scott", "5.0 kgs", "OH 3577"],
      ["13", "1", "Helicopter", "Scott", "5.0 kgs", "OH 3574"],
      ["14", "1", "Helicopter", "Scott", "5.0 kgs", "OH 3578"],
      ["15", "1", "Helicopter", "Scott", "5.0 kgs", "OH 3590"],
      ["16", "1", "Helicopter", "Scott", "5.0 kgs", "OH 3567"]
    ]
  },

  hoses: {
    tabLabel: "Fire Hoses",
    title: "FIRE HOSE INVENTORY (TOTAL = 44 COILS)",
    remarks: "Summary: Deck 24 coils (25m) • Accom 12 coils (25m) • SG Rm 1 coil (15m) • E/R 7 coils (15m) • Next Pressure Test: 03 March 2027",
    hasCheck: false,
    headers: ["#", "AREA", "LOCATION", "QTY", "SIZE & LENGTH"],
    rows: [
      ["1", "ACCOM", "Bridge Deck", "2 Coils", "50mm dia x 25 mtrs"],
      ["2", "ACCOM", "Captain's Deck", "2 Coils", "50mm dia x 25 mtrs"],
      ["3", "ACCOM", "C Deck", "2 Coils", "50mm dia x 25 mtrs"],
      ["4", "ACCOM", "B Deck", "2 Coils", "50mm dia x 25 mtrs"],
      ["5", "ACCOM", "A Deck", "2 Coils", "50mm dia x 25 mtrs"],
      ["6", "ACCOM", "Boat Deck", "2 Coils", "50mm dia x 25 mtrs"],
      ["7", "DECK", "Emergency Generator's Deck", "1 Coil", "50mm dia x 25 mtrs"],
      ["8", "DECK", "Upper Deck Port & Stbd Gangway", "2 Coils", "50mm dia x 25 mtrs"],
      ["9", "DECK", "Deck Open Space Aft mooring station", "2 Coils", "50mm dia x 25 mtrs"],
      ["10", "DECK", "Deck Open Space Between Gangway & CH.9", "2 Coils", "50mm dia x 25 mtrs"],
      ["11", "DECK", "Deck Open Space Between CH.9 & CH.8", "2 Coils", "50mm dia x 25 mtrs"],
      ["12", "DECK", "Deck Open Space Between CH.8 & CH.7", "2 Coils", "50mm dia x 25 mtrs"],
      ["13", "DECK", "Deck Open Space Between CH.7 & CH.6", "2 Coils", "50mm dia x 25 mtrs"],
      ["14", "DECK", "Deck Open Space Between CH.6 & CH.5", "2 Coils", "50mm dia x 25 mtrs"],
      ["15", "DECK", "Deck Open Space Between CH.5 & CH.4", "2 Coils", "50mm dia x 25 mtrs"],
      ["16", "DECK", "Deck Open Space Between CH.4 & CH.3", "2 Coils", "50mm dia x 25 mtrs"],
      ["17", "DECK", "Deck Open Space Between CH.2 & CH.1", "2 Coils", "50mm dia x 25 mtrs"],
      ["18", "DECK", "Deck Open Space Between CH.1 & F'castle", "2 Coils", "50mm dia x 25 mtrs"],
      ["19", "DECK", "Deck Open Space Forward Mooring Station", "1 Coil", "50mm dia x 25 mtrs"],
      ["20", "E/R", "Steering Gear room", "1 Coil", "50mm dia x 15 mtrs"],
      ["21", "E/R", "Incinerator space", "1 Coil", "50mm dia x 15 mtrs"],
      ["22", "E/R", "2nd Deck Engine room", "2 Coils", "50mm dia x 15 mtrs"],
      ["23", "E/R", "3rd Deck Engine room", "2 Coils", "50mm dia x 15 mtrs"],
      ["24", "E/R", "Top Tank Engine room", "2 Coils", "50mm dia x 15 mtrs"]
    ]
  },

  rescueboat: {
    tabLabel: "Rescue Boat",
    title: "RESCUE BOAT EQUIPMENT INVENTORY",
    remarks: "Annual Inspection carried out last 18 APRIL 2026 at Taicang, China",
    hasCheck: true,
    headers: ["EQUIPMENT", "QUANTITY", "REMARKS"],
    rows: [
      ["1. Boat hook", "1", "-"],
      ["2. Bailer w/ lanyard", "1", "-"],
      ["3. Bucket", "2", "-"],
      ["4. Compass", "1", "-"],
      ["5. Sea anchor", "1", "-"],
      ["6. Painter", "1", "-"],
      ["7. Hatchet", "2", "-"],
      ["8. Waterproof Torch w/ Spare Bulb", "1", "Battery Renewed: 2025/01 | Next Renewal: 2028/10"],
      ["9. Whistle", "1", "-"],
      ["10. First-aid kit", "1", "Exp. Date: JAN 2029"],
      ["11. Jack knife", "1", "-"],
      ["12. Buoyant rescue quoit", "2", "-"],
      ["13. Fire extinguisher", "1", "-"],
      ["14. Search light", "1", "-"],
      ["15. Radar reflector", "1", "-"],
      ["16. Thermal protective aid", "2", "-"],
      ["17. Jacobs ladder", "1", "-"],
      ["18. Buoyant oar", "2", "-"],
      ["19. Crutch", "2", "-"],
      ["20. Towing line 50m", "1", "-"],
      ["21. Fall Preventer", "1", "-"],
      ["22. Fall Preventer Cutter", "1", "-"]
    ]
  },

  lifeboat: {
    tabLabel: "Lifeboat",
    title: "LIFEBOAT EQUIPMENT INVENTORY",
    remarks: "Annual Inspection carried out last 18 APRIL 2026 at Taicang, China",
    hasCheck: true,
    headers: ["EQUIPMENT", "QUANTITY", "REMARKS"],
    rows: [
      ["Boat hook", "2", "-"],
      ["Bailer", "1", "-"],
      ["Bucket", "2", "-"],
      ["Survival manual", "1", "-"],
      ["Compass", "1", "-"],
      ["Sea anchor", "1", "-"],
      ["Hatchet", "2", "-"],
      ["Drinking water (500 ml per pack)", "180", "Mfg: 14 SEP. 2022 | Expiration: 12 MAR. 2028"],
      ["Dipper", "1", "-"],
      ["Drinking cup", "1", "-"],
      ["Food ration (500g / calories 10,000)", "40", "Mfg: 2025/11 | Expiration: 2028/11"],
      ["Rocket parachute flare", "4", "Mfg: 2024/11 | Expiration: 2028/05"],
      ["Hand flare", "6", "Mfg: 2024/10 | Expiration: 2028/04"],
      ["Buoyant smoke signal", "2", "Mfg: 2021/09 | Expiration: 2028/05"],
      ["Waterproof Electric torch", "1", "Battery Renewed: 2025/01 | Next Renewal: 2028/10"],
      ["Daylight signalling mirror", "1", "-"],
      ["Life-saving table", "1", "-"],
      ["Whistle", "2", "-"],
      ["First-aid Outfit", "1", "Expiration: JAN 2029"],
      ["Anti-seasickness medicine", "200", "Expiration: JAN 2028"],
      ["Seasickness bag", "55", "-"],
      ["Jack knife", "1", "-"],
      ["Tin opener", "3", "-"],
      ["Buoyant rescue quoit", "2", "-"],
      ["Manual pump", "1", "-"],
      ["Fishing tackle", "1", "-"],
      ["Engine tool and spare part", "1", "-"],
      ["Fire extinguisher", "1", "-"],
      ["Emergency steering tiller", "1", "-"],
      ["Search light", "1", "-"],
      ["Radar reflector", "1", "-"],
      ["Thermal protective aid", "3", "-"],
      ["Jacobs ladder", "1", "-"],
      ["Lifeboat Repair Kit", "2", "-"],
      ["Sea water Desalinator", "1", "-"],
      ["SART", "1", "Battery Expiration: April 2031"],
      ["FPD Cutter", "1", "-"],
      ["Spare Seat Buckle", "3", "-"]
    ]
  },

  dpext: {
    tabLabel: "Dry Powder",
    title: "DRY POWDER FIRE EXTINGUISHERS",
    remarks: "Ship-Wide Portable Dry Powder Extinguishers (6 kgs & 2 kgs)",
    hasCheck: true,
    headers: ["QTY", "LOCATION", "CAPACITY"],
    rows: [
      ["1", "Bridge ( STBD SIDE )", "6 kgs"],
      ["2", "Deck 'D' Capt.Deck", "6 kgs"],
      ["2", "Deck 'C' P/S Accom.", "6 kgs"],
      ["2", "Deck 'B' P/S Accom.", "6 kgs"],
      ["2", "Deck 'A' P/S Accom.", "6 kgs"],
      ["2", "Boat Deck P/S Accom.", "6 kgs"],
      ["2", "Upper Deck P/S Accom.", "6 kgs"],
      ["1", "Midship Store", "6 kgs"],
      ["3", "Forcastle", "6 kgs"],
      ["1", "Paint Store ( Forecastle )", "6 kgs"],
      ["1", "Weather Deck Bet. No.5&6", "6 kgs"],
      ["1", "Weather Deck Bet. No.6&7", "6 kgs"],
      ["1", "U. Deck Beside Acetylene Rm.", "6 kgs"],
      ["1", "Steering Room", "6 kgs"],
      ["2", "E/R 3rd deck Generator No.1", "6 kgs"],
      ["8", "Deck 'B' Fire Station Locker", "6 kgs"],
      ["1", "Deck 'B' Fire Station Locker", "6 kgs"],
      ["9", "Deck 'B' Fire Station Locker", "6 kgs"],
      ["6", "Deck 'B' Fire Station Locker", "6 kgs"],
      ["2", "Midship Store", "6 kgs"],
      ["6", "Midship Store", "6 kgs"],
      ["4", "U. Deck Fire locker ( Spare )", "2 kgs"],
      ["2", "U. Deck Fire locker ( Spare )", "2 kgs"],
      ["1", "U. Deck Fire locker ( Spare )", "2 kgs"],
      ["3", "U. Deck Fire locker ( Spare )", "2 kgs"],
      ["1", "Free Fall Life Boat", "2 kgs"],
      ["1", "Rescue Boat", "2 kgs"]
    ]
  },

  foamco2: {
    tabLabel: "Foam & CO2",
    title: "FOAM & CO2 FIRE EXTINGUISHERS",
    remarks: "Part 1: Portable & Movable Foam Extinguishers • Part 2: Portable & Fixed CO2 Cylinders",
    hasCheck: true,
    headers: ["TYPE", "QNTY", "LOCATION", "CAPACITY"],
    rows: [
      ["FOAM", "10", "Spare Btl. @ Upper Deck Fire Station Locker", "9 Ltrs"],
      ["FOAM", "2", "Spare Btl. @ Upper Deck Fire Station Locker", "9 Ltrs"],
      ["FOAM", "1", "E/R 2nd Deck Front Elevator", "9 Ltrs"],
      ["FOAM", "1", "E/R 2nd Deck Front hydrophore", "9 Ltrs"],
      ["FOAM", "1", "E/R 2nd Deck Fwd. (S)", "9 Ltrs"],
      ["FOAM", "1", "E/R 3rd Deck Generator No.3", "9 Ltrs"],
      ["FOAM", "1", "E/R 3rd Deck Fwd. (S)", "9 Ltrs"],
      ["FOAM", "1", "E/R 3rd Deck Fwd. (P)", "9 Ltrs"],
      ["FOAM", "1", "Eng. Funnel (Upper Deck)", "9 Ltrs"],
      ["FOAM", "1", "Eng. Funnel (Boat Deck)", "9 Ltrs"],
      ["FOAM", "1", "Eng. Funnel (A Deck)", "9 Ltrs"],
      ["FOAM", "1", "E/R Lower Floor Fwd. (P)", "9 Ltrs"],
      ["FOAM", "1", "E/R Lower Floor Fwd. (S)", "9 Ltrs"],
      ["FOAM", "1", "E/R Lower Floor Aft.", "9 Ltrs"],
      ["FOAM", "1", "E/R 2nd Deck Aft (S)", "135 Ltrs"],
      ["FOAM", "1", "E/R 3rd Deck Front Elevator", "135 Ltrs"],
      ["FOAM", "2", "E/R 2nd Deck Aft (S)", "20 L"],
      ["FOAM", "4", "Midship Store (Helicopter use) 2 sets", "20 L"],
      ["FOAM", "4", "Midship Store (for Helicopter Spare)", "20 L"],
      ["FOAM", "4", "Upper Dk Fire Locker (Spare agent for 135L)", "20 L"],
      ["CO2", "1", "Bridge ( PORT SIDE )", "5.0 kgs"],
      ["CO2", "1", "Capt's Deck @ Batt. Room", "5.0 kgs"],
      ["CO2", "1", "'C' Deck @ Elev./Mach. Rm.", "5.0 kgs"],
      ["CO2", "1", "Boat Deck @ Galley", "5.0 kgs"],
      ["CO2", "1", "Boat Deck Em'cy. Generator Rm", "5.0 kgs"],
      ["CO2", "1", "Ship's Office Ballast Control Rm", "5.0 kgs"],
      ["CO2", "1", "Upper Deck Air Con Rm.", "5.0 kgs"],
      ["CO2", "1", "Upper Deck Fire station", "5.0 kgs"],
      ["CO2", "5", "Upper Deck Fire Locker (Spare)", "5.0 kgs"],
      ["CO2", "5", "Upper Deck Fire Locker (Spare)", "5.0 kgs"],
      ["CO2", "1", "2nd Deck Inside E.C.R.", "5.0 kgs"],
      ["CO2", "4", "Midship store", "5.0 kgs"],
      ["CO2", "5", "B-Deck Sub-Fire Stn", "5.0 kgs"],
      ["CO2", "7", "B-Deck Sub-Fire Stn", "5.0 kgs"],
      ["CO2", "2", "Upper Deck Fire Locker", "1.5 kgs"],
      ["CO2", "231", "Fixed CO2 Bottle Room (POOP DECK) Portside", "45.0 Kgs"],
      ["CO2", "3", "Paint Locker (Bsn Store)", "45.0 Kgs"],
      ["CO2", "1", "Galley", "9 Kgs"]
    ]
  }
};

let savedSheetEdits = JSON.parse(localStorage.getItem('jswSalemSheetEdits')) || {};
let savedAddedRows = JSON.parse(localStorage.getItem('jswSalemAddedRows')) || {};
let savedCheckStates = JSON.parse(localStorage.getItem('jswSalemCheckStates')) || {};
let savedCustomSheets = JSON.parse(localStorage.getItem('jswSalemCustomSheets')) || {};
let savedSheetMeta = JSON.parse(localStorage.getItem('jswSalemSheetMeta')) || {};
let savedTabOrder = JSON.parse(localStorage.getItem('jswSalemTabOrder')) || null;
let savedHiddenSheets = JSON.parse(localStorage.getItem('jswSalemHiddenSheets')) || {};
let savedVesselName = localStorage.getItem('jswSalemVesselName') || 'MV JSW SALEM';

let activeExcelSheet = 'midstore';
let editingRowMeta = null;

function getAllSheetsMap() {
  const combined = {};
  Object.entries(EXCEL_INVENTORY_SHEETS).forEach(([k, v]) => {
    if (savedHiddenSheets[k]) return;
    const meta = savedSheetMeta[k] || {};
    combined[k] = {
      ...v,
      tabLabel: meta.tabLabel !== undefined ? meta.tabLabel : v.tabLabel,
      title: meta.title !== undefined ? meta.title : v.title,
      remarks: meta.remarks !== undefined ? meta.remarks : v.remarks,
      headers: meta.headers !== undefined ? meta.headers : v.headers,
      hasCheck: meta.hasCheck !== undefined ? meta.hasCheck : v.hasCheck,
      isCustomSheet: false
    };
  });
  Object.entries(savedCustomSheets).forEach(([k, v]) => {
    if (savedHiddenSheets[k]) return;
    const meta = savedSheetMeta[k] || {};
    combined[k] = {
      ...v,
      tabLabel: meta.tabLabel !== undefined ? meta.tabLabel : v.tabLabel,
      title: meta.title !== undefined ? meta.title : v.title,
      remarks: meta.remarks !== undefined ? meta.remarks : v.remarks,
      headers: meta.headers !== undefined ? meta.headers : v.headers,
      hasCheck: meta.hasCheck !== undefined ? meta.hasCheck : v.hasCheck,
      isCustomSheet: true
    };
  });
  return combined;
}


function getOrderedSheetKeys() {
  const allMap = getAllSheetsMap();
  const allKeys = Object.keys(allMap);
  if (!savedTabOrder || !Array.isArray(savedTabOrder)) return allKeys;
  const validOrdered = [...new Set(savedTabOrder)].filter(k => allMap[k]);
  const missing = allKeys.filter(k => !validOrdered.includes(k));
  return [...validOrdered, ...missing];
}


function initInventoryModule() {
  const container = document.getElementById('inventorySection');
  if (!container) return;

  if (container.dataset.loaded !== 'true') {
    container.innerHTML = `
      <div class="card" style="border: 1px solid #334155; margin-bottom: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; gap: 6px;">
          <div>
            <div id="invVesselHeader" style="font-size: 0.95rem; font-weight: bold; color: #38bdf8;">🧯 ${savedVesselName} — Inventory</div>
            
          </div>
          <div style="display: flex; gap: 5px; flex-shrink: 0;">
            <button type="button" onclick="openTopConfigModal()" style="width: auto; margin: 0; padding: 5px 10px; font-size: 0.74rem; font-weight: bold; background: #0284c7; color: #fff;">EDIT</button>
            <button type="button" onclick="openAddInventorySheetModal()" style="width: auto; margin: 0; padding: 5px 10px; font-size: 0.74rem; font-weight: bold; background: #0284c7; color: #fff;">ADD INVENTORY</button>
          </div>
        </div>

        <input type="text" id="invSheetSearch" oninput="renderExcelTable()" placeholder="🔍 Filter rows in current sheet..." style="margin-bottom: 8px; padding: 7px; font-size: 0.82rem;">

        <div id="invTabsGrid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;"></div>
      </div>

      <!-- TOP CONFIG MODAL (EDIT VESSEL, TAB NAMES & TAB ORDER) -->
      <div class="card" id="invTopConfigBox" style="display: none; border: 1px solid #38bdf8;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <div style="font-size: 0.86rem; font-weight: bold; color: #38bdf8;">⚙️ Edit Vessel Name, Tab Labels & Tab Order</div>
          <button type="button" onclick="resetExcelEdits()" style="width: auto; margin: 0; padding: 4px 8px; font-size: 0.7rem; background: #7f1d1d; color: #fecaca;">↺ Reset All</button>
        </div>
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 3px;">Vessel Name</label>
        <input type="text" id="cfgVesselNameInput" style="margin-bottom: 8px; padding: 7px; font-size: 0.82rem;">
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 4px;">Tab Labels & Order (Use ↑ / ↓ to Move)</label>
        <div id="cfgTabsOrderList" style="display: flex; flex-direction: column; gap: 5px; margin-bottom: 10px; max-height: 240px; overflow-y: auto;"></div>
        <div style="display: flex; gap: 6px;">
          <button type="button" onclick="saveTopConfig()" style="flex: 1; margin: 0; padding: 7px; font-size: 0.8rem; background: #0d9488;">💾 Save Changes</button>
          <button type="button" onclick="document.getElementById('invTopConfigBox').style.display='none'" style="width: auto; margin: 0; padding: 7px 12px; font-size: 0.8rem; background: #334155;">Cancel</button>
        </div>
      </div>

      <!-- ADD NEW INVENTORY SHEET MODAL -->
      <div class="card" id="invNewSheetBox" style="display: none; border: 1px solid #0d9488;">
        <div style="font-size: 0.86rem; font-weight: bold; color: #2dd4bf; margin-bottom: 8px;">➕ Add New Inventory Sheet Tab</div>
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 2px;">Tab Button Name (Short)</label>
        <input type="text" id="newSheetTabLabel" placeholder="e.g., Pyrotechnics" style="margin-bottom: 6px; padding: 7px; font-size: 0.82rem;">
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 2px;">Full Sheet Title</label>
        <input type="text" id="newSheetFullTitle" placeholder="e.g., BRIDGE PYROTECHNICS & SIGNALS" style="margin-bottom: 6px; padding: 7px; font-size: 0.82rem;">
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 2px;">Remarks / Inspection Notes</label>
        <input type="text" id="newSheetRemarks" placeholder="e.g., Next Expiry: AUG 2028" style="margin-bottom: 6px; padding: 7px; font-size: 0.82rem;">
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 2px;">Column Headers (Comma-separated)</label>
        <input type="text" id="newSheetHeaders" value="ITEM, QUANTITY, LOCATION, EXPIRY" style="margin-bottom: 6px; padding: 7px; font-size: 0.82rem;">
        <label style="display: flex; align-items: center; gap: 6px; font-size: 0.78rem; color: #e2e8f0; margin-bottom: 10px; cursor: pointer;">
          <input type="checkbox" id="newSheetHasCheck" checked style="width: 16px; height: 16px; margin: 0;"> Include Checklist (CHK) Column
        </label>
        <div style="display: flex; gap: 6px;">
          <button type="button" onclick="saveNewInventorySheet()" style="flex: 1; margin: 0; padding: 7px; font-size: 0.8rem; background: #0d9488;">💾 Create Sheet</button>
          <button type="button" onclick="document.getElementById('invNewSheetBox').style.display='none'" style="width: auto; margin: 0; padding: 7px 12px; font-size: 0.8rem; background: #334155;">Cancel</button>
        </div>
      </div>

      <!-- EDIT ACTIVE SHEET DETAILS MODAL -->
      <div class="card" id="invSheetMetaBox" style="display: none; border: 1px solid #38bdf8;">
        <div style="font-size: 0.86rem; font-weight: bold; color: #38bdf8; margin-bottom: 8px;">✏️ Edit Current Sheet Header & Columns</div>
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 2px;">Sheet Title</label>
        <input type="text" id="editSheetTitleInput" style="margin-bottom: 6px; padding: 7px; font-size: 0.82rem;">
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 2px;">Remarks / Subtitle</label>
        <input type="text" id="editSheetRemarksInput" style="margin-bottom: 6px; padding: 7px; font-size: 0.82rem;">
        <label style="font-size: 0.74rem; color: #94a3b8; margin-bottom: 2px;">Column Headers (Comma-separated)</label>
        <input type="text" id="editSheetHeadersInput" style="margin-bottom: 6px; padding: 7px; font-size: 0.82rem;">
        <label style="display: flex; align-items: center; gap: 6px; font-size: 0.78rem; color: #e2e8f0; margin-bottom: 10px; cursor: pointer;">
          <input type="checkbox" id="editSheetHasCheckInput" style="width: 16px; height: 16px; margin: 0;"> Enable Checklist (CHK) Column
        </label>
        <div style="display: flex; gap: 6px;">
          <button type="button" onclick="saveActiveSheetMeta()" style="flex: 1; margin: 0; padding: 7px; font-size: 0.8rem; background: #0d9488;">💾 Save Sheet</button>
          <button type="button" id="btnDeleteSheetTab" onclick="deleteActiveCustomSheet()" style="display: none; width: auto; margin: 0; padding: 7px 10px; font-size: 0.8rem; background: #991b1b;">🗑️ Delete Sheet</button>
          <button type="button" onclick="document.getElementById('invSheetMetaBox').style.display='none'" style="width: auto; margin: 0; padding: 7px 10px; font-size: 0.8rem; background: #334155;">Cancel</button>
        </div>
      </div>

      <!-- ROW ADD / EDIT MODAL -->
      <div class="card" id="excelRowEditorBox" style="display: none; border: 1px solid #0d9488;">
        <div id="excelEditorTitle" style="font-size: 0.85rem; font-weight: bold; color: #2dd4bf; margin-bottom: 8px;">Add Row</div>
        <div id="excelEditorFields" style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px;"></div>
        <div style="display: flex; gap: 6px;">
          <button type="button" onclick="saveExcelRowForm()" style="flex: 1; margin: 0; padding: 7px; font-size: 0.8rem; background: #0d9488;">💾 Save Row</button>
          <button type="button" id="btnDeleteCustomRow" onclick="deleteCustomExcelRow()" style="display: none; width: auto; margin: 0; padding: 7px 10px; font-size: 0.8rem; background: #991b1b;">🗑️ Delete</button>
          <button type="button" onclick="closeExcelRowEditor()" style="width: auto; margin: 0; padding: 7px 12px; font-size: 0.8rem; background: #334155;">Cancel</button>
        </div>
      </div>

      <!-- ACTIVE SHEET TABLE CARD -->
      <div class="card" style="padding: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 6px; margin-bottom: 4px;">
          <div>
            <div id="excelSheetTitle" style="font-size: 0.86rem; font-weight: bold; color: #fbbf24; margin-bottom: 2px;"></div>
            <div id="excelSheetRemarks" style="font-size: 0.72rem; color: #94a3b8;"></div>
          </div>
          <div style="display: flex; gap: 4px; flex-shrink: 0;">
            <button type="button" id="btnResetSheetChecks" onclick="resetCurrentSheetChecks()" style="display: none; width: auto; margin: 0; padding: 4px 8px; font-size: 0.7rem; background: #334155; color: #cbd5e1;">Clear ✓</button>
            <button type="button" onclick="openAddExcelRow()" style="width: auto; margin: 0; padding: 4px 8px; font-size: 0.7rem; background: #0284c7; color: #fff;">➕ Add Row</button>
            <button type="button" onclick="openEditSheetMetaModal()" style="width: auto; margin: 0; padding: 4px 8px; font-size: 0.7rem; font-weight: bold; background: #0284c7; color: #fff;">EDIT</button>
          </div>
        </div>

        <div id="excelRowCount" style="font-size: 0.7rem; color: #38bdf8; margin-bottom: 6px;"></div>

        <div style="overflow-x: auto; border: 1px solid #334155; border-radius: 6px;">
          <table style="width: 100%; border-collapse: collapse; font-family: monospace; font-size: 0.76rem; text-align: left;">
            <thead id="excelTableHead" style="background: #1e293b; color: #38bdf8;"></thead>
            <tbody id="excelTableBody"></tbody>
          </table>
        </div>
      </div>
    `;
    container.dataset.loaded = 'true';
  }

  renderInventoryTabs();
  renderExcelTable();
}

function renderInventoryTabs() {
  const allSheets = getAllSheetsMap();
  const orderedKeys = getOrderedSheetKeys();
  if (!allSheets[activeExcelSheet]) activeExcelSheet = orderedKeys[0];

  const headerEl = document.getElementById('invVesselHeader');
  if (headerEl) headerEl.textContent = `🧯 ${savedVesselName} — Inventory`;

  const grid = document.getElementById('invTabsGrid');
  if (!grid) return;

  grid.innerHTML = orderedKeys.map(key => {
    const sheet = allSheets[key];
    const isActive = (key === activeExcelSheet);
    return `<button id="invTab_${key}" onclick="switchExcelSheet('${key}')" style="margin: 0; padding: 7px 4px; font-size: 0.72rem; font-weight: ${isActive ? 'bold' : 'normal'}; background: ${isActive ? '#3b82f6' : '#1e293b'}; border: 1px solid ${isActive ? '#60a5fa' : '#334155'}; color: ${isActive ? '#fff' : '#cbd5e1'}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${sheet.tabLabel}</button>`;
  }).join('');
}

function switchExcelSheet(sheetKey) {
  activeExcelSheet = sheetKey;
  closeAllInventoryModals();
  const searchBox = document.getElementById('invSheetSearch');
  if (searchBox) searchBox.value = '';
  renderInventoryTabs();
  renderExcelTable();
}

function closeAllInventoryModals() {
  ['invTopConfigBox', 'invNewSheetBox', 'invSheetMetaBox', 'excelRowEditorBox'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  editingRowMeta = null;
}

// =========================================================================
// TOP BAR: EDIT (VESSEL NAME, TAB LABELS & POSITIONS) & ADD INVENTORY
// =========================================================================
let tempOrderKeys = [];

function openTopConfigModal() {
  closeAllInventoryModals();
  document.getElementById('cfgVesselNameInput').value = savedVesselName;
  tempOrderKeys = [...getOrderedSheetKeys()];
  renderCfgTabsOrderList();
  document.getElementById('invTopConfigBox').style.display = 'block';
}

function renderCfgTabsOrderList() {
  const allSheets = getAllSheetsMap();
  const listEl = document.getElementById('cfgTabsOrderList');
  listEl.innerHTML = tempOrderKeys.map((key, idx) => {
    const currentInput = document.getElementById(`cfgTabLabel_${key}`);
    const labelVal = currentInput ? currentInput.value : allSheets[key].tabLabel;
    return `<div style="display: flex; align-items: center; gap: 5px; background: #0f172a; padding: 5px 6px; border: 1px solid #334155; border-radius: 6px;">
      <span style="font-size: 0.72rem; color: #64748b; width: 20px; font-family: monospace;">${idx + 1}.</span>
      <input type="text" id="cfgTabLabel_${key}" value="${String(labelVal).replace(/"/g, '&quot;')}" style="flex: 1; margin: 0; padding: 5px 7px; font-size: 0.78rem;">
      <button type="button" onclick="moveCfgTab(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} style="width: auto; margin: 0; padding: 4px 8px; font-size: 0.75rem; background: #1e293b;">↑</button>
      <button type="button" onclick="moveCfgTab(${idx}, 1)" ${idx === tempOrderKeys.length - 1 ? 'disabled' : ''} style="width: auto; margin: 0; padding: 4px 8px; font-size: 0.75rem; background: #1e293b;">↓</button>
      <button type="button" onclick="deleteCfgTab('${key}')" title="Delete Tab" style="width: auto; margin: 0; padding: 4px 7px; font-size: 0.75rem; background: #991b1b; color: #fecaca;">🗑️</button>
    </div>`;
  }).join('');
}

function deleteCfgTab(key) {
  const allSheets = getAllSheetsMap();
  const sheet = allSheets[key];
  if (!sheet) return;
  if (tempOrderKeys.length <= 1) return alert("At least one inventory tab must remain.");
  if (!confirm(`Delete the [${sheet.tabLabel}] tab?`)) return;

  if (sheet.isCustomSheet) {
    delete savedCustomSheets[key];
    localStorage.setItem('jswSalemCustomSheets', JSON.stringify(savedCustomSheets));
  } else {
    savedHiddenSheets[key] = true;
    localStorage.setItem('jswSalemHiddenSheets', JSON.stringify(savedHiddenSheets));
  }

  delete savedSheetMeta[key];
  delete savedAddedRows[key];
  localStorage.setItem('jswSalemSheetMeta', JSON.stringify(savedSheetMeta));
  localStorage.setItem('jswSalemAddedRows', JSON.stringify(savedAddedRows));

  tempOrderKeys = tempOrderKeys.filter(k => k !== key);
  savedTabOrder = [...tempOrderKeys];
  localStorage.setItem('jswSalemTabOrder', JSON.stringify(savedTabOrder));

  if (activeExcelSheet === key) {
    activeExcelSheet = tempOrderKeys[0];
  }

  renderCfgTabsOrderList();
  renderInventoryTabs();
  renderExcelTable();
}



function moveCfgTab(index, delta) {
  const target = index + delta;
  if (target < 0 || target >= tempOrderKeys.length) return;
  const allSheets = getAllSheetsMap();
  tempOrderKeys.forEach(k => {
    const inp = document.getElementById(`cfgTabLabel_${k}`);
    if (inp) {
      if (!savedSheetMeta[k]) savedSheetMeta[k] = {};
      savedSheetMeta[k].tabLabel = inp.value.trim() || allSheets[k].tabLabel;
    }
  });
  const [moved] = tempOrderKeys.splice(index, 1);
  tempOrderKeys.splice(target, 0, moved);
  renderCfgTabsOrderList();
}

function saveTopConfig() {
  const newVessel = document.getElementById('cfgVesselNameInput').value.trim();
  if (newVessel) {
    savedVesselName = newVessel;
    localStorage.setItem('jswSalemVesselName', savedVesselName);
  }

  const allSheets = getAllSheetsMap();
  tempOrderKeys.forEach(k => {
    const inp = document.getElementById(`cfgTabLabel_${k}`);
    if (inp) {
      if (!savedSheetMeta[k]) savedSheetMeta[k] = {};
      savedSheetMeta[k].tabLabel = inp.value.trim() || allSheets[k].tabLabel;
    }
  });

  savedTabOrder = [...tempOrderKeys];
  localStorage.setItem('jswSalemSheetMeta', JSON.stringify(savedSheetMeta));
  localStorage.setItem('jswSalemTabOrder', JSON.stringify(savedTabOrder));

  closeAllInventoryModals();
  renderInventoryTabs();
}

function openAddInventorySheetModal() {
  closeAllInventoryModals();
  document.getElementById('newSheetTabLabel').value = '';
  document.getElementById('newSheetFullTitle').value = '';
  document.getElementById('newSheetRemarks').value = '';
  document.getElementById('newSheetHeaders').value = 'ITEM, QUANTITY, LOCATION, EXPIRY';
  document.getElementById('newSheetHasCheck').checked = true;
  document.getElementById('invNewSheetBox').style.display = 'block';
}

function saveNewInventorySheet() {
  const tabLabel = document.getElementById('newSheetTabLabel').value.trim();
  const title = document.getElementById('newSheetFullTitle').value.trim() || tabLabel.toUpperCase();
  const remarks = document.getElementById('newSheetRemarks').value.trim() || `Vessel: ${savedVesselName}`;
  const headersRaw = document.getElementById('newSheetHeaders').value.trim();
  const hasCheck = document.getElementById('newSheetHasCheck').checked;

  if (!tabLabel) return alert("Please enter a Tab Button Name.");
  const headers = headersRaw.split(',').map(h => h.trim()).filter(Boolean);
  if (!headers.length) return alert("Please enter at least one column header.");

  const newKey = 'custom_' + Date.now();
  savedCustomSheets[newKey] = {
    tabLabel,
    title,
    remarks,
    hasCheck,
    headers,
    rows: []
  };
  localStorage.setItem('jswSalemCustomSheets', JSON.stringify(savedCustomSheets));

  // Deduplicate keys so newKey is only added once
  savedTabOrder = [...new Set([...getOrderedSheetKeys(), newKey])];
  localStorage.setItem('jswSalemTabOrder', JSON.stringify(savedTabOrder));

  activeExcelSheet = newKey;
  closeAllInventoryModals();
  renderInventoryTabs();
  renderExcelTable();
}

// =========================================================================
// SHEET HEADER EDIT (TITLE, REMARKS, HEADERS, CHECKLIST TOGGLE)
// =========================================================================
function openEditSheetMetaModal() {
  closeAllInventoryModals();
  const sheet = getAllSheetsMap()[activeExcelSheet];
  if (!sheet) return;

  document.getElementById('editSheetTitleInput').value = sheet.title;
  document.getElementById('editSheetRemarksInput').value = sheet.remarks;
  document.getElementById('editSheetHeadersInput').value = sheet.headers.join(', ');
  document.getElementById('editSheetHasCheckInput').checked = !!sheet.hasCheck;
  document.getElementById('btnDeleteSheetTab').style.display = sheet.isCustomSheet ? 'inline-block' : 'none';
  document.getElementById('invSheetMetaBox').style.display = 'block';
}

function saveActiveSheetMeta() {
  const sheet = getAllSheetsMap()[activeExcelSheet];
  if (!sheet) return;

  const newTitle = document.getElementById('editSheetTitleInput').value.trim() || sheet.title;
  const newRemarks = document.getElementById('editSheetRemarksInput').value.trim();
  const newHeaders = document.getElementById('editSheetHeadersInput').value
    .split(',').map(h => h.trim()).filter(Boolean);
  const newHasCheck = document.getElementById('editSheetHasCheckInput').checked;

  if (!newHeaders.length) return alert("Sheet must have at least one column header.");

  if (!savedSheetMeta[activeExcelSheet]) savedSheetMeta[activeExcelSheet] = {};
  savedSheetMeta[activeExcelSheet].title = newTitle;
  savedSheetMeta[activeExcelSheet].remarks = newRemarks;
  savedSheetMeta[activeExcelSheet].headers = newHeaders;
  savedSheetMeta[activeExcelSheet].hasCheck = newHasCheck;

  localStorage.setItem('jswSalemSheetMeta', JSON.stringify(savedSheetMeta));
  closeAllInventoryModals();
  renderExcelTable();
}

function deleteActiveCustomSheet() {
  const sheet = getAllSheetsMap()[activeExcelSheet];
  if (!sheet || !sheet.isCustomSheet) return;
  if (!confirm(`Delete the entire [${sheet.tabLabel}] inventory sheet?`)) return;

  delete savedCustomSheets[activeExcelSheet];
  delete savedSheetMeta[activeExcelSheet];
  delete savedAddedRows[activeExcelSheet];
  localStorage.setItem('jswSalemCustomSheets', JSON.stringify(savedCustomSheets));
  localStorage.setItem('jswSalemSheetMeta', JSON.stringify(savedSheetMeta));
  localStorage.setItem('jswSalemAddedRows', JSON.stringify(savedAddedRows));

  activeExcelSheet = getOrderedSheetKeys()[0] || 'midstore';
  closeAllInventoryModals();
  renderInventoryTabs();
  renderExcelTable();
}

// =========================================================================
// TABLE RENDERING, CHECKLISTS & ROW EDITOR
// =========================================================================
function getCombinedSheetRows(sheetKey) {
  const sheet = getAllSheetsMap()[sheetKey];
  const colCount = sheet.headers.length;

  const baseRows = (sheet.rows || []).map((origRow, idx) => {
    const values = Array.from({ length: colCount }, (_, cIdx) => {
      const editKey = `${sheetKey}_base_${idx}_${cIdx}`;
      if (savedSheetEdits[editKey] !== undefined) return savedSheetEdits[editKey];
      return origRow[cIdx] !== undefined ? origRow[cIdx] : '-';
    });
    return { isCustom: false, rowIndex: idx, values };
  });

  const extra = (savedAddedRows[sheetKey] || []).map((customRow, idx) => ({
    isCustom: true,
    rowIndex: idx,
    values: Array.from({ length: colCount }, (_, cIdx) => customRow[cIdx] !== undefined ? customRow[cIdx] : '-')
  }));

  return [...baseRows, ...extra];
}

function renderExcelTable() {
  const sheet = getAllSheetsMap()[activeExcelSheet];
  if (!sheet) return;

  const query = (document.getElementById('invSheetSearch')?.value || '').toLowerCase().trim();
  document.getElementById('excelSheetTitle').textContent = sheet.title;
  document.getElementById('excelSheetRemarks').textContent = sheet.remarks;

  const clearCheckBtn = document.getElementById('btnResetSheetChecks');
  if (clearCheckBtn) clearCheckBtn.style.display = sheet.hasCheck ? 'inline-block' : 'none';

  const thead = document.getElementById('excelTableHead');
  const checkTh = sheet.hasCheck
    ? `<th style="padding: 7px 6px; border-bottom: 1px solid #334155; border-right: 1px solid #334155; text-align: center; width: 46px;">CHK</th>`
    : '';
  const dataThs = sheet.headers.map(h =>
    `<th style="padding: 7px 8px; border-bottom: 1px solid #334155; border-right: 1px solid #334155; white-space: nowrap;">${h}</th>`
  ).join('');
  const editTh = `<th style="padding: 7px 6px; border-bottom: 1px solid #334155; text-align: center; width: 48px;">EDIT</th>`;
  thead.innerHTML = `<tr>${checkTh}${dataThs}${editTh}</tr>`;

  const tbody = document.getElementById('excelTableBody');
  const allRows = getCombinedSheetRows(activeExcelSheet);
  let shownCount = 0;
  let checkedCount = 0;

  const rowsHtml = allRows.map((rowObj, visualIdx) => {
    const currentRow = rowObj.values;
    const rowUid = `${activeExcelSheet}_${rowObj.isCustom ? 'cust' : 'base'}_${rowObj.rowIndex}`;
    const isChecked = !!savedCheckStates[rowUid];
    if (isChecked) checkedCount++;

    if (query && !currentRow.some(val => String(val).toLowerCase().includes(query))) {
      return '';
    }
    shownCount++;

    const isTotalRow = String(currentRow[0]).toUpperCase().startsWith('TOTAL');
    const rowBg = isChecked
      ? '#063729'
      : (isTotalRow ? '#1e293b' : (visualIdx % 2 === 0 ? '#0f172a' : '#131c31'));

    const checkTd = sheet.hasCheck
      ? `<td onclick="toggleExcelRowCheck('${rowUid}')" style="padding: 6px; border-bottom: 1px solid #1e293b; border-right: 1px solid #1e293b; text-align: center; cursor: pointer; vertical-align: middle;"><input type="checkbox" ${isChecked ? 'checked' : ''} onclick="event.stopPropagation(); toggleExcelRowCheck('${rowUid}')" style="width: 16px; height: 16px; margin: 0; accent-color: #22c55e; cursor: pointer;"></td>`
      : '';

    const dataTds = currentRow.map((val, cIdx) => {
      const isBoldCol = isTotalRow || cIdx === 1;
      const textColor = isChecked
        ? '#86efac'
        : (isTotalRow ? '#4ade80' : (cIdx === 1 ? '#fbbf24' : '#e2e8f0'));
      return `<td style="padding: 6px 8px; border-bottom: 1px solid #1e293b; border-right: 1px solid #1e293b; color: ${textColor}; font-weight: ${isBoldCol ? 'bold' : 'normal'}; vertical-align: top;">${val}</td>`;
    }).join('');

    const editTd = `<td style="padding: 5px 6px; border-bottom: 1px solid #1e293b; text-align: center; vertical-align: middle;"><button type="button" onclick="openEditExcelRow(${rowObj.isCustom}, ${rowObj.rowIndex})" style="width: auto; margin: 0; padding: 3px 6px; font-size: 0.7rem; background: #1e293b; border: 1px solid #38bdf8; color: #38bdf8;">✏️</button></td>`;

    return `<tr style="background: ${rowBg};">${checkTd}${dataTds}${editTd}</tr>`;
  }).join('');

  const totalCols = sheet.headers.length + (sheet.hasCheck ? 2 : 1);
  tbody.innerHTML = rowsHtml || `<tr><td colspan="${totalCols}" style="padding: 12px; text-align: center; color: #94a3b8;">No matching rows in this sheet.</td></tr>`;

  const checkSummary = sheet.hasCheck ? ` • Checked: ${checkedCount}/${allRows.length}` : '';
  document.getElementById('excelRowCount').textContent = `Showing ${shownCount} of ${allRows.length} rows${checkSummary}`;
}

function toggleExcelRowCheck(rowUid) {
  savedCheckStates[rowUid] = !savedCheckStates[rowUid];
  if (!savedCheckStates[rowUid]) delete savedCheckStates[rowUid];
  localStorage.setItem('jswSalemCheckStates', JSON.stringify(savedCheckStates));
  renderExcelTable();
}

function resetCurrentSheetChecks() {
  const sheet = getAllSheetsMap()[activeExcelSheet];
  if (!confirm(`Clear all checkmarks in [${sheet.tabLabel}]?`)) return;
  Object.keys(savedCheckStates).forEach(k => {
    if (k.startsWith(`${activeExcelSheet}_`)) delete savedCheckStates[k];
  });
  localStorage.setItem('jswSalemCheckStates', JSON.stringify(savedCheckStates));
  renderExcelTable();
}

function openAddExcelRow() {
  closeAllInventoryModals();
  const sheet = getAllSheetsMap()[activeExcelSheet];
  editingRowMeta = { mode: 'add', sheetKey: activeExcelSheet };

  document.getElementById('excelEditorTitle').textContent = `➕ Add New Row to [${sheet.tabLabel}]`;
  document.getElementById('btnDeleteCustomRow').style.display = 'none';

  const fieldsEl = document.getElementById('excelEditorFields');
  fieldsEl.innerHTML = sheet.headers.map((headerName, idx) => `
    <div>
      <label style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 3px;">${headerName}</label>
      <input type="text" id="excelFieldInput_${idx}" placeholder="Enter ${headerName}" style="margin: 0; padding: 7px; font-size: 0.82rem;">
    </div>
  `).join('');

  const box = document.getElementById('excelRowEditorBox');
  box.style.display = 'block';
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function openEditExcelRow(isCustom, rowIndex) {
  closeAllInventoryModals();
  const sheet = getAllSheetsMap()[activeExcelSheet];
  editingRowMeta = { mode: 'edit', sheetKey: activeExcelSheet, isCustom, rowIndex };

  let currentValues = [];
  if (isCustom) {
    currentValues = [...(savedAddedRows[activeExcelSheet][rowIndex] || [])];
  } else {
    currentValues = sheet.headers.map((_, cIdx) => {
      const editKey = `${activeExcelSheet}_base_${rowIndex}_${cIdx}`;
      return savedSheetEdits[editKey] !== undefined ? savedSheetEdits[editKey] : (sheet.rows[rowIndex][cIdx] || '');
    });
  }

  document.getElementById('excelEditorTitle').textContent = `✏️ Edit Row in [${sheet.tabLabel}]`;
  document.getElementById('btnDeleteCustomRow').style.display = isCustom ? 'inline-block' : 'none';

  const fieldsEl = document.getElementById('excelEditorFields');
  fieldsEl.innerHTML = sheet.headers.map((headerName, idx) => `
    <div>
      <label style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 3px;">${headerName}</label>
      <input type="text" id="excelFieldInput_${idx}" value="${String(currentValues[idx] || '').replace(/"/g, '&quot;')}" style="margin: 0; padding: 7px; font-size: 0.82rem;">
    </div>
  `).join('');

  const box = document.getElementById('excelRowEditorBox');
  box.style.display = 'block';
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function saveExcelRowForm() {
  if (!editingRowMeta) return;
  const { mode, sheetKey, isCustom, rowIndex } = editingRowMeta;
  const sheet = getAllSheetsMap()[sheetKey];

  const newValues = sheet.headers.map((_, idx) => {
    const val = document.getElementById(`excelFieldInput_${idx}`)?.value || '';
    return val.trim() || '-';
  });

  if (mode === 'add') {
    if (!savedAddedRows[sheetKey]) savedAddedRows[sheetKey] = [];
    savedAddedRows[sheetKey].push(newValues);
    localStorage.setItem('jswSalemAddedRows', JSON.stringify(savedAddedRows));
  } else if (mode === 'edit') {
    if (isCustom) {
      savedAddedRows[sheetKey][rowIndex] = newValues;
      localStorage.setItem('jswSalemAddedRows', JSON.stringify(savedAddedRows));
    } else {
      newValues.forEach((val, cIdx) => {
        const editKey = `${sheetKey}_base_${rowIndex}_${cIdx}`;
        savedSheetEdits[editKey] = val;
      });
      localStorage.setItem('jswSalemSheetEdits', JSON.stringify(savedSheetEdits));
    }
  }

  closeExcelRowEditor();
  renderExcelTable();
}

function deleteCustomExcelRow() {
  if (!editingRowMeta || !editingRowMeta.isCustom) return;
  if (!confirm("Delete this added row?")) return;
  const { sheetKey, rowIndex } = editingRowMeta;
  savedAddedRows[sheetKey].splice(rowIndex, 1);
  localStorage.setItem('jswSalemAddedRows', JSON.stringify(savedAddedRows));
  closeExcelRowEditor();
  renderExcelTable();
}

function closeExcelRowEditor() {
  editingRowMeta = null;
  const box = document.getElementById('excelRowEditorBox');
  if (box) box.style.display = 'none';
}

function resetExcelEdits() {
  if (!confirm("Reset vessel name, tab names/order, edited cells, custom sheets, and checkmarks back to original?")) return;
  savedSheetEdits = {};
  savedAddedRows = {};
  savedCheckStates = {};
  savedCustomSheets = {};
  savedSheetMeta = {};
  savedTabOrder = null;
  savedVesselName = 'MV JSW SALEM';
  savedHiddenSheets = {};
  localStorage.removeItem('jswSalemHiddenSheets');

  localStorage.removeItem('jswSalemSheetEdits');
  localStorage.removeItem('jswSalemAddedRows');
  localStorage.removeItem('jswSalemCheckStates');
  localStorage.removeItem('jswSalemCustomSheets');
  localStorage.removeItem('jswSalemSheetMeta');
  localStorage.removeItem('jswSalemTabOrder');
  localStorage.removeItem('jswSalemVesselName');

  closeAllInventoryModals();
  renderInventoryTabs();
  renderExcelTable();
}
