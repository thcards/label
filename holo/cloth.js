/* ============================================================
   std0th — cloth.js
   Holocloth-style free-floating cloth banner (classic script).
   Uses the global THREE (three.min.js UMD build, loaded first).
   Runs on file:// or http(s) — no ES modules, no CDN dependency.

   The cloth shows the site title and floats freely in zero gravity,
   inside a black box; the user can grab it and throw/play with it.
   ============================================================ */
(function () {
  'use strict';

  var TITLE = 'std0TH';
  var WM_IMG = null;   /* watermark image (album cover) */
  var LOGO_IMG = null; /* main logo drawn on the flag (replaces the old text) */
  var COLS = 64;
  var ROWS = 44;
  var CLOTH_W = 7.9;
  var CLOTH_H = 4.0;
  var GRAVITY = 0;
  var VELOCITY_KEEP = 0.975;   // speed kept per frame (high = swings for a long time)
  var RETURN = 0.0000001;         // tiny per-vertex pull to center (keeps cloth in the box)
  var REST_DISTS = [];
  var dragging = false;

  /* ---------- title texture ---------- */
  var __tex = null, __cv = null, __ctx = null;
  function makeTitleTexture() {
    var w = 1920, h = 840; /* 2x resolution — crisp logo/watermark, no visible texels */
    if (!__cv) {
      __cv = document.createElement('canvas');
      __cv.width = w; __cv.height = h;
      __ctx = __cv.getContext('2d');
    }
    var cv = __cv, ctx = __ctx;
    ctx.clearRect(0, 0, w, h);
    var cx = w * 0.5, cy = h * 0.5;
    if (WM_IMG) {
      ctx.globalAlpha = 0.14;
      var scale = Math.max(w / WM_IMG.width, h / WM_IMG.height); /* cover: expand to fill the whole cloth */
      var dw = WM_IMG.width * scale, dh = WM_IMG.height * scale;
      ctx.drawImage(WM_IMG, (w - dw) / 2, h - dh, dw, dh); /* fills the cloth, anchored to the bottom (south) */
      ctx.globalAlpha = 1;
    }
    if (LOGO_IMG) {
      /* fit the whole logo inside the cloth, centered */
      var lh = h * 0.96;
      var lw = lh * (LOGO_IMG.width / LOGO_IMG.height);
      if (lw > w * 0.84) { lw = w * 0.84; lh = lw * (LOGO_IMG.height / LOGO_IMG.width); }
      /* recolor the logo to solid black */
      var tint = document.createElement('canvas');
      tint.width = LOGO_IMG.width; tint.height = LOGO_IMG.height;
      var tc = tint.getContext('2d');
      tc.drawImage(LOGO_IMG, 0, 0);
      tc.globalCompositeOperation = 'source-in';
      tc.fillStyle = '#000000'; /* logo recolored to black */
      tc.fillRect(0, 0, tint.width, tint.height);
      ctx.globalAlpha = 0.05; /* 95% transparent — ghost watermark */
      ctx.drawImage(tint, cx - lw / 2, cy - lh / 2, lw, lh);
      ctx.globalAlpha = 1;
    }
    if (!__tex) {
      __tex = new THREE.CanvasTexture(cv);
      __tex.colorSpace = THREE.SRGBColorSpace;
      __tex.anisotropy = 16;
    }
    __tex.needsUpdate = true; /* re-upload the same canvas */
    return __tex;
  }

  /* ---------- cloth geometry + rest distances ---------- */
  function buildClothGeometry() {
    var geometry = new THREE.PlaneGeometry(CLOTH_W, CLOTH_H, COLS - 1, ROWS - 1);
    geometry.computeVertexNormals();
    var pos = geometry.attributes.position.array;
    var idx = geometry.index ? geometry.index.array : null;
    if (idx) {
      for (var i = 0; i < idx.length; i += 3) {
        var a = idx[i]*3, b = idx[i+1]*3, c = idx[i+2]*3;
        REST_DISTS.push(
          Math.hypot(pos[a]-pos[b], pos[a+1]-pos[b+1], pos[a+2]-pos[b+2]),
          Math.hypot(pos[b]-pos[c], pos[b+1]-pos[c+1], pos[b+2]-pos[c+2]),
          Math.hypot(pos[c]-pos[a], pos[c+1]-pos[a+1], pos[c+2]-pos[a+2])
        );
      }
    }
        return geometry;
  }

  /* ---------- cloth sim (Verlet + distance constraints) ---------- */
  function ClothSim(geometry) {
    this.geometry = geometry;
    this.positions = geometry.attributes.position.array;
    this.prev = new Float32Array(this.positions.length);
    this.count = this.positions.length / 3;
    this.grab = null;
    this.freeze = 0;
    this.t = 0;
        for (var i = 0; i < this.positions.length; i++) { this.prev[i] = this.positions[i]; }
  }
  ClothSim.prototype.step = function (dt) {
    var p = this.positions, vp = this.prev;
    var keep = this.grab ? 0.55 : VELOCITY_KEEP;
    if (this.freeze > 0) { keep = 0.0; this.freeze--; }
    this.t += dt;
    var i, i3;
    for (i = 0; i < this.count; i++) {
      i3 = i * 3;
      var phase = p[i3] * 1.6 + p[i3+1] * 1.1 + p[i3+2] * 2.2;
      var waveX = 0, waveY = 0, waveZ = 0; /* no idle motion - cloth only moves when grabbed */
      var vx = (p[i3] - vp[i3]) * keep + waveX;
      var vy = (p[i3+1] - vp[i3+1]) * keep + waveY;
      var vz = (p[i3+2] - vp[i3+2]) * keep + waveZ;
      vp[i3] = p[i3]; vp[i3+1] = p[i3+1]; vp[i3+2] = p[i3+2];
      p[i3] += vx;
      p[i3+1] += vy - GRAVITY * dt;
      p[i3+2] += vz;
    }
    var idx = this.geometry.index;
    if (idx) {
      var indices = idx.array;
      var r = REST_DISTS;
      for (var it = 0; it < 3; it++) {
        var k = 0;
        for (var f = 0; f < indices.length; f += 3) {
          var i1 = indices[f]*3, i2 = indices[f+1]*3, i3b = indices[f+2]*3;
          var dx = p[i2]-p[i1], dy = p[i2+1]-p[i1+1], dz = p[i2+2]-p[i1+2];
          var dist = Math.sqrt(dx*dx+dy*dy+dz*dz) || 1e-9;
          var diff = (dist - r[k]) / dist * 0.5;
          p[i1] += dx*diff; p[i1+1] += dy*diff; p[i1+2] += dz*diff;
          p[i2] -= dx*diff; p[i2+1] -= dy*diff; p[i2+2] -= dz*diff; k++;
          dx = p[i3b]-p[i2]; dy = p[i3b+1]-p[i2+1]; dz = p[i3b+2]-p[i2+2];
          dist = Math.sqrt(dx*dx+dy*dy+dz*dz) || 1e-9;
          diff = (dist - r[k]) / dist * 0.5;
          p[i2] += dx*diff; p[i2+1] += dy*diff; p[i2+2] += dz*diff;
          p[i3b] -= dx*diff; p[i3b+1] -= dy*diff; p[i3b+2] -= dz*diff; k++;
          dx = p[i1]-p[i3b]; dy = p[i1+1]-p[i3b+1]; dz = p[i1+2]-p[i3b+2];
          dist = Math.sqrt(dx*dx+dy*dy+dz*dz) || 1e-9;
          diff = (dist - r[k]) / dist * 0.5;
          p[i3b] += dx*diff; p[i3b+1] += dy*diff; p[i3b+2] += dz*diff;
          p[i1] -= dx*diff; p[i1+1] -= dy*diff; p[i1+2] -= dz*diff; k++;
        }
      }
    }
    if (this.grab) {
      var g = this.grab;
      for (var j = 0; j < g.idx.length; j++) {
        var gi = g.idx[j]*3;
        p[gi] += (g.target.x - p[gi]) * g.wt[j];
        p[gi+1] += (g.target.y - p[gi+1]) * g.wt[j];
        p[gi+2] += (g.target.z - p[gi+2]) * g.wt[j];
      }
    }
    for (i = 0; i < this.count; i++) {
      i3 = i * 3;
      p[i3] += (0 - p[i3]) * RETURN;
      p[i3+1] += (0 - p[i3+1]) * RETURN;
      p[i3+2] += (0 - p[i3+2]) * RETURN;
    }
  };
  ClothSim.prototype.setGrab = function (point, radius, strength) {
    var p = this.positions;
    var idxs = [], wts = [];
    var best = -1, bestD = Infinity;
    var i, i3;
    /* find the single nearest vertex and drag only a thin, soft patch around it */
    for (i = 0; i < this.count; i++) {
      i3 = i * 3;
      var d0 = Math.hypot(p[i3]-point.x, p[i3+1]-point.y, p[i3+2]-point.z);
      if (d0 < bestD) { bestD = d0; best = i; }
    }
    if (best < 0) return;
    var R = radius || 0.38;   /* mouse: fine patch */
    var S = strength || 0.10;
    for (i = 0; i < this.count; i++) {
      i3 = i * 3;
      var d = Math.hypot(p[i3]-p[best*3], p[i3+1]-p[best*3+1], p[i3+2]-p[best*3+2]);
      if (d < R) {
        var t = 1 - d / R;                 /* 1 at center, 0 at edge */
        idxs.push(i);
        wts.push(S * t * t);            /* feather-light falloff - keeps the sheet flat */
      }
    }
    this.grab = { idx: idxs, wt: wts, target: point.clone(), anchor: best };
  };
    ClothSim.prototype.releaseGrab = function () {
      this.grab = null;
      /* freeze: zero out every velocity so the cloth comes to rest immediately */
      this.freeze = 90;                 /* ~1.5s of hard stop, then fully still */
      this.prev.set(this.positions);
    };

  /* ---------- HOLO SHADER (custom ShaderMaterial) ---------- */
  var holoVertex = [
    'varying vec2 vUv;',
    'varying vec3 vNormal;',
    'varying vec3 vWorldPos;',
    'void main() {',
    '  vUv = uv;',
    '  vNormal = normal;',
    '  vec4 worldPos = modelMatrix * vec4(position, 1.0);',
    '  vWorldPos = worldPos.xyz;',
    '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
    '}'
  ].join('\n');

  var holoFragment = [
    'varying vec2 vUv;',
    'varying vec3 vNormal;',
    'varying vec3 vWorldPos;',
    'uniform vec3 uTitle;',
    'uniform float uTime;',
    'uniform float uHoloScale;',
    'uniform float uBandFreq;',
    'uniform float uRadialFreq;',
    'uniform float uSaturation;',
    'uniform float uHueShift;',
    'uniform float uSparkle;',
    'uniform float uHoloIntensity;',
    'uniform float uSpecTint;',
    'uniform sampler2D uMap;',
    'float holoHash(vec2 p){ vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }',
    'vec3 hsv2rgb(vec3 c){ vec4 K=vec4(1.0,2.0/3.0,1.0/3.0,3.0); vec3 p=abs(fract(c.xxx+K.xyz)*6.0-K.www); return c.z*mix(K.xxx,clamp(p-K.xxx,0.0,1.0),c.y); }',
    'void main() {',
    '  vec2 uv = vUv;',
    '  vec3 normal = normalize(vNormal);',
    '  vec3 viewDir = normalize(cameraPosition - vWorldPos);',
    '  float facing = clamp(abs(dot(normal, viewDir)), 0.0, 1.0);',
    '  float fres = pow(1.0 - facing, 1.5);',
    '  vec2 cellUv = uv * uHoloScale;',
    '  vec2 cellId = floor(cellUv);',
    '  vec2 cellF = fract(cellUv);',
    '  cellF = cellF * cellF * (3.0 - 2.0 * cellF);', // smoothstep between cells - no hard grid
    '  float r00 = holoHash(cellId);',
    '  float r10 = holoHash(cellId + vec2(1.0, 0.0));',
    '  float r01 = holoHash(cellId + vec2(0.0, 1.0));',
    '  float r11 = holoHash(cellId + vec2(1.0, 1.0));',
    '  float rnd = mix(mix(r00, r10, cellF.x), mix(r01, r11, cellF.x), cellF.y);',
    '  float rnd2 = holoHash(cellId + 71.7);',
    '  float band = fract(uTime * 0.3) + facing * uBandFreq;',
    '  float hue = fract(uHueShift + band + rnd * 0.06);',
    '  vec3 rainbow = hsv2rgb(vec3(hue, uSaturation, 1.0));',
    '  float energy = (0.22 + 0.78 * fres) * (0.82 + 0.18 * rnd2);',
    '  float gate = fract(rnd2 * 13.7 + facing * 6.0);',
    '  float glint = smoothstep(1.0 - 0.012 * uSparkle, 1.0, gate) * 5.0;',
    '  vec3 emissive = rainbow * uHoloIntensity * (energy * 0.55 + glint * fres * 0.5);',
    '  vec4 texColor = texture2D(uMap, uv);',
    '  vec3 gray = vec3(dot(texColor.rgb, vec3(0.299, 0.587, 0.114)));',
    '  vec3 tinted = gray * (0.12 + rainbow * 0.85);',
    '  vec3 color = mix(texColor.rgb * uTitle, tinted, uSpecTint) + emissive;',
    '  gl_FragColor = vec4(color, 1.0);',
    '}'
].join('\n');

  function buildHoloMaterial() {
    var titleTex = makeTitleTexture();
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMap: { value: titleTex },
        uTitle: { value: new THREE.Color(0.96, 0.96, 0.97) },
        uHoloScale: { value: 64.0 },
        uBandFreq: { value: 0.12 },
        uRadialFreq: { value: 0.08 },
        uSaturation: { value: 0.7 },
        uHueShift: { value: 0.0 },
        uSparkle: { value: 0.7 },
        uHoloIntensity: { value: 1.3 },
        uSpecTint: { value: 0.6 }
      },
      vertexShader: holoVertex,
      fragmentShader: holoFragment,
      side: THREE.DoubleSide,
            transparent: false
    });
  }

  /* ---------- mount ---------- */
  function mountCloth(container) {
    if (!container || container.dataset.clothMounted) return;
    container.dataset.clothMounted = '1';

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch (e) {
      container.innerHTML = '<div style="color:#6f7180;font-family:monospace;font-size:.7rem;padding:1rem">WebGL indisponivel</div>';
      return;
    }
    renderer.setClearColor(0x000000, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.display = 'block';

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x000000, 0.6));
    var key = new THREE.DirectionalLight(0xffffff, 0.8);
    key.position.set(3, 4, 5);
    scene.add(key);
    var fill = new THREE.DirectionalLight(0x9fd0ff, 0.5);
    fill.position.set(-4, -1, 3);
    scene.add(fill);

    var geometry = buildClothGeometry();
    var material = buildHoloMaterial();
    var mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    var sim = new ClothSim(geometry);
    var clock = new THREE.Clock();
    console.log('[cloth] banner montado - clique e arraste o tecido.');

    function redrawTexture() {
      makeTitleTexture(); /* same canvas + needsUpdate => reliably re-uploads */
    }
        if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { redrawTexture(); }).catch(function(){});
    }
    var wm = new Image();
    wm.onload = function () { WM_IMG = wm; redrawTexture(); };
    wm.onerror = function () { console.warn('[cloth] watermark não carregou'); };
    wm.src = encodeURI('assets/audio/Sem Título-1.jpg') + '?v=4';
    var lg = new Image();
    lg.onload = function () { LOGO_IMG = lg; redrawTexture(); };
    lg.onerror = function () { console.warn('[cloth] logo não carregou'); };
    lg.src = encodeURI('assets/audio/ThLOGO1.png') + '?v=3';

    /* ---------- raycast grab interaction ---------- */
    var raycaster = new THREE.Raycaster();
    var mouse = new THREE.Vector2();
    var grabPlane = new THREE.Plane();
    /* --- touch sensitivity tuning --- */
    var IS_TOUCH = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    var TOUCH_AMP = 1.8;      /* amplify finger movement on the cloth */
    var TOUCH_R = 0.85;       /* wider grab patch under a finger */
    var TOUCH_S = 0.35;       /* stronger hold so the finger actually moves it */
    var touchOrigin = null, grabOrigin = null;
    var isTouchEvent = false;   /* per-interaction: true only for actual finger touches */

    function screenToNDC(e) {
      var c = (e.touches && e.touches[0]) || e;
      var r = renderer.domElement.getBoundingClientRect();
      mouse.x = ((c.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -((c.clientY - r.top) / r.height) * 2 + 1;
    }

    function onGrabStart(e) {
      if (dragging) return;
      screenToNDC(e);
      raycaster.setFromCamera(mouse, camera);
      var camDir = camera.getWorldDirection(new THREE.Vector3());
      grabPlane.setFromNormalAndCoplanarPoint(camDir, mesh.position.clone());
      var planePt = new THREE.Vector3();
      raycaster.ray.intersectPlane(grabPlane, planePt);
      var hits = raycaster.intersectObject(mesh);
      var grabPoint;
      if (hits.length && hits[0].uv) {
        var hit = hits[0];
        var u = Math.min(Math.max(hit.uv.x, 0), 1), v = Math.min(Math.max(hit.uv.y, 0), 1);
        var cu = Math.round(u * (COLS - 1)), cvv = Math.round(v * (ROWS - 1));
        var grabIdx = cu + cvv * COLS;
        var p = sim.positions;
        grabPoint = new THREE.Vector3(p[grabIdx*3], p[grabIdx*3+1], p[grabIdx*3+2]);
      } else {
        var halfW = CLOTH_W / 2, halfH = CLOTH_H / 2;
        var local = mesh.worldToLocal(planePt.clone());
        local.x = Math.min(Math.max(local.x, -halfW), halfW);
        local.y = Math.min(Math.max(local.y, -halfH), halfH);
        grabPoint = mesh.localToWorld(local);
      }
      isTouchEvent = (e.pointerType === 'touch') || !!(e.touches && e.touches.length);
      sim.setGrab(grabPoint, isTouchEvent ? TOUCH_R : undefined, isTouchEvent ? TOUCH_S : undefined);
      if (isTouchEvent) { grabOrigin = grabPoint.clone(); touchOrigin = planePt.clone(); }
      dragging = true;
      renderer.domElement.style.cursor = 'grabbing';
      try { renderer.domElement.setPointerCapture(e.pointerId); } catch (err) {}
      if (e.preventDefault) e.preventDefault();
      if (window.DEBUG_CLOTH) console.log('[cloth] grabbed idx=' + grabIdx);
    }

    function onGrabMove(e) {
      if (!dragging) return;
      screenToNDC(e);
      raycaster.setFromCamera(mouse, camera);
      var target = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(grabPlane, target)) {
        if (isTouchEvent && grabOrigin && touchOrigin) {
          /* amplified: cloth moves TOUCH_AMPx faster than the finger */
          target.sub(touchOrigin).multiplyScalar(TOUCH_AMP).add(grabOrigin);
        }
        if (sim.grab) sim.grab.target.copy(target);
      }
    }

    function onGrabEnd(e) {
      if (!dragging) return;
      dragging = false;
      sim.releaseGrab();
      renderer.domElement.style.cursor = 'grab';
      try {
        if (e.pointerId !== undefined && renderer.domElement.hasPointerCapture(e.pointerId)) {
          renderer.domElement.releasePointerCapture(e.pointerId);
        }
      } catch (err) {}
    }

    var cv = renderer.domElement;
    cv.addEventListener('pointerdown', onGrabStart);
    cv.addEventListener('pointermove', onGrabMove);
    cv.addEventListener('pointerup', onGrabEnd);
    cv.addEventListener('pointercancel', onGrabEnd);
    cv.addEventListener('pointerleave', onGrabEnd);
    cv.addEventListener('dragover', function (e) { e.preventDefault(); });
    // mouse fallback
    cv.addEventListener('mousedown', onGrabStart);
    document.addEventListener('mousemove', onGrabMove);
    document.addEventListener('mouseup', onGrabEnd);
    // touch fallback
    cv.addEventListener('touchstart', onGrabStart);
    cv.addEventListener('touchmove', function (e) { e.preventDefault(); onGrabMove(e); }, { passive: false });
    cv.addEventListener('touchend', onGrabEnd);
    cv.addEventListener('touchcancel', onGrabEnd);
    // container fallback
        container.addEventListener('pointerdown', onGrabStart);
    container.addEventListener('mousedown', onGrabStart);

    /* ---------- resize ---------- */
    function frame() {
      var w = container.clientWidth || window.innerWidth;
      var h = Math.max(container.clientHeight || window.innerHeight * 0.5, 380);
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    frame();
    var ro = new ResizeObserver(frame);
    ro.observe(container);

    /* ---------- loop ---------- */
    renderer.setAnimationLoop(function () {
      var dt = clock.getDelta();
      sim.step(dt);
      material.uniforms.uTime.value = sim.t;
      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();
      renderer.render(scene, camera);
    });

    container.__clothDispose = function () {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      cv.removeEventListener('pointerdown', onGrabStart);
      cv.removeEventListener('pointermove', onGrabMove);
      cv.removeEventListener('pointerup', onGrabEnd);
      cv.removeEventListener('pointercancel', onGrabEnd);
      cv.removeEventListener('pointerleave', onGrabEnd);
      cv.removeEventListener('mousedown', onGrabStart);
      document.removeEventListener('mousemove', onGrabMove);
      document.removeEventListener('mouseup', onGrabEnd);
      cv.removeEventListener('touchstart', onGrabStart);
      cv.removeEventListener('touchmove', onGrabMove);
      cv.removeEventListener('touchend', onGrabEnd);
      cv.removeEventListener('touchcancel', onGrabEnd);
      container.removeEventListener('pointerdown', onGrabStart);
      container.removeEventListener('mousedown', onGrabStart);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }

  function boot() {
    if (typeof THREE === 'undefined') {
      console.warn('[cloth] three.js nao carregado.');
      var ph = document.getElementById('clothFlag');
      if (ph) { ph.innerHTML = '<span style="color:#fff;padding:1rem;display:block">std0TH</span>'; }
      return;
    }
    var el = document.getElementById('clothFlag');
    if (el) {
      try { mountCloth(el); } catch (err) {
        console.error('[cloth] falha ao montar banner:', err);
        el.innerHTML = '<span style="color:#ff6b6b;padding:1rem;display:block">std0TH</span>';
      }
    }
    if (!el) {
      window.addEventListener('DOMContentLoaded', function () {
        var e2 = document.getElementById('clothFlag');
        if (e2) {
          try { mountCloth(e2); } catch (err2) {
            console.error('[cloth] falha ao montar banner (retry):', err2);
            e2.innerHTML = '<span style="color:#ff6b6b;padding:1rem;display:block">std0TH</span>';
          }
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();





