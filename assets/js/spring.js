/* spring.js — the kit's motion binding.
 *
 * One shared ticker. Spring physics. Transform and opacity only.
 * Primitives follow the AI Design Vault contract by name and props:
 *   Inview(el, {from,to,config,mode,delayIn,delayOut,disableOnMobile})
 *   SpringTrigger(el, {from,to,start,end,mode})
 *   Hover(el, {from,to,config})
 *   Handle(el, {from,to})  -> returns swap(fn)
 *
 * Deviation recorded in docs/motion-binding.md: no animation library is used.
 * A vanilla binding is ~4KB against ~40KB for a library, and this kit ships
 * single-file pages on a 300KB / 1.5s mobile budget.
 *
 * Reduced motion jumps straight to the end state. Hover is off on touch.
 * Content is never hidden by this file: it only animates what is already there.
 */
(function (global) {
  'use strict';

  var reduced = global.matchMedia('(prefers-reduced-motion: reduce)');
  var touch = global.matchMedia('(hover: none), (pointer: coarse)');
  var mobile = global.matchMedia('(max-width: 47.99rem)');

  /* ---- shared ticker: one requestAnimationFrame for the whole page ---- */
  var subs = [];
  var frame = null;
  var lastTime = 0;

  function loop(t) {
    var dt = Math.min(34, lastTime ? t - lastTime : 16);
    lastTime = t;
    for (var i = subs.length - 1; i >= 0; i--) {
      if (subs[i](dt) === false) subs.splice(i, 1);
    }
    if (subs.length) {
      frame = global.requestAnimationFrame(loop);
    } else {
      frame = null;
      lastTime = 0;
    }
  }

  function subscribe(fn) {
    subs.push(fn);
    if (!frame) frame = global.requestAnimationFrame(loop);
    return function () {
      var i = subs.indexOf(fn);
      if (i >= 0) subs.splice(i, 1);
    };
  }

  /* ---- spring integrator: retargetable mid-flight ---- */
  function makeSpring(start, tension, friction) {
    var v = start, target = start, vel = 0;
    var k = tension || 170, c = friction || 26;
    return {
      set: function (n) { target = n; },
      get: function () { return v; },
      step: function (dt) {
        var s = dt / 1000;
        vel += ((target - v) * k - vel * c) * s;
        v += vel * s;
        if (Math.abs(target - v) < 0.0015 && Math.abs(vel) < 0.0015) {
          v = target;
          vel = 0;
          return false;
        }
        return true;
      }
    };
  }

  function numbers(state) {
    var out = {};
    for (var k in state) {
      if (typeof state[k] === 'number') out[k] = state[k];
    }
    return out;
  }

  function apply(el, s) {
    var parts = [];
    if (s.x) parts.push('translateX(' + s.x.toFixed(2) + 'px)');
    if (s.y) parts.push('translateY(' + s.y.toFixed(2) + 'px)');
    if (typeof s.scale === 'number') parts.push('scale(' + s.scale.toFixed(3) + ')');
    if (s.rotate) parts.push('rotate(' + s.rotate.toFixed(2) + 'deg)');
    el.style.transform = parts.join(' ') || '';
    if (typeof s.opacity === 'number') el.style.opacity = s.opacity.toFixed(3);
  }

  /* Animate el from its current rendered state to `to`. Returns a stop fn. */
  function run(el, to, config, delay) {
    var target = numbers(to);
    var springs = {};
    var current = {};
    var unsubscribe = null;
    var started = false;

    function begin() {
      for (var k in target) {
        current[k] = typeof el.__springState === 'object' && el.__springState[k] !== undefined
          ? el.__springState[k]
          : target[k];
        springs[k] = makeSpring(current[k], config && config.tension, config && config.friction);
        springs[k].set(target[k]);
      }
      el.style.willChange = 'transform, opacity';
      unsubscribe = subscribe(function (dt) {
        var moving = false;
        for (var k in springs) {
          if (springs[k].step(dt)) moving = true;
          current[k] = springs[k].get();
        }
        el.__springState = current;
        apply(el, current);
        if (!moving) {
          el.style.willChange = '';
          if (unsubscribe) unsubscribe();
          return false;
        }
        return true;
      });
    }

    var timer = delay ? global.setTimeout(begin, delay) : (begin(), null);
    return function stop() {
      if (timer) global.clearTimeout(timer);
      if (unsubscribe) unsubscribe();
    };
  }

  /* ---- Inview: fade/slide in when the element enters the viewport ---- */
  function Inview(el, opts) {
    opts = opts || {};
    var from = opts.from || { y: 24, opacity: 0 };
    var to = opts.to || { y: 0, opacity: 1 };
    if (reduced.matches || (opts.disableOnMobile && mobile.matches)) {
      el.__springState = numbers(to);
      apply(el, numbers(to));
      return { stop: function () {} };
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(el, to, opts.config, opts.delayIn || 0);
          if (opts.mode !== 'always') io.unobserve(el);
        } else if (opts.mode === 'always') {
          run(el, from, opts.config, opts.delayOut || 0);
        }
      });
    }, { threshold: opts.threshold || 0.18, rootMargin: opts.rootMargin || '0px 0px -8% 0px' });
    io.observe(el);
    return { stop: function () { io.disconnect(); } };
  }

  /* ---- SpringTrigger: scroll progress across a range ---- */
  function SpringTrigger(el, opts) {
    opts = opts || {};
    var from = opts.from || { y: 40 };
    var to = opts.to || { y: -40 };
    var mode = opts.mode || 'scrub';
    if (reduced.matches) {
      el.__springState = numbers(to);
      apply(el, numbers(to));
      return { stop: function () {} };
    }
    var keys = Object.keys(numbers(from));
    var springs = {};
    var current = {};
    keys.forEach(function (k) {
      springs[k] = makeSpring(from[k], opts.config && opts.config.tension, opts.config && opts.config.friction);
      current[k] = from[k];
    });
    var progress = 0;
    var stop = subscribe(function () {
      var r = el.getBoundingClientRect();
      var vh = global.innerHeight;
      var start = opts.start === undefined ? vh : opts.start;
      var end = opts.end === undefined ? -r.height : opts.end;
      var p = (start - r.top) / (start - end);
      p = Math.max(0, Math.min(1, p));
      progress = p;
      var moving = false;
      keys.forEach(function (k) {
        var value = mode === 'toggle'
          ? (p > 0.5 ? to[k] : from[k])
          : from[k] + (to[k] - from[k]) * p;
        springs[k].set(value);
        if (springs[k].step(16)) moving = true;
        current[k] = springs[k].get();
      });
      el.__springState = current;
      apply(el, current);
      return true;
    });
    return { stop: stop, progress: function () { return progress; } };
  }

  /* ---- Hover: pointer enter/leave, off on touch ---- */
  function Hover(el, opts) {
    opts = opts || {};
    var from = opts.from || { y: 0 };
    var to = opts.to || { y: -4 };
    if (reduced.matches || touch.matches) {
      return { stop: function () {} };
    }
    var enter = function () { run(el, to, opts.config, 0); };
    var leave = function () { run(el, from, opts.config, 0); };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('focusin', enter);
    el.addEventListener('focusout', leave);
    return {
      stop: function () {
        el.removeEventListener('pointerenter', enter);
        el.removeEventListener('pointerleave', leave);
        el.removeEventListener('focusin', enter);
        el.removeEventListener('focusout', leave);
      }
    };
  }

  /* ---- Handle: smooth enter/exit around a content swap ---- */
  function Handle(el, opts) {
    opts = opts || {};
    var out = opts.from || { opacity: 0, y: -6 };
    var back = opts.to || { opacity: 1, y: 0 };
    return function swap(fn) {
      if (reduced.matches) {
        if (typeof fn === 'function') fn();
        el.__springState = numbers(back);
        apply(el, numbers(back));
        return;
      }
      run(el, out, opts.config, 0);
      global.setTimeout(function () {
        if (typeof fn === 'function') fn();
        run(el, back, opts.config, 0);
      }, 180);
    };
  }


  /* ---- Pointer: pointer-driven spring for one property (extension) ---- */
  function Pointer(scope, el, opts) {
    opts = opts || {};
    var prop = opts.prop || 'rotate';
    var min = opts.min === undefined ? -7 : opts.min;
    var max = opts.max === undefined ? 7 : opts.max;
    if (reduced.matches || touch.matches || mobile.matches) return { stop: function () {} };
    var config = opts.config || { tension: 120, friction: 18 };
    var sp = makeSpring(0, config.tension, config.friction);
    var unsubscribe = null;
    function pump() {
      if (unsubscribe) return;
      unsubscribe = subscribe(function (dt) {
        var moving = sp.step(dt);
        var state = {};
        state[prop] = sp.get();
        el.__springState = state;
        apply(el, state);
        if (!moving) { unsubscribe = null; return false; }
        return true;
      });
    }
    function onMove(e) {
      var r = scope.getBoundingClientRect();
      var p = (e.clientX - r.left) / r.width - 0.5;
      sp.set(Math.max(min, Math.min(max, p * 2 * max)));
      pump();
    }
    function onLeave() { sp.set(0); pump(); }
    scope.addEventListener('pointermove', onMove);
    scope.addEventListener('pointerleave', onLeave);
    return {
      stop: function () {
        scope.removeEventListener('pointermove', onMove);
        scope.removeEventListener('pointerleave', onLeave);
        if (unsubscribe) unsubscribe();
      }
    };
  }

  /* ---- Marquee: continuous strip driven by the shared ticker ---- */
  function Marquee(el, opts) {
    opts = opts || {};
    var speed = opts.speed || 40;            /* px per second */
    var dir = opts.direction === 'rtl' ? 1 : -1;
    if (reduced.matches) return { stop: function () {} };
    var offset = 0;
    var width = el.scrollWidth / 2 || 1;
    return {
      stop: subscribe(function (dt) {
        offset += dir * speed * (dt / 1000);
        if (offset <= -width) offset += width;
        if (offset >= 0) offset -= width;
        el.style.transform = 'translateX(' + offset.toFixed(1) + 'px)';
        return true;
      })
    };
  }


  global.SpringKit = {
    Inview: Inview,
    SpringTrigger: SpringTrigger,
    Hover: Hover,
    Handle: Handle,
    Pointer: Pointer,
    Marquee: Marquee,
    subscribe: subscribe,
    reduced: reduced,
    mobile: mobile
  };

  document.dispatchEvent(new Event('spring:ready'));
})(window);
