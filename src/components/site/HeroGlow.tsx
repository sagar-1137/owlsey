"use client";

import React, { useEffect, useRef } from "react";

/**
 * Ambient light behind every hero: three soft glows drift over a dark base,
 * gently warped by noise, with a static grain and a vignette. Colours come
 * from the page accent (`--glow-base`, `--glow-a/b/c` on `.site`), so each
 * page's hero carries its own logo colour.
 *
 * Cost: one small WebGL1 shader (no library), drawn at half resolution and
 * ~30 fps, only while on screen and the tab is visible. Reduced motion gets a
 * single still frame. Without WebGL the CSS gradient underneath stays.
 */

const VERT = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";

const FRAG = `precision mediump float;
varying vec2 v;
uniform vec2 uRes;uniform float uTime;
uniform vec3 uBase,uA,uB,uC;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*noise(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return s;}
float glow(vec2 w,vec2 c,float r,float asp){vec2 d=(w-c)*vec2(asp,1.);return exp(-dot(d,d)/(r*r));}
void main(){
  float asp=uRes.x/uRes.y,t=uTime;
  vec2 q=vec2(fbm(v*1.6+vec2(0.,t*.05)),fbm(v*1.6+vec2(5.2,-t*.04)));
  vec2 w=v+(q-.5)*.32;
  vec3 col=uBase;
  col=mix(col,uA,glow(w,vec2(.76+.08*sin(t*.11),.24+.07*cos(t*.13)),.42,asp)*.95);
  col=mix(col,uB,glow(w,vec2(.97+.05*sin(t*.09+1.),.78+.08*sin(t*.07)),.26,asp)*.62);
  col=mix(col,uC,glow(w,vec2(.46+.1*cos(t*.08+2.),1.08+.05*sin(t*.12)),.28,asp)*.5);
  col*=mix(.74,1.,smoothstep(.05,.8,v.x));
  col*=1.-.32*smoothstep(.45,1.1,length((v-.5)*vec2(1.1,1.)));
  col+=(hash(gl_FragCoord.xy)-.5)*.035;
  gl_FragColor=vec4(col,1.);
}`;

const SCALE = 0.5;
const MAX_WIDTH = 960;
const FRAME_MS = 1000 / 30;

const rgb = (value: string): [number, number, number] => {
  const hex = value.trim().replace("#", "");
  const n = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
  return Number.isFinite(n) ? [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] : [0, 0, 0];
};

export const HeroGlow: React.FC<{ seed?: number }> = ({ seed = 8 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: false });
    if (!gl) return;

    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uRes = u("uRes");
    const uTime = u("uTime");
    const style = getComputedStyle(canvas);
    (["uBase", "uA", "uB", "uC"] as const).forEach((name, i) => {
      const token = ["--glow-base", "--glow-a", "--glow-b", "--glow-c"][i];
      gl.uniform3fv(u(name), rgb(style.getPropertyValue(token) || "#000"));
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let raf = 0;
    let last = 0;
    // Seconds into the drift: each page starts from its own arrangement of the
    // lights, so no two heroes look alike (and reduced motion keeps that frame).
    let time = seed;
    let shown = false;
    let slow = 0;

    const resize = () => {
      const w = Math.max(2, Math.min(MAX_WIDTH, Math.round(canvas.clientWidth * SCALE)));
      const h = Math.max(2, Math.round((canvas.clientHeight / Math.max(canvas.clientWidth, 1)) * w));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const draw = () => {
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!shown) {
        shown = true;
        canvas.classList.add("is-on");
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - last >= FRAME_MS) {
        // A device that cannot keep ~15 fps keeps the still frame instead.
        slow = last && now - last > 70 ? slow + 1 : 0;
        if (slow > 4) return;
        time += last ? Math.min(0.1, (now - last) / 1000) * 0.6 : 0;
        last = now;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    resize();
    // Start once the page has loaded and the main thread is idle, so the
    // shader compile never competes with the hero text or hydration.
    let idle = 0;
    const begin = () => {
      draw();
      start();
    };
    const schedule = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(begin, { timeout: 2500 })
        : window.setTimeout(begin, 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);
    const onLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(raf);
      raf = 0;
      canvas.classList.remove("is-on");
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      window.removeEventListener("load", schedule);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [seed]);

  return <canvas ref={canvasRef} className="s-hero-glow" aria-hidden="true" />;
};
