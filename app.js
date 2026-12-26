/* ==========================================================================
   HASBAHCE PARK — Zero-Dependency WebGL 360° Equirectangular Tour + Interactive Site
   Works 100% OFFLINE via direct index.html double-click (file:///)!
   ========================================================================== */

(function () {
  const DATA = window.HASBAHCE_DATA;
  const stopsById = Object.fromEntries(DATA.panoStops.map(s => [s.id, s]));

  // =========================================================================
  // 1. RENDER STATS, CONCEPTS, MATERIALS
  // =========================================================================
  const statsBar = document.getElementById("statsBar");
  statsBar.innerHTML = DATA.projectInfo.stats
    .map(s => `<div class="stat-item"><div class="stat-val">${s.value}</div><div class="stat-lbl">${s.label}</div></div>`)
    .join("");

  const conceptGrid = document.getElementById("conceptGrid");
  conceptGrid.innerHTML = DATA.projectInfo.concepts
    .map(c => `<article class="concept-card"><div class="concept-num">${c.num}</div><h3>${c.title}</h3><p>${c.text}</p></article>`)
    .join("");

  const materialsGrid = document.getElementById("materialsGrid");
  materialsGrid.innerHTML = DATA.projectInfo.materials
    .map(m => `<div class="mat-card"><div class="mat-swatch" style="background:${m.swatch}"></div><strong>${m.name}</strong><span>${m.role}</span></div>`)
    .join("");

  // =========================================================================
  // 2. INTERACTIVE 90° SITE PLAN PINS & ARCHITECTURAL DOSSIER
  // =========================================================================
  const mapPinsLayer = document.getElementById("mapPinsLayer");
  const dossierEl = document.getElementById("planDossier");

  function selectMapPin(pinId) {
    const pin = DATA.mapPins.find(p => p.id === pinId) || DATA.mapPins[0];
    document.querySelectorAll(".map-pin").forEach(el => {
      el.classList.toggle("active", Number(el.dataset.id) === pin.id);
    });
    const thumbsHtml = pin.renders
      .map(f => `<img src="renders/thumbs/${f}.jpg" alt="${pin.title}" onclick="window.openLightboxByFile('${f}')">`)
      .join("");
    dossierEl.innerHTML = `
      <span class="dossier-tag">Bölge 0${pin.id} · ${pin.tag}</span>
      <h3>${pin.title}</h3>
      <p>${pin.desc}</p>
      <div class="spec-pills">${pin.specs.map(s => `<span class="spec-pill">${s}</span>`).join("")}</div>
      <div class="dossier-thumbs">${thumbsHtml}</div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn-primary" onclick="window.jumpToTourStop('${pin.panoId}')">✦ Bu Noktada 360° Gez</button>
        <button class="btn-ghost" onclick="window.openLightboxByFile('${pin.renders[0]}')">4K Render'ı Büyüt</button>
      </div>
    `;
  }

  DATA.mapPins.forEach(pin => {
    const b = document.createElement("button");
    b.className = "map-pin";
    b.dataset.id = pin.id;
    b.textContent = pin.id;
    b.title = pin.title;
    b.style.left = pin.map.u + "%";
    b.style.top = pin.map.v + "%";
    b.addEventListener("click", e => { e.stopPropagation(); selectMapPin(pin.id); });
    mapPinsLayer.appendChild(b);
  });
  selectMapPin(1);

  // Interactive 2D AutoCAD ↔ 3D Cycles Comparison Slider & Mode Switcher
  const planWrap = document.getElementById("planCompareWrap");
  const cadOverlay = document.getElementById("planCadOverlay");
  const planDivider = document.getElementById("planDivider");
  let sliderPct = 50;
  let slidingPlan = false;

  function setPlanSlider(pct) {
    sliderPct = Math.max(2, Math.min(98, pct));
    cadOverlay.style.clipPath = `inset(0 ${(100 - sliderPct).toFixed(2)}% 0 0)`;
    planDivider.style.left = sliderPct.toFixed(2) + "%";
  }

  function updateSliderFromEvent(e) {
    const rect = planWrap.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const pct = ((cx - rect.left) / Math.max(rect.width, 1)) * 100;
    setPlanSlider(pct);
  }

  planWrap.addEventListener("pointerdown", e => {
    if (!planWrap.classList.contains("compare-mode") || e.target.closest(".map-pin")) return;
    slidingPlan = true;
    planWrap.setPointerCapture(e.pointerId);
    updateSliderFromEvent(e);
  });
  planWrap.addEventListener("pointermove", e => {
    if (!slidingPlan) return;
    updateSliderFromEvent(e);
  });
  planWrap.addEventListener("pointerup", () => { slidingPlan = false; });

  document.querySelectorAll(".plan-mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".plan-mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.mode;
      planWrap.classList.remove("compare-mode", "mode-cad", "mode-render");
      if (mode === "compare") {
        planWrap.classList.add("compare-mode");
        setPlanSlider(sliderPct);
      } else if (mode === "cad") {
        planWrap.classList.add("mode-cad");
      } else {
        planWrap.classList.add("mode-render");
      }
    });
  });

  // =========================================================================
  // 3. 30-IMAGE 4K GALLERY + KEYBOARD/ZOOM LIGHTBOX
  // =========================================================================
  const galleryGrid = document.getElementById("galleryGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  let activeCategory = "all";
  let filteredRenders = DATA.renders.slice();
  let lbIndex = 0;

  function renderGallery(cat) {
    activeCategory = cat;
    filteredRenders = cat === "all" ? DATA.renders : DATA.renders.filter(r => r.cat === cat);
    galleryGrid.innerHTML = filteredRenders
      .map((r, i) => `
        <article class="gal-card" data-idx="${i}">
          <div class="gal-img-wrap"><img loading="lazy" src="renders/thumbs/${r.file}.jpg" alt="${r.title}"></div>
          <div class="gal-meta"><h4>${r.title}</h4><p>${r.desc}</p></div>
        </article>
      `)
      .join("");
    galleryGrid.querySelectorAll(".gal-card").forEach(card => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.cat);
    });
  });
  renderGallery("all");

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");

  function openLightbox(idx) {
    lbIndex = (idx + filteredRenders.length) % filteredRenders.length;
    const item = filteredRenders[lbIndex];
    lbImg.classList.remove("zoomed");
    lbImg.src = `renders/${item.file}.jpg`;
    lbTitle.textContent = `${item.title} (${lbIndex + 1} / ${filteredRenders.length})`;
    lbDesc.textContent = item.desc;
    lightbox.classList.add("open");
  }

  window.openLightboxByFile = function (fileStem) {
    const fullIdx = DATA.renders.findIndex(r => r.file === fileStem);
    if (fullIdx >= 0) {
      filteredRenders = DATA.renders.slice();
      openLightbox(fullIdx);
    }
  };

  document.getElementById("lbClose").addEventListener("click", () => lightbox.classList.remove("open"));
  document.getElementById("lbPrev").addEventListener("click", () => openLightbox(lbIndex - 1));
  document.getElementById("lbNext").addEventListener("click", () => openLightbox(lbIndex + 1));
  lbImg.addEventListener("click", () => lbImg.classList.toggle("zoomed"));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.classList.remove("open"); });
  window.addEventListener("keydown", e => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") lightbox.classList.remove("open");
    if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
  });

  // =========================================================================
  // 4. CUSTOM ZERO-DEPENDENCY WEBGL 360° EQUIRECTANGULAR MATTERPORT ENGINE
  // =========================================================================
  const canvas = document.getElementById("panoCanvas");
  const viewport = document.getElementById("tourViewport");
  const hotspotLayer = document.getElementById("hotspotLayer");
  const panoFade = document.getElementById("panoFade");
  const stopBadgeEl = document.getElementById("tourStopBadge");
  const stopTitleEl = document.getElementById("tourStopTitle");
  const stopDescEl = document.getElementById("tourStopDesc");
  const tourStrip = document.getElementById("tourStrip");
  const minimapStage = document.getElementById("minimapStage");
  const minimapCone = document.getElementById("minimapCone");

  const gl = canvas.getContext("webgl", { antialias: true, preserveDrawingBuffer: false });
  let program = null, tex = null, uYaw, uPitch, uFov, uAspect;
  let currentStop = DATA.panoStops[0];
  let yaw = 0, pitch = 0, fov = 78;
  let targetYaw = 0, targetPitch = 0, targetFov = 78;
  let dragging = false, lastX = 0, lastY = 0;
  let autoRotate = true;
  const loadedImages = {};

  function initWebGL() {
    if (!gl) return;
    const vsSrc = `
      attribute vec2 aPos;
      varying vec2 vNdc;
      void main() { vNdc = aPos; gl_Position = vec4(aPos, 0.0, 1.0); }
    `;
    const fsSrc = `
      precision highp float;
      varying vec2 vNdc;
      uniform sampler2D uTex;
      uniform float uYaw;
      uniform float uPitch;
      uniform float uFov;
      uniform float uAspect;
      const float PI = 3.14159265359;
      void main() {
        float halfH = tan(radians(uFov) * 0.5);
        float halfW = halfH * uAspect;
        // Camera-local ray: +Z forward, +X right, +Y up
        vec3 d = normalize(vec3(vNdc.x * halfW, vNdc.y * halfH, 1.0));
        // Rotate by pitch around X, then yaw around Y
        float cp = cos(uPitch), sp = sin(uPitch);
        vec3 d1 = vec3(d.x, d.y * cp + d.z * sp, -d.y * sp + d.z * cp);
        float cy = cos(uYaw), sy = sin(uYaw);
        vec3 w = vec3(d1.x * cy + d1.z * sy, d1.y, -d1.x * sy + d1.z * cy);
        // Equirectangular UV: center u=0.5 faces +Z (North in Blender pano!)
        float lon = atan(w.x, w.z); // -PI..PI, 0 = North (+Z), +PI/2 = East (+X)
        float lat = asin(clamp(w.y, -1.0, 1.0)); // -PI/2..PI/2
        float u = fract(0.5 + lon / (2.0 * PI));
        float v = clamp(0.5 - lat / PI, 0.001, 0.999);
        gl_FragColor = texture2D(uTex, vec2(u, v));
      }
    `;
    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    }
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    uYaw = gl.getUniformLocation(program, "uYaw");
    uPitch = gl.getUniformLocation(program, "uPitch");
    uFov = gl.getUniformLocation(program, "uFov");
    uAspect = gl.getUniformLocation(program, "uAspect");
    gl.uniform1i(gl.getUniformLocation(program, "uTex"), 0);

    tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    // CRITICAL for WebGL 1.0 NPOT textures (3200x1600): MUST use CLAMP_TO_EDGE on BOTH S and T!
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
    }
  }

  function uploadPanoImage(img) {
    if (!gl || !tex) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  }

  function loadStopImage(stopId, cb) {
    if (loadedImages[stopId]) { cb(loadedImages[stopId]); return; }
    // On live HTTPS/HTTP web server, load lightweight native JPG directly (35% faster over internet!)
    if (location.protocol === "http:" || location.protocol === "https:") {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => { loadedImages[stopId] = img; cb(img); };
      img.src = `panoramas/${stopId}.jpg`;
      return;
    }
    const dataUrl = window.HASBAHCE_PANOS && window.HASBAHCE_PANOS[stopId];
    if (dataUrl) {
      const img = new Image();
      img.onload = () => { loadedImages[stopId] = img; cb(img); };
      img.src = dataUrl;
      return;
    }
    // Offline file:/// CORS-free base64 JS bundle loader!
    const sc = document.createElement("script");
    sc.src = `panoramas/${stopId}.js`;
    sc.onload = () => {
      const dUrl = window.HASBAHCE_PANOS && window.HASBAHCE_PANOS[stopId];
      if (dUrl) {
        const img = new Image();
        img.onload = () => { loadedImages[stopId] = img; cb(img); };
        img.src = dUrl;
      }
    };
    document.head.appendChild(sc);
  }

  // Compute exact 3D hotspot direction from Stop A to Stop B
  function computeHotspots(stop) {
    hotspotLayer.innerHTML = "";
    const links = (stop.links || []).map(id => stopsById[id]).filter(Boolean);
    return links.map(target => {
      const dx = target.x - stop.x;
      const dy = target.y - stop.y;
      const dz = (target.z - stop.z) - 2.2; // Project slightly downward onto walkway floor!
      const horiz = Math.hypot(dx, dy);
      const az = Math.atan2(dx, dy); // 0 = +Y North, +pi/2 = +X East!
      const el = Math.max(-0.55, Math.min(0.45, Math.atan2(dz, Math.max(horiz, 10.0))));

      const elNode = document.createElement("div");
      elNode.className = "pano-hotspot";
      elNode.innerHTML = `
        <div class="hotspot-ring">➜</div>
        <div class="hotspot-label">${target.num} · ${target.title} (${Math.round(horiz)}m)</div>
      `;
      elNode.addEventListener("click", e => {
        e.stopPropagation();
        goToStop(target.id, az * 180 / Math.PI);
      });
      hotspotLayer.appendChild(elNode);
      return { az, el, elNode };
    });
  }

  let activeHotspots = [];

  function projectHotspots() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const aspect = w / Math.max(h, 1);
    const halfH = Math.tan((fov * Math.PI / 180) * 0.5);
    const halfW = halfH * aspect;
    const cy = Math.cos(-yaw), sy = Math.sin(-yaw);
    const cp = Math.cos(-pitch), sp = Math.sin(-pitch);

    activeHotspots.forEach(hs => {
      const wx = Math.cos(hs.el) * Math.sin(hs.az);
      const wy = Math.sin(hs.el);
      const wz = Math.cos(hs.el) * Math.cos(hs.az);
      // Inverse yaw around Y
      const rx = wx * cy + wz * sy;
      const ry = wy;
      const rz = -wx * sy + wz * cy;
      // Inverse pitch around X
      const cx = rx;
      const cy2 = ry * cp + rz * sp;
      const cz = -ry * sp + rz * cp;

      if (cz <= 0.15) {
        hs.elNode.style.display = "none";
        return;
      }
      const ndcX = (cx / cz) / halfW;
      const ndcY = (cy2 / cz) / halfH;
      if (Math.abs(ndcX) > 1.05 || Math.abs(ndcY) > 1.05) {
        hs.elNode.style.display = "none";
        return;
      }
      hs.elNode.style.display = "flex";
      hs.elNode.style.left = ((ndcX * 0.5 + 0.5) * w) + "px";
      hs.elNode.style.top = ((0.5 - ndcY * 0.5) * h) + "px";
    });
  }

  function updateMinimap() {
    minimapCone.style.left = currentStop.map.u + "%";
    minimapCone.style.top = currentStop.map.v + "%";
    const deg = (yaw * 180) / Math.PI;
    minimapCone.style.transform = `translate(-50%, -50%) rotate(${deg}deg)`;
    document.querySelectorAll(".minimap-dot").forEach(d => {
      d.classList.toggle("active", d.dataset.id === currentStop.id);
    });
    document.querySelectorAll(".stop-chip").forEach(c => {
      c.classList.toggle("active", c.dataset.id === currentStop.id);
    });
  }

  function goToStop(stopId, overrideYawDeg) {
    const next = stopsById[stopId];
    if (!next) return;
    panoFade.classList.add("active");
    targetFov = 58; // Subtle forward zoom transition feel!

    loadStopImage(stopId, img => {
      setTimeout(() => {
        currentStop = next;
        uploadPanoImage(img);
        const startYawDeg = overrideYawDeg !== undefined ? overrideYawDeg : next.initYaw;
        yaw = targetYaw = (startYawDeg * Math.PI) / 180;
        pitch = targetPitch = next.z > 30 ? -0.38 : -0.04;
        fov = targetFov = 78;

        stopBadgeEl.textContent = `Durak ${next.num} / 10 · ${next.zone}`;
        stopTitleEl.textContent = next.title;
        stopDescEl.textContent = next.desc;
        activeHotspots = computeHotspots(next);
        updateMinimap();
        panoFade.classList.remove("active");
      }, 220);
    });
  }

  window.jumpToTourStop = function (stopId) {
    document.getElementById("tour360").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => goToStop(stopId), 350);
  };

  // Build bottom stop strip & minimap dots
  DATA.panoStops.forEach(s => {
    const chip = document.createElement("button");
    chip.className = "stop-chip";
    chip.dataset.id = s.id;
    chip.innerHTML = `<span class="snum">${s.num}</span><span>${s.title}</span>`;
    chip.addEventListener("click", () => goToStop(s.id));
    tourStrip.appendChild(chip);

    const dot = document.createElement("button");
    dot.className = "minimap-dot";
    dot.dataset.id = s.id;
    dot.title = `${s.num}. ${s.title}`;
    dot.style.left = s.map.u + "%";
    dot.style.top = s.map.v + "%";
    dot.addEventListener("click", () => goToStop(s.id));
    minimapStage.appendChild(dot);
  });

  // Pointer drag + wheel zoom controls
  viewport.addEventListener("pointerdown", e => {
    if (e.target.closest(".pano-hotspot") || e.target.closest(".ctrl-btn") || e.target.closest(".tour-minimap")) return;
    dragging = true;
    autoRotate = false;
    document.getElementById("btnAutoRot").classList.remove("active");
    lastX = e.clientX; lastY = e.clientY;
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    const sens = (fov / 78) * 0.0042;
    targetYaw -= dx * sens;
    targetPitch = Math.max(-1.35, Math.min(1.35, targetPitch + dy * sens));
  });
  viewport.addEventListener("pointerup", () => { dragging = false; });
  viewport.addEventListener("wheel", e => {
    e.preventDefault();
    targetFov = Math.max(38, Math.min(104, targetFov + e.deltaY * 0.04));
  }, { passive: false });

  // Toolbar controls
  document.getElementById("btnAutoRot").addEventListener("click", function () {
    autoRotate = !autoRotate;
    this.classList.toggle("active", autoRotate);
  });
  document.getElementById("btnResetView").addEventListener("click", () => {
    targetYaw = (currentStop.initYaw * Math.PI) / 180;
    targetPitch = currentStop.z > 30 ? -0.38 : -0.04;
    targetFov = 78;
  });
  document.getElementById("btnFullscreen").addEventListener("click", () => {
    const shell = document.getElementById("tourShell");
    if (!document.fullscreenElement) shell.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  // Render loop
  function tick() {
    resizeCanvas();
    if (autoRotate && !dragging) targetYaw += 0.0014;
    yaw += (targetYaw - yaw) * 0.12;
    pitch += (targetPitch - pitch) * 0.12;
    fov += (targetFov - fov) * 0.14;

    if (gl && program) {
      gl.uniform1f(uYaw, yaw);
      gl.uniform1f(uPitch, pitch);
      gl.uniform1f(uFov, fov);
      gl.uniform1f(uAspect, canvas.width / Math.max(canvas.height, 1));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    projectHotspots();
    updateMinimap();
    requestAnimationFrame(tick);
  }

  initWebGL();
  goToStop(DATA.panoStops[0].id);
  requestAnimationFrame(tick);
})();
