(function () {
  const colors = {
    light: "#C1B496",
    audio: "#9885BF",
    knob: "#98AF6F",
    hub: "#989898",
    motion: "#7CA1BB",
    accent: "#0A8F7A",
    visual: "#C68E9E",
  };

  const ambientScene = {
    kind: "ambient",
    caption: "hub and stacked modules share one live topology",
    modules: [
      { id: "light", label: "Light", uid: "LDR-41", color: colors.light, from: [-270, -145], to: [-100, -58], delay: 120 },
      { id: "audio", label: "Audio", uid: "AUD-77", color: colors.audio, from: [270, -138], to: [100, -58], delay: 260 },
      { id: "knob", label: "Knob", uid: "KNB-12", color: colors.knob, from: [240, 146], to: [0, 116], delay: 420 },
      { id: "imu", label: "IMU", uid: "IMU-09", color: colors.motion, from: [-250, 152], to: [-100, 58], delay: 560 },
      { id: "rgb", parent: "imu", label: "RGB", uid: "LED-08", color: colors.visual, from: [-285, 190], to: [-100, 174], idleOrigin: [-100, 58], delay: 760, idleStep: 5 },
    ],
    edges: [
      { fromRef: "hub", toRef: "light", color: colors.light, delay: 760 },
      { fromRef: "hub", toRef: "audio", color: colors.audio, delay: 900 },
      { fromRef: "hub", toRef: "knob", color: colors.knob, delay: 1040 },
      { fromRef: "hub", toRef: "imu", color: colors.motion, delay: 1160 },
      { fromRef: "imu", toRef: "rgb", color: colors.visual, delay: 1360 },
    ],
    chips: [
      { label: "live schema", sub: "UID + channels", at: [-62, -156], delay: 980 },
      { label: "stacked attach", sub: "module-on-module", at: [80, 126], delay: 1460 },
    ],
  };
  const hexBg = [
    [-186, -148, -8], [-108, -152, 8], [-30, -148, -4], [48, -152, 5], [126, -148, -7],
    [-148, -82, 6], [-70, -86, -6], [8, -82, 8], [86, -86, -5], [164, -82, 6],
    [-186, -16, -7], [-108, -20, 7], [-30, -16, -5], [48, -20, 6], [126, -16, -8],
    [-148, 50, 6], [-70, 46, -4], [8, 50, 6], [86, 46, -7], [164, 50, 4],
    [-186, 116, 5], [-108, 112, -7], [-30, 116, 5], [48, 112, -4], [126, 116, 7],
  ];
  const snapPreVectors = [[0, -98], [86, -49], [86, 49], [0, 98], [-86, 49], [-86, -49]];
  const snapFinalVectors = [[0, -77], [67, -39], [67, 39], [0, 77], [-67, 39], [-67, -39]];
  const snapEdgeInset = 38;
  const snapDepthDelayMs = 240;
  const snapReturnMs = 620;
  const snapSettleMs = 920;
  const snapReleaseMs = snapSettleMs * 3;

  function px(value) {
    return `${Math.round(value)}px`;
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function styleVars(map) {
    return Object.entries(map)
      .map(([key, value]) => `${key}:${value}`)
      .join(";");
  }

  function finalPosition(mod) {
    return mod.move || mod.to || [0, 0];
  }

  function distance(a, b) {
    const dx = a[0] - b[0];
    const dy = a[1] - b[1];
    return Math.sqrt(dx * dx + dy * dy);
  }

  function closestSnapFace(vector, usedFaces = new Set()) {
    const angle = Math.atan2(vector[1], vector[0]);
    const ranked = snapFinalVectors.map((candidate, index) => {
      const candidateAngle = Math.atan2(candidate[1], candidate[0]);
      const delta = Math.abs(Math.atan2(Math.sin(angle - candidateAngle), Math.cos(angle - candidateAngle)));
      return { index, delta };
    }).sort((a, b) => a.delta - b.delta);
    const open = ranked.find((entry) => !usedFaces.has(entry.index)) || ranked[0];
    usedFaces.add(open.index);
    return open.index;
  }

  function closestRef(point, moduleById, maxDistance = 34) {
    if (!Array.isArray(point)) return null;
    const candidates = [["hub", [0, 0]]];
    for (const [id, mod] of moduleById.entries()) {
      if (id !== "hub") candidates.push([id, finalPosition(mod)]);
    }
    const best = candidates
      .map(([id, candidate]) => ({ id, distance: distance(point, candidate) }))
      .sort((a, b) => a.distance - b.distance)[0];
    return best && best.distance <= maxDistance ? best.id : null;
  }

  function edgeRefs(edge, moduleById) {
    return {
      from: edge.fromRef || closestRef(edge.from, moduleById),
      to: edge.toRef || closestRef(edge.to, moduleById),
    };
  }

  function addChild(childrenByParent, parent, child) {
    if (!parent || !child || parent === child) return;
    if (!childrenByParent.has(parent)) childrenByParent.set(parent, []);
    const children = childrenByParent.get(parent);
    if (!children.includes(child)) children.push(child);
  }

  function snapMapFor(scene) {
    const moduleById = new Map(scene.modules.map((mod) => [mod.id, mod]));
    const parentById = new Map();
    const childrenByParent = new Map();
    const occupied = new Set(["0,0"]);

    function setParent(child, parent) {
      if (!moduleById.has(child) || child === "hub" || parentById.has(child)) return;
      parentById.set(child, parent);
      addChild(childrenByParent, parent, child);
    }

    for (const mod of scene.modules) {
      if (mod.parent) setParent(mod.id, mod.parent);
    }

    for (const edge of scene.edges) {
      const refs = edgeRefs(edge, moduleById);
      if (refs.from === "hub" && moduleById.has(refs.to)) setParent(refs.to, "hub");
      if (refs.to === "hub" && moduleById.has(refs.from)) setParent(refs.from, "hub");
    }

    for (const mod of scene.modules) {
      if (mod.id !== "hub" && !parentById.has(mod.id)) setParent(mod.id, "hub");
    }

    const snapById = new Map();

    function placeChildren(parentId, parentRest, parentPreSnap, parentFinalSnap, depth) {
      if (depth > 1) return;
      const children = childrenByParent.get(parentId) || [];
      const usedFaces = new Set();

      for (const childId of children) {
        const child = moduleById.get(childId);
        if (!child) continue;
        const childRest = finalPosition(child);
        const vector = [childRest[0] - parentRest[0], childRest[1] - parentRest[1]];
        const face = closestSnapFace(vector, usedFaces);
        const pre = [parentPreSnap[0] + snapPreVectors[face][0], parentPreSnap[1] + snapPreVectors[face][1]];
        const snapped = [parentFinalSnap[0] + snapFinalVectors[face][0], parentFinalSnap[1] + snapFinalVectors[face][1]];
        const key = snapped.join(",");
        if (occupied.has(key)) continue;
        occupied.add(key);
        snapById.set(childId, { pre, point: snapped, depth: depth + 1 });
        placeChildren(childId, childRest, pre, snapped, depth + 1);
      }
    }

    placeChildren("hub", [0, 0], [0, 0], [0, 0], 0);

    for (const mod of scene.modules) {
      if (!snapById.has(mod.id)) {
        snapById.set(mod.id, { pre: finalPosition(mod), point: finalPosition(mod), depth: 1 });
      }
    }

    return snapById;
  }

  function ownIdleVector(mod) {
    const idleTarget = finalPosition(mod);
    const idleOrigin = mod.idleOrigin || [0, 0];
    const idleBase = [idleTarget[0] - idleOrigin[0], idleTarget[1] - idleOrigin[1]];
    const idleLen = Math.sqrt(idleBase[0] * idleBase[0] + idleBase[1] * idleBase[1]) || 1;
    const idleStep = mod.idleStep || 7;
    return [idleBase[0] / idleLen * idleStep, idleBase[1] / idleLen * idleStep];
  }

  function totalIdleVector(mod, moduleById, seen = new Set()) {
    const own = ownIdleVector(mod);
    if (!mod.parent || seen.has(mod.id)) return own;

    const parent = moduleById.get(mod.parent);
    if (!parent) return own;

    seen.add(mod.id);
    const inherited = totalIdleVector(parent, moduleById, seen);
    return [own[0] + inherited[0], own[1] + inherited[1]];
  }

  function moduleIdleStart(mod) {
    return (mod.delay || 0) + (mod.move ? 1900 : 1050);
  }

  function groupRoot(mod, moduleById, seen = new Set()) {
    if (!mod || !mod.parent || seen.has(mod.id)) return mod;
    const parent = moduleById.get(mod.parent);
    if (!parent) return mod;
    seen.add(mod.id);
    return groupRoot(parent, moduleById, seen);
  }

  function subtreeIdleStart(mod, moduleById, seen = new Set()) {
    if (!mod || seen.has(mod.id)) return 0;
    seen.add(mod.id);
    let start = moduleIdleStart(mod);
    for (const candidate of moduleById.values()) {
      if (candidate.parent === mod.id) start = Math.max(start, subtreeIdleStart(candidate, moduleById, seen));
    }
    return start;
  }

  function groupIdleStart(mod, moduleById) {
    return subtreeIdleStart(groupRoot(mod, moduleById), moduleById);
  }

  function moduleVars(mod, moduleById, snapById) {
    const from = mod.from || [0, 0];
    const to = mod.to || [0, 0];
    const move = mod.move || null;
    const rest = finalPosition(mod);
    const snapInfo = snapById.get(mod.id);
    const preSnap = snapInfo?.pre || rest;
    const snap = snapInfo?.point || rest;
    const idle = totalIdleVector(mod, moduleById);
    const overshoot = [
      to[0] + (to[0] - from[0]) * 0.08,
      to[1] + (to[1] - from[1]) * 0.08,
    ];
    const vars = {
      "--module-color": mod.color || "#999",
      "--from-x": px(from[0]),
      "--from-y": px(from[1]),
      "--to-x": px(to[0]),
      "--to-y": px(to[1]),
      "--rest-x": px(rest[0]),
      "--rest-y": px(rest[1]),
      "--pre-snap-x": px(preSnap[0]),
      "--pre-snap-y": px(preSnap[1]),
      "--snap-x": px(snap[0]),
      "--snap-y": px(snap[1]),
      "--snap-delay": `${Math.max(0, ((snapInfo?.depth || 1) - 1) * snapDepthDelayMs)}ms`,
      "--overshoot-x": px(overshoot[0]),
      "--overshoot-y": px(overshoot[1]),
      "--idle-x": px(idle[0]),
      "--idle-y": px(idle[1]),
      "--idle-delay": `${groupIdleStart(mod, moduleById)}ms`,
      "--delay": `${mod.delay || 0}ms`,
      "--rot": mod.rot || "-10deg",
    };
    if (move) {
      vars["--move-x"] = px(move[0]);
      vars["--move-y"] = px(move[1]);
      vars["--move-rot"] = mod.moveRot || "8deg";
    }
    return styleVars(vars);
  }

  function pointForRef(ref, fallback, moduleById) {
    if (ref === "hub") return [0, 0];
    if (ref && moduleById.has(ref)) return finalPosition(moduleById.get(ref));
    return fallback || [0, 0];
  }

  function snapPointForRef(ref, fallback, moduleById, snapById, key = "point") {
    if (ref === "hub") return [0, 0];
    if (ref && snapById.has(ref)) return snapById.get(ref)[key] || snapById.get(ref).point;
    return pointForRef(ref, fallback, moduleById);
  }

  function snapDelayForRef(ref, snapById) {
    if (!ref || ref === "hub") return 0;
    const snap = snapById.get(ref);
    return Math.max(0, ((snap?.depth || 1) - 1) * snapDepthDelayMs);
  }

  function idleForRef(ref, moduleById) {
    if (!ref || ref === "hub" || !moduleById.has(ref)) return [0, 0];
    return totalIdleVector(moduleById.get(ref), moduleById);
  }

  function idleStartForRef(ref, moduleById) {
    if (!ref || ref === "hub" || !moduleById.has(ref)) return 0;
    return groupIdleStart(moduleById.get(ref), moduleById);
  }

  function lineShape(from, to) {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const length = Math.max(1, Math.sqrt(dx * dx + dy * dy));
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
    return {
      x: px(from[0]),
      y: px(from[1]),
      length: px(length),
      angle: `${angle.toFixed(2)}deg`,
    };
  }

  function collapsedLineShape(from, to) {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const length = Math.max(1, Math.sqrt(dx * dx + dy * dy));
    const inset = Math.min(snapEdgeInset, (length - 1) / 2);
    const ux = dx / length;
    const uy = dy / length;
    return lineShape([from[0] + ux * inset, from[1] + uy * inset], [to[0] - ux * inset, to[1] - uy * inset]);
  }

  function lineVars(edge, moduleById, snapById) {
    const refs = edgeRefs(edge, moduleById);
    const from = pointForRef(refs.from, edge.from, moduleById);
    const to = pointForRef(refs.to, edge.to, moduleById);
    const preSnapFrom = snapPointForRef(refs.from, edge.from, moduleById, snapById, "pre");
    const preSnapTo = snapPointForRef(refs.to, edge.to, moduleById, snapById, "pre");
    const snapFrom = snapPointForRef(refs.from, edge.from, moduleById, snapById);
    const snapTo = snapPointForRef(refs.to, edge.to, moduleById, snapById);
    const fromIdle = idleForRef(refs.from, moduleById);
    const toIdle = idleForRef(refs.to, moduleById);
    const idleDelay = Math.max(idleStartForRef(refs.from, moduleById), idleStartForRef(refs.to, moduleById)) || ((edge.delay || 0) + 1500);
    const base = lineShape(from, to);
    const preSnap = lineShape(preSnapFrom, preSnapTo);
    const snap = collapsedLineShape(snapFrom, snapTo);
    const out = lineShape([from[0] + fromIdle[0], from[1] + fromIdle[1]], [to[0] + toIdle[0], to[1] + toIdle[1]]);
    const inward = lineShape([from[0] - fromIdle[0], from[1] - fromIdle[1]], [to[0] - toIdle[0], to[1] - toIdle[1]]);
    return styleVars({
      "--x": base.x,
      "--y": base.y,
      "--line-length": base.length,
      "--angle": base.angle,
      "--pre-snap-x": preSnap.x,
      "--pre-snap-y": preSnap.y,
      "--pre-snap-line-length": preSnap.length,
      "--pre-snap-angle": preSnap.angle,
      "--snap-x": snap.x,
      "--snap-y": snap.y,
      "--snap-line-length": snap.length,
      "--snap-angle": snap.angle,
      "--snap-delay": `${Math.max(snapDelayForRef(refs.from, snapById), snapDelayForRef(refs.to, snapById))}ms`,
      "--x-out": out.x,
      "--y-out": out.y,
      "--line-length-out": out.length,
      "--angle-out": out.angle,
      "--x-in": inward.x,
      "--y-in": inward.y,
      "--line-length-in": inward.length,
      "--angle-in": inward.angle,
      "--line-color": edge.color || colors.accent,
      "--delay": `${edge.delay || 0}ms`,
      "--line-idle-delay": `${idleDelay}ms`,
    });
  }

  function chipVars(chip) {
    const at = chip.at || [0, 0];
    return styleVars({
      "--x": px(at[0]),
      "--y": px(at[1]),
      "--delay": `${chip.delay || 0}ms`,
    });
  }

  function renderBgHexes() {
    return hexBg.map(([x, y, r]) => (
      `<div class="scene-bg-hex" style="${styleVars({ "--x": px(x), "--y": px(y), "--r": `${r}deg` })}"></div>`
    )).join("");
  }

  function renderModules(scene) {
    const moduleById = new Map(scene.modules.map((mod) => [mod.id, mod]));
    const snapById = snapMapFor(scene);
    return scene.modules.map((mod) => `
      <div class="scene-module${mod.move ? " has-move" : ""}" style="${moduleVars(mod, moduleById, snapById)}">
        <span>${escapeHTML(mod.label)}<span class="uid">${escapeHTML(mod.uid)}</span></span>
      </div>
    `).join("");
  }

  function renderLines(scene) {
    const moduleById = new Map(scene.modules.map((mod) => [mod.id, mod]));
    const snapById = snapMapFor(scene);
    return scene.edges.map((edge) => (
      `<div class="scene-line" style="${lineVars(edge, moduleById, snapById)}"><span class="scene-line-core"></span></div>`
    )).join("");
  }

  function renderChips(scene) {
    return scene.chips.map((chip) => `
      <div class="scene-chip" style="${chipVars(chip)}">
        ${escapeHTML(chip.label)}
        ${chip.sub ? `<small>${escapeHTML(chip.sub)}</small>` : ""}
      </div>
    `).join("");
  }

  function mountAmbientScene(stage) {
    stage.innerHTML = `
      <div class="toy-scene scene-kind-${escapeHTML(ambientScene.kind)} is-playing">
        ${renderBgHexes()}
        ${renderLines(ambientScene)}
        <div class="scene-hub"><span>HUB</span></div>
        ${renderModules(ambientScene)}
        ${renderChips(ambientScene)}
        <button class="snap-button" type="button" aria-label="Snap modules to hub">Snap!</button>
        <div class="scene-caption">${escapeHTML(ambientScene.caption)}</div>
      </div>
    `;
    const toy = stage.querySelector(".toy-scene");
    const snapButton = toy.querySelector(".snap-button");

    function clearFrozenPose() {
      toy.querySelectorAll(".scene-module, .scene-line").forEach((node) => {
        node.style.transition = "";
        node.style.transform = "";
        node.style.width = "";
      });
    }

    function freezeCurrentPose() {
      toy.querySelectorAll(".scene-module, .scene-line").forEach((node) => {
        const computed = window.getComputedStyle(node);
        node.style.transition = "none";
        node.style.transform = computed.transform === "none" ? "" : computed.transform;
        if (node.classList.contains("scene-line")) node.style.width = computed.width;
      });
      void toy.offsetWidth;
    }

    snapButton.addEventListener("click", () => {
      if (toy.classList.contains("is-snapped") || toy.classList.contains("is-pre-snapped") || toy.classList.contains("is-returning")) return;
      freezeCurrentPose();
      snapButton.disabled = true;
      toy.classList.remove("is-snapped", "is-pre-snapped", "is-released");
      toy.classList.add("is-returning");

      window.setTimeout(() => {
        toy.classList.remove("is-returning");
        clearFrozenPose();
        toy.classList.add("is-pre-snapped");

        window.setTimeout(() => {
          toy.classList.remove("is-pre-snapped");
          toy.classList.add("is-snapped");

          window.setTimeout(() => {
            toy.classList.remove("is-snapped");
            toy.classList.add("is-released");
            snapButton.disabled = false;
            window.setTimeout(() => toy.classList.remove("is-released"), snapSettleMs);
          }, snapReleaseMs);
        }, snapSettleMs);
      }, snapReturnMs);
    });
  }

  function init() {
    document.querySelectorAll("[data-hexblocks-ambient-scene]").forEach(mountAmbientScene);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
