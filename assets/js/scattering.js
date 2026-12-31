// =============================================================
// scattering.js — animations for /scattering/
// Each frame draws a shape, then calculates its pattern: the squared
// size of the shape's 2D Fourier transform, on a log scale.
// =============================================================

(function () {
  'use strict';

  // ----- Shape to pattern -----
  // This part knows nothing about the page or the scenes. It takes any
  // SIZE x SIZE image, so other shapes or drawings could use it too.

  var SIZE = 128;      // width of the shape image, in pixels
  var REACH = 96;      // the pattern runs from -REACH to REACH in each direction
  var WIDTH = 2 * REACH + 1;
  var PERIOD = 512;    // one pattern pixel is 1/PERIOD cycles per shape pixel
  var DECADES = 5;     // the darkest color is 10^-5 of the brightest point

  // cos and sin of 2 pi q x / PERIOD, for q from 0 to REACH and every pixel x
  var cosTable = new Float32Array((REACH + 1) * SIZE);
  var sinTable = new Float32Array((REACH + 1) * SIZE);
  for (var q = 0; q <= REACH; q++) {
    for (var x = 0; x < SIZE; x++) {
      var angle = 2 * Math.PI * q * (x - (SIZE - 1) / 2) / PERIOD;
      cosTable[q * SIZE + x] = Math.cos(angle);
      sinTable[q * SIZE + x] = Math.sin(angle);
    }
  }

  // image: SIZE * SIZE densities, row by row. Returns WIDTH * WIDTH values
  // from 0 (dark) to 1 (the center). A direct sum is fast enough at this
  // size, done along rows and then columns.
  function patternOf(image) {
    var rows = [];
    var total = 0;
    for (var y = 0; y < SIZE; y++) {
      var line = image.subarray(y * SIZE, (y + 1) * SIZE);
      var first = 0;
      var last = SIZE - 1;
      while (first < SIZE && !line[first]) first++;
      while (last > first && !line[last]) last--;
      if (first === SIZE) continue; // nothing in this row
      var re = new Float32Array(REACH + 1);
      var im = new Float32Array(REACH + 1);
      for (var qx = 0; qx <= REACH; qx++) {
        var a = 0;
        var b = 0;
        for (var i = first; i <= last; i++) {
          a += line[i] * cosTable[qx * SIZE + i];
          b += line[i] * sinTable[qx * SIZE + i];
        }
        re[qx] = a;
        im[qx] = b;
      }
      total += re[0];
      rows.push({ y: y, re: re, im: im });
    }

    var pattern = new Float32Array(WIDTH * WIDTH);
    if (!total) return pattern;

    function store(px, py, re, im) {
      var level = 1 + Math.log10((re * re + im * im) / (total * total) + 1e-12) / DECADES;
      level = Math.max(0, level);
      // Opposite points always match, so each result fills two pixels
      pattern[(REACH + py) * WIDTH + REACH + px] = level;
      pattern[(REACH - py) * WIDTH + REACH - px] = level;
    }

    for (var qy = 0; qy <= REACH; qy++) {
      for (var k = 0; k <= REACH; k++) {
        var cc = 0, ss = 0, cs = 0, sc = 0;
        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          var c = cosTable[qy * SIZE + row.y];
          var s = sinTable[qy * SIZE + row.y];
          cc += row.re[k] * c;
          ss += row.im[k] * s;
          cs += row.re[k] * s;
          sc += row.im[k] * c;
        }
        store(k, qy, cc - ss, cs + sc);
        store(k, -qy, cc + ss, sc - cs);
      }
    }
    return pattern;
  }

  // ----- Shapes -----
  // Each function adds to the current canvas path. Units are shape pixels,
  // with (0, 0) in the middle.

  function ellipse(ctx, x, y, radiusX, radiusY) {
    ctx.moveTo(x + radiusX, y);
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, 2 * Math.PI);
  }

  function circle(ctx, x, y, radius) { ellipse(ctx, x, y, radius, radius); }

  function rectangle(ctx, width, height, turn) {
    var c = Math.cos(turn);
    var s = Math.sin(turn);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (corner, i) {
      var x = corner[0] * width / 2;
      var y = corner[1] * height / 2;
      ctx[i ? 'lineTo' : 'moveTo'](x * c - y * s, x * s + y * c);
    });
    ctx.closePath();
  }

  // A circle when sharpness is 0, a triangle of the same area when it is 1
  function roundTriangle(ctx, radius, sharpness) {
    var third = 2 * Math.PI / 3;
    var inner = radius * Math.sqrt(Math.PI / (3 * Math.sqrt(3)));
    for (var i = 0; i < 120; i++) {
      var angle = i / 120 * 2 * Math.PI;
      var fromEdge = angle % third - third / 2; // corners at multiples of a third
      var r = radius + (inner / Math.cos(fromEdge) - radius) * sharpness;
      ctx[i ? 'lineTo' : 'moveTo'](r * Math.sin(angle), -r * Math.cos(angle));
    }
    ctx.closePath();
  }

  function lattice(perSide, spacing, place) {
    var middle = (perSide - 1) / 2;
    for (var i = 0; i < perSide * perSide; i++) {
      place((i % perSide - middle) * spacing, (Math.floor(i / perSide) - middle) * spacing, i);
    }
  }

  // Repeatable scatter from -1 to 1, so every loop looks the same
  function scatter(i) {
    var v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
    return 2 * (v - Math.floor(v)) - 1;
  }

  // ----- Scenes -----
  // t runs from 0 to 1 during a scene.

  function mix(from, to, t) { return from + (to - from) * t; }

  var SCENES = {
    shapes: [
      { caption: 'A circle makes rings. As it shrinks, the rings spread out.',
        draw: function (ctx, t) { circle(ctx, 0, 0, mix(32, 11, t)); } },
      { caption: 'A square makes a cross, which turns with the square.',
        draw: function (ctx, t) { rectangle(ctx, 40, 40, t * Math.PI / 2); } },
      { caption: 'As a circle sharpens into a triangle, its rings become a six-pointed star.',
        draw: function (ctx, t) { roundTriangle(ctx, 24, t); } },
      { caption: 'A slit makes a stripe. As the slit narrows, the stripe gets longer.',
        draw: function (ctx, t) { rectangle(ctx, mix(28, 5, t), 90, 0); } },
      { caption: 'Two circles add stripes across the rings. Moving them apart brings the stripes closer together.',
        draw: function (ctx, t) {
          var x = mix(11, 44, t);
          circle(ctx, -x, 0, 9);
          circle(ctx, x, 0, 9);
        } },
      { caption: 'One dot makes a blur. Adding more dots in a grid sharpens it into spots.',
        draw: function (ctx, t) {
          lattice(7, 16, function (x, y) {
            // The grid grows outward, one ring of dots at a time
            var ring = Math.max(Math.abs(x), Math.abs(y)) / 16;
            var size = ring === 0 ? 1 : Math.min(1, Math.max(0, 3 * t - ring + 1));
            if (size > 0) circle(ctx, x, y, 3.5 * size);
          });
        } }
    ],
    crystal: [
      { caption: 'Scattered copies make a speckled blur. Lined up in a crystal, they make sharp spots.',
        draw: function (ctx, t) {
          lattice(7, 16, function (x, y, i) {
            var away = 11 * (1 - t);
            circle(ctx, x + away * scatter(i), y + away * scatter(i + 100), 4);
          });
        } },
      { caption: 'Moving the copies further apart brings the spots closer together.',
        draw: function (ctx, t) {
          lattice(7, mix(10, 17, t), function (x, y) { circle(ctx, x, y, 4); });
        } },
      { caption: 'Changing the shape leaves the spots in place, but changes how bright each one is. Tall copies fade the spots above and below.',
        draw: function (ctx, t) {
          lattice(7, 16, function (x, y) { ellipse(ctx, x, y, mix(4.5, 2.5, t), mix(4.5, 7, t)); });
        } }
    ]
  };

  // ----- Colors -----
  // Dark violet to pale lavender, the same in light and dark mode

  var STOPS = [[23, 13, 42], [58, 33, 104], [107, 74, 168], [178, 150, 232], [250, 247, 255]];
  var COLORS = [];
  for (var n = 0; n < 256; n++) {
    var at = n / 255 * (STOPS.length - 1);
    var stop = Math.min(STOPS.length - 2, Math.floor(at));
    COLORS.push(STOPS[stop].map(function (value, j) {
      return mix(value, STOPS[stop + 1][j], at - stop);
    }));
  }

  // ----- Player -----

  var SCENE_SECONDS = 5;
  var FRAME_MS = 1000 / 30;

  // Hold still at the start and end of a scene so each can be seen
  function progress(seconds) {
    var t = Math.min(1, Math.max(0, (seconds - 0.8) / 3.2));
    return t * t * (3 - 2 * t);
  }

  function start(root) {
    var scenes = SCENES[root.getAttribute('data-scenes')];
    var shapeCanvas = root.querySelector('.scattering-shape');
    var shapeCtx = shapeCanvas.getContext('2d');
    var patternCtx = root.querySelector('.scattering-pattern').getContext('2d');
    var caption = root.querySelector('.scattering-caption');
    var button = root.querySelector('button');

    var small = document.createElement('canvas'); // the image the pattern is calculated from
    small.width = small.height = SIZE;
    var smallCtx = small.getContext('2d', { willReadFrequently: true });
    var image = new Float32Array(SIZE * SIZE);
    var pixels = patternCtx.createImageData(WIDTH, WIDTH);

    var time = 0; // seconds into the loop
    var last = null;
    var frame = null;
    var visible = false;
    var playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function paint(ctx, scene, t) {
      var scale = ctx.canvas.width / SIZE;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.width);
      ctx.setTransform(scale, 0, 0, scale, ctx.canvas.width / 2, ctx.canvas.width / 2);
      ctx.fillStyle = '#cdb8f3';
      ctx.beginPath();
      scene.draw(ctx, t);
      ctx.fill();
    }

    function show() {
      var scene = scenes[Math.floor(time / SCENE_SECONDS)];
      var t = progress(time % SCENE_SECONDS);
      if (caption.textContent !== scene.caption) caption.textContent = scene.caption;
      paint(shapeCtx, scene, t);
      paint(smallCtx, scene, t);

      var rgba = smallCtx.getImageData(0, 0, SIZE, SIZE).data;
      for (var i = 0; i < image.length; i++) image[i] = rgba[4 * i + 3] / 255;
      var pattern = patternOf(image);
      for (var p = 0; p < pattern.length; p++) {
        var color = COLORS[Math.round(pattern[p] * 255)];
        pixels.data[4 * p] = color[0];
        pixels.data[4 * p + 1] = color[1];
        pixels.data[4 * p + 2] = color[2];
        pixels.data[4 * p + 3] = 255;
      }
      patternCtx.putImageData(pixels, 0, 0);
    }

    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (last !== null && now - last < FRAME_MS - 4) return;
      if (last !== null) time = (time + Math.min(now - last, 100) / 1000) % (scenes.length * SCENE_SECONDS);
      last = now;
      show();
    }

    // Run only while playing and on screen
    function update() {
      button.textContent = playing ? 'Pause' : 'Play';
      if (playing && visible && frame === null) {
        last = null;
        frame = requestAnimationFrame(tick);
      } else if (!(playing && visible) && frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    }

    button.addEventListener('click', function () {
      playing = !playing;
      update();
    });
    new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    }).observe(root);

    show();
    update();
  }

  document.querySelectorAll('.scattering').forEach(start);
})();
