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

// Proposed scheme (public/models/the-drum-proposed.glb, Revit "future" view, updated 8 Dec 2026).
// Same origin and axes as the existing model, so the two line up.
export const proposedHotspots: Hotspot[] = [
  {
    id: 'cafe',
    label: 'Café with awning',
    note: 'The end of the office wing becomes a small café, with a walk-up serving hatch under a new awning facing the street.',
    position: '-5.4 2.45 17.1',
    normal: '-0.3 0.95 0',
    level: 'Ground floor',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
  {
    id: 'cycles',
    label: 'Cycle storage',
    note: 'New cycle parking at street level, with wheel channels on the stair so bikes can be pushed up and down.',
    position: '5.8 1.25 23.2',
    normal: '0 1 0',
    level: 'Ground floor',
    section: '04-rehabilitation-and-adaptation',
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
    id: 'staff',
    label: 'Staff storage and changing',
    note: 'Back-of-house storage and a changing area for café and retail staff.',
    position: '-2.5 -4.0 5.9',
    normal: '0 1 0',
    level: 'Basement',
    section: '04-rehabilitation-and-adaptation',
    kind: 'proposed',
  },
];
