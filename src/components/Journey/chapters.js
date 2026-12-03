import { LANDMARKS, groundAt } from "./world";

// One camera stop per chapter, in scroll order. `side` is where the text
// sits; the camera shifts its framing so the landmark lands on the other
// side. Offsets are relative to the landmark, so moving a landmark in
// world.js moves its shot too.
const stop = (landmark, camOffset, lookOffset = [0, 4, 0]) => {
  const [x, z] = LANDMARKS[landmark];
  const y = groundAt(LANDMARKS[landmark]);
  return {
    camera: [x + camOffset[0], y + camOffset[1], z + camOffset[2]],
    target: [x + lookOffset[0], y + lookOffset[1], z + lookOffset[2]],
  };
};

export const CHAPTERS = [
  { id: "top", label: "Prologue", side: "center", camera: [70, 135, 210], target: [20, 10, -230] },
  { id: "about", label: "Where it begins", side: "left", ...stop("village", [26, 16, 46], [-6, 2, -24]) },
  { id: "education", label: "Roots", side: "right", ...stop("dzong", [52, 22, 50], [0, 9, 0]) },
  { id: "skills", label: "The craft", side: "left", ...stop("archery", [8, 5, 30], [-22, 6, -60]) },
  { id: "certificate", label: "Milestones", side: "right", ...stop("flags", [28, 8, 32], [0, 6, 0]) },
  { id: "experience", label: "Building", side: "left", ...stop("build", [-24, 52, 82], [6, 0, -8]) },
  { id: "work", label: "Selected work", side: "bottom", ...stop("market", [14, 34, 46], [-22, 22, -90]) },
  { id: "contact", label: "Sunrise", side: "left", ...stop("chorten", [-26, 10, 44], [6, 12, -30]) },
];
