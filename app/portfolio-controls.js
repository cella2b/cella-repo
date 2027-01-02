"use client"

import { useEffect } from "react"

export function PortfolioControls() {
  useEffect(attachControls, [])
  return null
}

function attachControls() {
  const disposers = [];
  let observer;
  let mounted = true;
  function listen(target, event, handler, options) {
    target.addEventListener(event, handler, options);
    disposers.push(() => target.removeEventListener(event, handler, options));
  }
  const root = document.getElementById("cella-studio");
  const q = s => root.querySelector(s);
  const all = s => Array.from(root.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hero = q(".cl-hero");
  const movie = q(".cl-film");
  const sources = all(".cl-film source");
  const control = q(".cl-control");
  const clock = q(".cl-clock");
  const progress = q(".cl-timer span");
  const pauseGlyph = q(".cl-stop");
  const playGlyph = q(".cl-start");
  let wanted = !reduce.matches;
  let running = false;
  let switched = false;
  let pending = 0;
  let run = 0;
  let frame = null;
  movie.muted = true;
  movie.defaultMuted = true;
  movie.loop = true;
  movie.playsInline = true;
  function stamp(seconds) {
    return "0:" + String(Math.floor(Math.max(0,seconds))).padStart(2,"0");
  }
  function time() {
    if (!running || !Number.isFinite(movie.duration) || movie.duration <= 0) return;
    const label = stamp(movie.currentTime) + " / " + stamp(movie.duration);
    if (clock.textContent !== label) clock.textContent = label;
    progress.style.transform = "scaleX(" + Math.max(0,Math.min(1,movie.currentTime/movie.duration)) + ")";
  }
  function draw() {
    time();
    if (running) frame = requestAnimationFrame(draw);
  }
  function showPlaying(isPlaying) {
    clearTimeout(pending);
    pending = 0;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    running = isPlaying;
    playGlyph.hidden = isPlaying;
    pauseGlyph.hidden = !isPlaying;
    control.classList.toggle("cl-awaiting",!isPlaying);
    control.setAttribute("aria-label",isPlaying ? "Pause video" : "Play video");
    if (isPlaying) {
      clock.textContent = "Pause";
      draw();
    } else clock.textContent = "Play video";
  }
  function alternate() {
    if (sources.length < 2 || switched || !wanted || document.hidden || movie.currentSrc === sources[1].src) {
      showPlaying(false);
      return;
    }
    switched = true;
    movie.src = sources[1].src;
    movie.load();
    play();
  }
  function ready() {
    if (!wanted || document.hidden) {
      movie.pause();
      return;
    }
    if (!movie.paused && !running) showPlaying(true);
  }
  function play() {
    if (document.hidden) return;
    wanted = true;
    const id = ++run;
    clearTimeout(pending);
    movie.muted = true;
    movie.playsInline = true;
    const onError = error => {
      if (id !== run || !wanted || document.hidden || running) return;
      if (error && error.name === "NotSupportedError" && !switched) alternate();
      else showPlaying(false);
    };
    pending = setTimeout(() => {
      if (id !== run || !wanted || document.hidden || running) return;
      if (movie.currentTime > 0 && !movie.paused) ready();
      else if (movie.error) alternate();
      else showPlaying(false);
    },2000);
    try {
      const task = movie.play();
      if (task && task.then) task.then(() => {
        if (id === run && movie.readyState >= 2) ready();
      }).catch(onError);
    } catch (error) { onError(error); }
  }
  function pause() {
    ++run;
    movie.autoplay = false;
    movie.pause();
    showPlaying(false);
  }
  listen(movie,"playing",ready);
  listen(movie,"timeupdate",() => {
    if (!running && movie.currentTime > 0 && !movie.paused) ready();
    time();
  });
  listen(movie,"pause",() => { if (movie.paused) showPlaying(false); });
  listen(movie,"error",alternate);
  listen(control,"click",() => {
    if (running && !movie.paused) {
      wanted = false;
      pause();
    } else {
      if (movie.error) movie.load();
      play();
    }
  });
  listen(hero,"click",event => {
    if (event.target === hero && !running && movie.paused) play();
  });
  listen(document,"visibilitychange",() => {
    if (document.hidden) pause();
    else if (wanted) play();
  });
  listen(window,"pageshow",() => {
    if (wanted && movie.paused && !pending && !document.hidden) play();
  });
  if (reduce.addEventListener) listen(reduce,"change",() => {
    if (reduce.matches) {
      wanted = false;
      pause();
    }
  });
  if (wanted) play();
  else pause();

  const info = q(".cl-info");
  const bio = q(".cl-about");
  function showBio(show) {
    bio.hidden = !show;
    hero.classList.toggle("cl-about-open",show);
    info.setAttribute("aria-expanded",String(show));
    q(".cl-info-text").textContent = show ? "Close" : "About me";
  }
  listen(info,"click",() => showBio(bio.hidden));
  for (const a of all(".cl-hero a")) listen(a,"click",() => {
    if (!bio.hidden) showBio(false);
  });

  // Copy and navigation are separate so a tap never leaves before the code is saved.
  const feedback = q(".cl-feedback");
  let feedbackTimer = 0;
  for (const coupon of all(".cl-coupon")) {
    const token = coupon.querySelector(".cl-token");
    const label = coupon.querySelector(".cl-clip span");
    let reset = 0;
    listen(coupon,"click",async () => {
      const value = token.textContent.trim();
      let copied = false;
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        // In-app browsers may disallow clipboard access. Leave the code selected for manual copy.
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(token);
        selection?.removeAllRanges();
        selection?.addRange(range);
        try { copied = document.execCommand("copy") === true; } catch {}
        if (copied) selection?.removeAllRanges();
      }
      clearTimeout(reset);
      clearTimeout(feedbackTimer);
      coupon.classList.toggle("cl-done",copied);
      label.textContent = copied ? "Copied" : "Copy";
      feedback.classList.toggle("cl-announcement",copied);
      feedback.textContent = copied ? value + " copied." : "Select " + value + " and choose Copy.";
      feedbackTimer = window.setTimeout(()=>{feedback.textContent = ""},copied ? 2600 : 12000);
      reset = window.setTimeout(()=>{
        coupon.classList.remove("cl-done");
        label.textContent = "Copy";
      },2600);
    });
  }

  const index = q(".cl-index");
  const links = all(".cl-link");
  const photos = all(".cl-window img");
  const angles = [-6,3,4,-4];
  let press = null;
  let suppressed = null;
  let vanish = 0;
  let active = -1;
  function preview(i) {
    clearTimeout(vanish);
    active = i;
    if (i >= 0) {
      const top = links[i].getBoundingClientRect().top - index.getBoundingClientRect().top;
      index.style.setProperty("--peek-top",top+"px");
      index.style.setProperty("--slope",angles[i]+"deg");
    }
    index.classList.toggle("cl-peek",i >= 0);
    links.forEach((a,k) => a.classList.toggle("cl-lit",k === i));
    photos.forEach((img,k) => img.classList.toggle("cl-current",k === Math.max(0,i)));
  }
  function release(event,cancelled) {
    if (!press || press.id !== event.pointerId) return;
    const saved = press;
    press = null;
    clearTimeout(saved.timer);
    if (saved.held || cancelled) {
      suppressed = saved.link;
      clearTimeout(vanish);
      if (!cancelled && saved.touch) vanish = setTimeout(() => preview(-1),1150);
      if (cancelled) preview(-1);
    }
  }
  links.forEach((a,i) => {
    listen(a,"pointerenter",event => {
      if (event.pointerType === "mouse" && !press) preview(i);
    });
    listen(a,"pointerleave",event => {
      if (event.pointerType !== "mouse") return;
      if (press && press.link === a) release(event,true);
      if (active === i) preview(-1);
    });
    listen(a,"focus",() => {
      if (!press && a.matches(":focus-visible")) preview(i);
    });
    listen(a,"blur",() => {
      if (!press && active === i) preview(-1);
    });
    listen(a,"pointerdown",event => {
      if (event.button !== 0 || !event.isPrimary) return;
      if (press) clearTimeout(press.timer);
      suppressed = null;
      clearTimeout(vanish);
      const touch = event.pointerType !== "mouse";
      if (touch && active >= 0) preview(-1);
      press = {id:event.pointerId,link:a,x:event.clientX,y:event.clientY,touch,held:false};
      press.timer = setTimeout(() => {
        if (press && press.link === a) {
          press.held = true;
          suppressed = a;
          preview(i);
        }
      },360);
    });
    listen(a,"pointermove",event => {
      if (!press || press.id !== event.pointerId || press.held) return;
      if (Math.hypot(event.clientX-press.x,event.clientY-press.y) > 11) release(event,true);
    });
    listen(a,"pointerup",event => release(event,false));
    listen(a,"pointercancel",event => release(event,true));
    listen(a,"contextmenu",event => {
      if ((press && press.touch) || (suppressed === a && event.pointerType === "touch")) event.preventDefault();
    });
    listen(a,"keydown",() => {suppressed=null;});
    listen(a,"click",event => {
      if (suppressed === a) {
        event.preventDefault();
        event.stopPropagation();
        suppressed = null;
      }
    },true);
  });
  listen(root,"keydown",event => {
    if (event.key === "Escape") {
      if (press) {
        clearTimeout(press.timer);
        suppressed = press.link;
        press = null;
      }
      preview(-1);
      if (!bio.hidden) {
        showBio(false);
        info.focus();
      }
    }
  });
  listen(window,"resize",() => {
    if (active >= 0 && !press) preview(-1);
  });
  const strip = q(".cl-strip");
  const rails = q(".cl-rails");
  const freeze = q(".cl-motion");
  const showBrands = q(".cl-view-all");
  const rows = all(".cl-conveyor").map((viewport,i) => {
    const track = viewport.querySelector(".cl-track");
    const duplicate = track.cloneNode(true);
    duplicate.removeAttribute("id");
    duplicate.setAttribute("aria-hidden","true");
    duplicate.querySelectorAll("a").forEach(a => {a.tabIndex=-1});
    viewport.appendChild(duplicate);
    return {viewport,track,duplicate,position:0,direction:i%2 ? -1 : 1};
  });
  let automatic = !reduce.matches, expanded = false, over = false, pressing = false;
  let pausedUntil = 0, inFrame = false, tick = 0, beltFrame = null;
  function motionUI(){
    freeze.setAttribute("aria-label", automatic ? "Pause brands" : "Play brands");
    freeze.hidden = expanded;
    q(".cl-moving").hidden = !automatic;
    q(".cl-still").hidden = automatic;
    showBrands.textContent = expanded ? "Show less" : "View all";
    showBrands.setAttribute("aria-expanded",String(expanded));
    strip.classList.toggle("cl-all",expanded);
    for(const row of rows) row.duplicate.hidden = expanded || (reduce.matches && !automatic);
    recheck();
  }
  function recheck(){
    if (!mounted) return;
    const shouldRun = automatic && !expanded && !over && !pressing && !document.hidden &&
      inFrame && !rails.contains(document.activeElement);
    if(!shouldRun){
      if(beltFrame !== null) cancelAnimationFrame(beltFrame);
      beltFrame = null;
    } else if (beltFrame === null) {
      tick = performance.now();
      for(const row of rows) row.position = row.viewport.scrollLeft;
      beltFrame = requestAnimationFrame(roll);
    }
  }
  function roll(now){
    const distance=Math.min(60,now-tick)*.036;
    tick=now;
    if(now >= pausedUntil){
      for(const row of rows){
        const width=row.track.offsetWidth;
        if(!width) continue;
        row.position=(row.position + row.direction*distance + width) % width;
        row.viewport.scrollLeft=Math.round(row.position);
      }
    } else {
      for(const row of rows) row.position = row.viewport.scrollLeft;
    }
    beltFrame=requestAnimationFrame(roll);
  }
  function playBrands(want){
    if(!want && reduce.matches){
      for(const {viewport,track} of rows){
        if(track.offsetWidth) viewport.scrollLeft %= track.offsetWidth;
      }
    }
    automatic = want;
    pausedUntil = 0;
    motionUI();
  }
  listen(freeze,"click",()=>playBrands(!automatic));
  listen(showBrands,"click",()=>{
    if(!expanded) for(const row of rows) row.saved = row.viewport.scrollLeft;
    expanded = !expanded;
    motionUI();
    if(!expanded) for(const row of rows){
      row.viewport.scrollLeft = row.saved || 0;
      row.position = row.viewport.scrollLeft;
    }
  });
  listen(reduce,"change",()=>{if(reduce.matches) playBrands(false)});
  listen(rails,"keydown",e=>{
    if(e.key==="Escape" && expanded){
      showBrands.click();
      showBrands.focus();
    }
  });
  listen(rails,"pointerenter",e=>{if(e.pointerType==="mouse"){over=true; recheck()}});
  listen(rails,"pointerleave",()=>{over=false;pressing=false;recheck()});
  listen(rails,"pointerdown",()=>{pressing=true;recheck()});
  function releaseRail(){pressing=false;pausedUntil=performance.now()+2500;recheck()}
  listen(rails,"pointerup",releaseRail);
  listen(rails,"pointercancel",releaseRail);
  listen(rails,"wheel",()=>{pausedUntil=performance.now()+2200},{passive:true});
  listen(rails,"focusin",e=>{
    recheck();
    if(!expanded && e.target.matches(":focus-visible")){
      e.target.scrollIntoView({block:"nearest",inline:"center",behavior:"instant"});
    }
  });
  listen(rails,"focusout",()=>queueMicrotask(recheck));
  listen(document,"visibilitychange",recheck);
  if("IntersectionObserver" in window){
    observer = new IntersectionObserver(([entry])=>{inFrame=entry.isIntersecting;recheck()});
    observer.observe(strip);
  }else inFrame=true;
  motionUI();
  const deck = q(".cl-deck");
  const reels = all(".cl-sample");
  let drag = null;
  let skipClick = false;
  function stepWidth() {
    return reels[1].getBoundingClientRect().left - reels[0].getBoundingClientRect().left;
  }
  function snapTo(left) {
    deck.scrollTo({left:left,behavior:reduce.matches ? "auto" : "smooth"});
  }
  function turn(direction) {
    const pos = deck.scrollLeft;
    const step = stepWidth();
    const end = deck.scrollWidth - deck.clientWidth;
    if (step <= 0) return;
    if (direction === 1) {
      snapTo(pos >= end - 2 ? 0 : Math.min(end,(Math.floor((pos + 2) / step) + 1) * step));
    } else {
      snapTo(pos <= 2 ? end : Math.max(0,(Math.ceil((pos - 2) / step) - 1) * step));
    }
  }
  listen(q(".cl-next"),"click",() => turn(1));
  listen(q(".cl-previous"),"click",() => turn(-1));
  listen(deck,"pointerdown",event => {
    skipClick = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag = {id:event.pointerId,start:deck.scrollLeft,x:event.clientX,moved:false};
  });
  listen(deck,"pointermove",event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = drag.x - event.clientX;
    if (!drag.moved && Math.abs(dx) < 5) return;
    if (!drag.moved) {
      drag.moved = true;
      deck.setPointerCapture(drag.id);
      deck.classList.add("cl-grabbing");
    }
    deck.scrollLeft = drag.start + dx;
  });
  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const old = drag;
    drag = null;
    if (!old.moved) return;
    const step = stepWidth();
    const left = deck.scrollLeft;
    const end = deck.scrollWidth - deck.clientWidth;
    deck.classList.remove("cl-grabbing");
    if (step > 0) {
      let target = Math.round(left / step) * step;
      if (Math.abs(left - end) < Math.abs(left - target)) target = end;
      if (Math.abs(target - old.start) < 3 && Math.abs(left - old.start) > step * .18) {
        target = Math.min(end,Math.max(0,target + Math.sign(left - old.start) * step));
      }
      snapTo(target);
    }
    skipClick = true;
    window.setTimeout(() => { skipClick = false; },0);
  }
  for (const name of ["pointerup","pointercancel","lostpointercapture"]) listen(deck,name,endDrag);
  listen(deck,"pointerleave",() => { if (drag && !drag.moved) drag = null; });
  listen(deck,"click",event => {
    if (skipClick) {
      event.preventDefault();
      event.stopPropagation();
    }
  },true);
  return () => {
    mounted = false;
    observer?.disconnect();
    for (const dispose of disposers) dispose();
    pause();
    if (beltFrame !== null) cancelAnimationFrame(beltFrame);
    for (const row of rows) row.duplicate.remove();
    clearTimeout(feedbackTimer);
    clearTimeout(vanish);
    if (press) clearTimeout(press.timer);
  };
}
