// Clickable labels on the 3D model. Positions are in metres in glTF axes:
//   glTF x = Blender x (east), glTF y = Blender z (up), glTF z = -(Blender y) (south).
// Origin = centre of the drum at ground floor level (tools/prepare_revit_glb.mjs moves the Revit export there).
// Easiest way to get a position: open /model?pick=1, click the model, copy the numbers shown.
export type Hotspot = {
  id: string;
  label: string;
  note: string;
  position: string; // "x y z"
  normal: string;   // "x y z" surface direction
  section?: string; // report section slug to link to
  level?: string;   // e.g. "Basement", shown on the card
  kind?: 'proposed';
  onRoof?: boolean;  // sits on a roof, so it is hidden when the roofs are switched off
};

export const hotspots: Hotspot[] = [
  {
    id: 'glazing',
    label: 'Drum glazing',
    note: 'Example: check glazing seals, gaskets and mullion paint round the drum; a common source of leaks into the stair.',
    position: '-4.64 1.7 -1.69',
    normal: '-0.91 0 -0.42',
    section: '02-inspection-and-pathology',
  },
  {
    id: 'plinth',
    label: 'Brick plinth',
    note: 'Example: record salts, spalling and mortar loss at the base of the drum wall.',
    position: '-4.69 0.35 1.71',
    normal: '-0.95 0 0.33',
    section: '02-inspection-and-pathology',
  },
  {
    id: 'wing',
    label: 'Office wing windows',
    note: 'Example: check frames, sills and the joint between frame and brickwork on the office wing.',
    position: '-4.82 1.6 14.8',
    normal: '-1 0 0',
    section: '02-inspection-and-pathology',
  },
  {
    id: 'liftbox',
    label: 'Raised lift block',
    note: 'Example: flashings where the raised block meets the lower roofs; ventilation of the lift motor room.',
    position: '-2.6 4.48 8.96',
    onRoof: true,
    normal: '-0.51 0.85 -0.13',
    section: '02-inspection-and-pathology',
  },
];

// Proposed scheme (public/models/the-drum-proposed.glb, Revit "3D_Final" export of 8 Dec 2026).
// Same origin and axes as the existing model, so the two line up.
export const proposedHotspots: Hotspot[] = [
  {
    id: 'cafe',
    label: 'Café with awning',
    note: 'The end of the office wing becomes a small café, with a walk-up serving hatch under a new awning facing the street. The café seating sits under a temporary structure, which avoids carbon-heavy construction.',
    position: '-5.4 2.45 17.1',
    normal: '-0.3 0.95 0',
    level: 'Ground floor',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
  {
    id: 'cycles',
    label: 'Cycle storage',
    note: 'Secure cycle parking at street level, with wheel channels on the stair so bikes can be pushed up and down. It promotes green travel, in line with Kingston Council\'s sustainable travel policy.',
    position: '5.8 1.25 23.2',
    normal: '0 1 0',
    level: 'Ground floor',
    section: '05-sustainability-and-carbon',
    kind: 'proposed',
  },
  {
    id: 'retail',
    label: 'Basement retail unit',
    note: 'A new retail space opening off the subway, bringing activity and passive surveillance back to the underpass.',
    position: '-5.6 -4.0 -3.1',
    normal: '0 1 0',
    level: 'Basement',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
  {
    id: 'wc',
    label: 'Accessible toilet',
    note: 'A new accessible WC at basement level, next to the lifts.',
    position: '-0.45 -4.0 6.6',
    normal: '0 1 0',
    level: 'Basement',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
  {
    id: 'straw',
    label: 'Straw insulation panels',
    note: 'Compressed straw boards line the walls and ceiling. They cut heat loss, block traffic noise from the subway and soak up echo in the busking area, so live music sounds clearer. Because the straw stores carbon as it grows, a UK straw wall comes out at about −75 kgCO₂e per m², or −7.5 tCO₂e for an indicative 100 m² of wall.',
    position: '0.8 -5.98 -0.6',
    normal: '0 1 0',
    level: 'Basement',
    section: '05-sustainability-and-carbon',
    kind: 'proposed',
  },
  {
    id: 'staff',
    label: 'Staff storage and changing',
    note: 'Back-of-house storage and a changing area for café and retail staff.',
    position: '-2.5 -4.0 5.9',
    normal: '0 1 0',
    level: 'Basement',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
  {
    id: 'solar',
    label: 'Solar panels (Flextron CIGS)',
    note: '15 lightweight, peel-and-stick thin-film modules (360 W each) cover the 40.25 m² roof of the south building, with no racking or roof penetrations. The 5.4 kWp system should generate about 4,860 kWh a year, saving about £1,215 and 1.0 tCO₂e a year. Estimated cost about £5,400, so simple payback is about 4.4 years.',
    position: '3.5 4.5 28.2',
    normal: '0 0.85 0.53',
    level: 'Roof',
    section: '05-sustainability-and-carbon',
    kind: 'proposed',
    onRoof: true,
  },
  {
    id: 'canopy',
    label: 'Café canopy and seating',
    note: 'Two tensile fabric sails on steel masts wrap the café end of the wing in an L, sheltering picnic benches, bistro tables and timber planters along the wing and in the courtyard by the south building. It is a temporary, lightweight structure, so it avoids carbon-heavy construction and can be taken down or moved. Switch the roofs off to see the seating underneath.',
    position: '1.1 2.85 21.4',
    normal: '0 1 0',
    level: 'Ground floor',
    section: '05-sustainability-and-carbon',
    kind: 'proposed',
  },
  {
    id: 'ramp',
    label: 'Accessible ramp to the café',
    note: 'A new gently sloping ramp, with handrails on both sides, gives step-free access to the café door on the east side of the wing.',
    position: '-0.55 0.07 17.2',
    normal: '0 1 0',
    level: 'Ground floor',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
  {
    id: 'beds',
    label: 'Bio-gardens in the raised beds',
    note: 'The low brick raised beds by the café end of the wing are replanted as bio-gardens that encourage bees, insects and birds, supporting local biodiversity.',
    position: '-3.7 0.75 20.1',
    normal: '0 1 0',
    level: 'Ground floor',
    section: '05-sustainability-and-carbon',
    kind: 'proposed',
  },
  {
    id: 'toilets',
    label: 'Accessible toilets',
    note: 'Two accessible toilets in the south building, at street level.',
    position: '-0.96 1.2 25.7',
    normal: '0 1 0',
    level: 'Ground floor',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
];
