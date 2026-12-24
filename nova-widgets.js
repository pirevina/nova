/* Nova Etüt Salonu — Ortak Müzik Çalar (Nova Radyo) & Odak Sayacı / Kronometre */
(function(){
  function mountNovaWidgets(){
    if(document.getElementById('openTimerFab') || document.getElementById('openRadioFab')) return;

    var style = document.createElement('style');
    style.id = 'nova-widgets-style';
    style.textContent = "    /* ================= ODAK & DENEME SAYACI + YÜZEN RADYO İKONU ================= */\n    .fab-stack{position:fixed;right:max(18px, env(safe-area-inset-right,0px));bottom:max(18px, env(safe-area-inset-bottom,0px));z-index:45;display:flex;flex-direction:column;align-items:flex-end;gap:10px;}\n    .radio-fab{width:48px;height:48px;border-radius:999px;background:var(--fg);color:#FFFFFF;border:1px solid rgba(232,184,57,.45);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 26px rgba(11,27,54,.24);transition:transform .18s ease,background .18s ease,border-color .18s ease;position:relative;}\n    .radio-fab:hover{transform:translateY(-2px);background:var(--teal);border-color:var(--teal);}\n    .radio-fab.open{background:var(--terracotta);border-color:var(--terracotta);}\n    .radio-fab.playing{border-color:var(--mustard);box-shadow:0 0 0 3px rgba(232,184,57,.22), 0 10px 26px rgba(11,27,54,.28);}\n    .radio-fab .eq-bars{display:none;align-items:flex-end;gap:2.5px;height:15px;}\n    .radio-fab .eq-bars i{display:block;width:2.5px;background:var(--mustard);border-radius:2px;animation:eqBounce .9s ease-in-out infinite;}\n    .radio-fab .eq-bars i:nth-child(1){height:7px;animation-delay:0s;}\n    .radio-fab .eq-bars i:nth-child(2){height:14px;animation-delay:.18s;}\n    .radio-fab .eq-bars i:nth-child(3){height:9px;animation-delay:.36s;}\n    .radio-fab.playing .radio-fab-icon{display:none;}\n    .radio-fab.playing .eq-bars{display:inline-flex;}\n    @keyframes eqBounce{0%,100%{transform:scaleY(.45);}50%{transform:scaleY(1);}}\n\n    .timer-fab{width:48px;height:48px;padding:0;border-radius:999px;background:var(--fg);color:#FFFFFF;border:1px solid rgba(232,184,57,.45);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 26px rgba(11,27,54,.24);transition:transform .18s ease,background .18s ease,border-color .18s ease;}\n    .timer-fab:hover{transform:translateY(-2px);background:var(--terracotta);border-color:var(--terracotta);}\n    .timer-fab svg{flex-shrink:0;opacity:.94;}\n\n    /* Setup Overlay — Single-Screen Fit on All Devices (Atelier Palette) */\n    .tm-overlay{position:fixed;inset:0;z-index:115;background:rgba(11,27,54,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:16px;}\n    .tm-overlay.open{display:flex;}\n    .tm-card{width:min(430px,100%);max-width:100%;height:min(700px,94svh);background:var(--bg-raised);color:var(--fg);border:1px solid var(--line);border-radius:20px;padding:22px 24px 24px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 30px 80px rgba(11,27,54,.38);overflow:hidden;}\n    .tm-card > *, .tm-stage > *{min-width:0;max-width:100%;}\n    @media (max-width:540px){\n      .tm-overlay{padding:0;}\n      .tm-card{width:100vw;max-width:100vw;height:100svh;border-radius:0;border:none;padding:max(18px, env(safe-area-inset-top,0px)) 18px max(22px, env(safe-area-inset-bottom,0px));}\n    }\n\n    .tm-topbar{display:grid;grid-template-columns:36px minmax(0,1fr) 36px;align-items:center;gap:8px;flex-shrink:0;}\n    .tm-top-radio{display:inline-flex;align-items:center;justify-self:center;gap:6px;padding:5px 12px;border-radius:999px;border:1px solid var(--line);background:var(--bg);max-width:100%;min-width:0;}\n    .tm-tr-btn{background:transparent;border:none;color:var(--fg);width:24px;height:24px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;padding:0;transition:background .15s ease;}\n    .tm-tr-btn:hover{background:color-mix(in srgb, var(--fg) 10%, transparent);}\n    .tm-tr-title{font-size:.75rem;font-weight:600;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;}\n    .tm-icon-btn{width:36px;height:36px;border-radius:999px;border:none;background:transparent;color:var(--fg);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:background .15s ease,color .15s ease;}\n    .tm-icon-btn:hover{background:color-mix(in srgb, var(--fg) 10%, transparent);}\n    .tm-top-title{text-align:center;font-family:var(--font-display);font-size:.76rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--mustard);}\n\n    .tm-modes{display:flex;justify-content:center;gap:24px;border-bottom:1px solid var(--line);flex-shrink:0;margin-top:6px;}\n    .tm-mode-btn{background:transparent;border:none;color:var(--muted);padding:8px 4px 10px;font-family:var(--font-display);font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;position:relative;transition:color .18s ease;}\n    .tm-mode-btn.active{color:var(--fg);}\n    .tm-mode-btn.active::after{content:\"\";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--terracotta);}\n\n    /* Direct Numeric Entry + Drum Wheel Picker */\n    .tm-picker-wrap{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;}\n    .tm-wheel-headers{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;padding-bottom:8px;font-size:.66rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);}\n    .tm-direct-row{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:center;gap:8px;padding:0 10px 10px;border-bottom:1px solid var(--line);margin-bottom:4px;}\n    .tm-num-in{width:100%;padding:7px 4px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--fg);font-family:var(--font-display);font-size:1.3rem;font-weight:700;text-align:center;font-variant-numeric:tabular-nums;outline:none;transition:border-color .15s ease,box-shadow .15s ease;}\n    .tm-num-in:focus{border-color:var(--teal);box-shadow:0 0 0 2px color-mix(in srgb, var(--teal) 20%, transparent);}\n    .tm-num-in::-webkit-outer-spin-button,.tm-num-in::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}\n    .tm-num-in[type=number]{-moz-appearance:textfield;}\n    .tm-colon{font-family:var(--font-display);font-size:1.25rem;font-weight:700;color:var(--muted);}\n    .tm-wheels{position:relative;display:grid;grid-template-columns:repeat(3,1fr);height:168px;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.22) 20%,#000 40%,#000 60%,rgba(0,0,0,.22) 80%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.22) 20%,#000 40%,#000 60%,rgba(0,0,0,.22) 80%,transparent 100%);}\n    .tm-wheel{height:168px;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;-ms-overflow-style:none;padding-block:63px;}\n    .tm-wheel::-webkit-scrollbar{display:none;}\n    .tm-wheel-item{height:42px;display:flex;align-items:center;justify-content:center;scroll-snap-align:center;font-family:var(--font-display);font-size:1.4rem;font-weight:600;font-variant-numeric:tabular-nums;color:color-mix(in srgb, var(--fg) 30%, transparent);cursor:pointer;transition:color .15s ease,transform .15s ease;}\n    .tm-wheel-item.active{color:var(--fg);font-weight:700;transform:scale(1.06);}\n\n    .tm-sw-info{display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:210px;padding:0 16px;}\n    .tm-sw-info strong{font-family:var(--font-display);font-size:2.4rem;font-weight:700;letter-spacing:-0.02em;color:var(--fg);margin-bottom:8px;}\n    .tm-sw-info span{font-size:.86rem;color:var(--muted);max-width:30ch;}\n\n    /* Compact Single-Row Presets */\n    .tm-presets{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0 6px;flex-shrink:0;}\n    .tm-presets::-webkit-scrollbar{display:none;}\n    .tm-pre{border:1px solid var(--line);background:var(--bg);color:var(--muted);padding:5px 11px;border-radius:999px;font-size:.74rem;font-weight:600;white-space:nowrap;cursor:pointer;flex-shrink:0;transition:all .15s ease;}\n    .tm-pre.active, .tm-pre:hover{border-color:var(--teal);color:var(--teal-ink);background:var(--teal);}\n\n    .tm-meta-row{display:flex;flex-direction:column;align-items:center;gap:10px;flex-shrink:0;}\n    .tm-goal{width:100%;padding:8px 4px;font-size:14px;font-family:var(--font-body);background:transparent;color:var(--fg);border:none;border-bottom:1px solid var(--line);text-align:center;outline:none;transition:border-color .15s ease;}\n    .tm-goal::placeholder{color:color-mix(in srgb, var(--muted) 65%, transparent);}\n    .tm-goal:focus{border-bottom-color:var(--teal);}\n    .tm-alarm-btn{display:inline-flex;align-items:center;gap:7px;background:transparent;border:none;color:var(--muted);font-size:.82rem;font-weight:600;padding:4px 10px;cursor:pointer;transition:color .15s ease;}\n    .tm-alarm-btn.on{color:var(--teal);}\n\n    .tm-outline-btn{width:100%;padding:14px 24px;border-radius:999px;border:1.5px solid var(--gold);background:var(--gold);color:#0B1B36;font-family:var(--font-display);font-size:.86rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:opacity .18s ease,transform .15s ease;flex-shrink:0;}\n    .tm-outline-btn:hover{opacity:.92;}\n    .tm-outline-btn:active{transform:scale(.99);}\n\n    /* Fullscreen Focus Stage (Atelier Espresso Theme) */\n    .tm-stage{position:fixed;inset:0;width:100vw;max-width:100vw;z-index:130;background:var(--fg);color:#F2F6FC;display:none;flex-direction:column;justify-content:space-between;padding:max(18px, env(safe-area-inset-top,0px)) clamp(18px,4vw,36px) max(26px, env(safe-area-inset-bottom,0px));user-select:none;-webkit-user-select:none;overflow:hidden;}\n    .tm-stage .tm-topbar{grid-template-columns:1fr auto 1fr;}\n    .tm-stage .tm-topbar > :first-child{justify-self:start;}\n    .tm-stage .tm-topbar > :last-child{justify-self:end;}\n    .tm-close-pill{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid rgba(242,246,252,.35);background:rgba(242,246,252,.1);color:#FFFFFF;font-family:var(--font-body);font-size:.82rem;font-weight:700;cursor:pointer;white-space:nowrap;transition:background .15s ease,border-color .15s ease;}\n    .tm-close-pill:hover{background:var(--terracotta);border-color:var(--terracotta);}\n    .tm-stage .tm-icon-btn{color:rgba(242,246,252,.84);}\n    .tm-stage .tm-icon-btn:hover{background:rgba(242,246,252,.12);color:#FFFFFF;}\n    .tm-stage .tm-outline-btn{background:transparent;border-color:var(--mustard);color:#FFFFFF;}\n    .tm-stage .tm-outline-btn:hover{background:var(--mustard);color:var(--fg);}\n    .tm-stage.open{display:flex;}\n    .tm-stage-center{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;flex:1;min-height:0;padding:10px 0;}\n\n    /* Concentric Minimalist Clock Dial */\n    .tm-dial-rings{position:relative;width:clamp(140px,24vw,190px);height:clamp(140px,24vw,190px);display:flex;align-items:center;justify-content:center;margin-bottom:clamp(18px,3.5vh,30px);}\n    .tm-ring{position:absolute;border-radius:50%;border:1px solid rgba(232,184,57,.18);pointer-events:none;}\n    .tm-ring.r1{inset:0;background:radial-gradient(circle,rgba(232,184,57,.07) 0%,transparent 72%);}\n    .tm-ring.r2{inset:14%;}\n    .tm-ring.r3{inset:27%;background:rgba(232,184,57,.05);}\n    .tm-stage.running .tm-ring.r1{animation:dialBreath 4s ease-in-out infinite;}\n    @keyframes dialBreath{0%,100%{transform:scale(1);opacity:.7;}50%{transform:scale(1.04);opacity:1;}}\n\n    .tm-clock-svg{position:relative;z-index:2;width:50%;height:50%;color:var(--mustard);}\n    .tm-digits{font-family:var(--font-display);font-size:clamp(2.7rem,10vw,4.8rem);font-weight:700;line-height:1.05;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;color:#FFFFFF;margin:0 0 10px;}\n    .tm-stage-sub{font-size:clamp(.86rem,1.8vw,.98rem);color:rgba(242,246,252,.74);max-width:34ch;line-height:1.5;margin:0;}\n    .tm-stage-goal{font-size:.82rem;color:var(--mustard);margin-top:6px;min-height:1.2em;}\n    .tm-laps{margin-top:12px;max-height:76px;overflow-y:auto;width:min(300px,82vw);font-size:.78rem;color:rgba(242,246,252,.75);scrollbar-width:none;}\n    .tm-laps::-webkit-scrollbar{display:none;}\n    .tm-lap-row{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(242,246,252,.14);}\n\n    .tm-stage-foot{width:min(340px,100%);margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:14px;flex-shrink:0;}\n    .tm-sub-actions{display:flex;align-items:center;justify-content:center;gap:22px;}\n    .tm-text-btn{background:transparent;border:none;color:rgba(242,246,252,.62);font-family:var(--font-body);font-size:.85rem;font-weight:500;cursor:pointer;padding:4px 8px;transition:color .15s ease;}\n    .tm-text-btn:hover{color:#FFFFFF;}\n\n    /* Fullscreen Stage Music Pill */\n    .tm-stage-music{display:inline-flex;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;border:1px solid rgba(232,184,57,.3);background:rgba(242,246,252,.06);max-width:min(340px,92vw);}\n    .tm-sm-btn{background:transparent;border:none;color:#FFFFFF;width:28px;height:28px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:background .15s ease;}\n    .tm-sm-btn:hover{background:rgba(242,246,252,.14);}\n    .tm-sm-title{font-size:.78rem;color:rgba(242,246,252,.84);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;}\n\n    /* ================= NOVA ODAK SESLERİ (YANDAN AÇILAN TAM BOY SIDE DRAWER) ================= */\n    .radio-backdrop{position:fixed;inset:0;z-index:94;background:rgba(8,20,40,.52);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .26s ease;touch-action:none;}\n    .radio-backdrop.open{opacity:1;pointer-events:auto;}\n    .radio-drawer{position:fixed;top:0;right:0;bottom:0;height:100vh;height:100svh;z-index:95;width:min(410px, 86vw);max-width:100vw;background:var(--bg-raised);border-left:1px solid var(--fg);border-radius:16px 0 0 16px;box-shadow:-18px 0 56px rgba(11,27,54,.34);display:flex;flex-direction:column;overflow:hidden;transform:translateX(104%);pointer-events:none;transition:transform .3s cubic-bezier(.22,.61,.36,1);touch-action:pan-y;}\n    .radio-drawer.open{transform:translateX(0);pointer-events:auto;}\n    .radio-drawer.dragging{transition:none!important;}\n    .radio-drawer-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:max(16px, env(safe-area-inset-top,0px)) 18px 14px;background:var(--fg);color:#FFFFFF;flex-shrink:0;}\n    .radio-drawer-head-info{display:flex;flex-direction:column;gap:2px;min-width:0;}\n    .radio-drawer-head-info strong{font-family:var(--font-display);font-size:1rem;letter-spacing:.02em;}\n    .radio-drawer-head-info span{font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--mustard);font-weight:700;}\n    .radio-close{width:34px;height:34px;border-radius:999px;border:1px solid rgba(255,253,246,.24);background:transparent;color:#FFFFFF;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:1.2rem;line-height:1;flex-shrink:0;transition:background .15s ease;}\n    .radio-close:hover{background:rgba(255,255,255,.16);}\n\n    .radio-deck{background:var(--bg);padding:18px 18px 16px;display:flex;flex-direction:column;gap:14px;border-bottom:1px solid var(--line);flex-shrink:0;}\n    .radio-now{display:flex;align-items:center;gap:14px;}\n    .radio-disc{width:52px;height:52px;border-radius:50%;background:var(--fg);color:var(--mustard);display:flex;align-items:center;justify-content:center;flex-shrink:0;border:2px solid var(--line);position:relative;}\n    .radio-disc::after{content:\"\";width:10px;height:10px;border-radius:50%;background:var(--bg-raised);border:2px solid var(--mustard);}\n    .radio-disc.spinning{animation:discSpin 10s linear infinite;}\n    @keyframes discSpin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}\n    .radio-meta{min-width:0;flex:1;}\n    .radio-idx{font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--teal);font-weight:700;display:block;margin-bottom:2px;}\n    .radio-title{margin:0;font-family:var(--font-display);font-size:1.08rem;line-height:1.22;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n    .radio-sub{font-size:.8rem;color:var(--muted);}\n\n    .radio-prog-wrap{display:flex;flex-direction:column;gap:5px;}\n    .radio-seek{width:100%;accent-color:var(--terracotta);cursor:pointer;height:4px;}\n    .radio-times{display:flex;justify-content:space-between;font-size:.74rem;color:var(--muted);font-variant-numeric:tabular-nums;}\n\n    .radio-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;}\n    .radio-btns{display:flex;align-items:center;gap:7px;}\n    .r-btn{width:36px;height:36px;border-radius:999px;border:1px solid var(--line);background:var(--bg-raised);color:var(--fg);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s ease;}\n    .r-btn:hover{border-color:var(--fg);}\n    .r-btn.play{width:44px;height:44px;background:var(--terracotta);border-color:var(--terracotta);color:#FFFFFF;}\n    .r-btn.play:hover{opacity:.9;}\n    .r-btn.active{background:var(--teal);border-color:var(--teal);color:var(--teal-ink);}\n    .radio-vol{display:inline-flex;align-items:center;gap:6px;color:var(--muted);font-size:.76rem;}\n    .radio-vol input{width:76px;accent-color:var(--teal);cursor:pointer;}\n\n    .radio-list-panel{background:var(--bg-raised);display:flex;flex-direction:column;min-width:0;min-height:0;flex:1;}\n    .radio-list-head{padding:11px 18px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--muted);flex-shrink:0;}\n    .radio-list{flex:1;overflow-y:auto;min-height:150px;-webkit-overflow-scrolling:touch;}\n    .r-track{width:100%;background:transparent;border:none;border-bottom:1px solid var(--line);padding:11px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;color:var(--fg);font-size:.88rem;cursor:pointer;transition:background .12s ease;}\n    .r-track:last-child{border-bottom:none;}\n    .r-track:hover{background:var(--bg);}\n    .r-track.active{background:var(--fg);color:#FFFFFF;}\n    .r-track .rt-left{display:flex;align-items:center;gap:10px;min-width:0;flex:1;}\n    .r-track .rt-num{font-size:.72rem;opacity:.6;font-variant-numeric:tabular-nums;width:20px;flex-shrink:0;}\n    .r-track .rt-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;}\n    .r-track .rt-dur{font-size:.74rem;opacity:.68;font-variant-numeric:tabular-nums;flex-shrink:0;}\n    .radio-credit{font-size:.74rem;color:var(--muted);border-top:1px solid var(--line);padding:10px 18px max(12px, env(safe-area-inset-bottom,0px));background:var(--bg);flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}\n\n    /* Bottom-Left Floating Mini Player (Never collides with right-bottom FAB stack) */\n    .mini-player{position:fixed;left:max(16px, env(safe-area-inset-left,0px));bottom:max(18px, env(safe-area-inset-bottom,0px));z-index:44;display:none;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;background:var(--fg);color:#FFFFFF;border:1px solid rgba(232,184,57,.38);box-shadow:0 10px 28px rgba(11,27,54,.26);max-width:min(320px, calc(100vw - 96px));}\n    .mini-player.show{display:inline-flex;}\n    .mp-btn{background:transparent;border:none;color:#FFFFFF;width:28px;height:28px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}\n    .mp-btn:hover{background:rgba(255,255,255,.14);}\n    .mp-title{background:transparent;border:none;color:inherit;padding:0;text-align:left;font-family:inherit;font-size:.78rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;cursor:pointer;}\n";
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.id = 'novaWidgetsRoot';
    wrap.innerHTML = "<!-- Sağ Alt Yüzen Kontroller: Üstte Şık Radyo İkonu, Altta Odak Sayacı -->\n<div class=\"fab-stack\">\n  <button type=\"button\" class=\"radio-fab\" id=\"openRadioFab\" aria-label=\"Odak Sesleri çalma listesini aç\" aria-expanded=\"false\" title=\"Nova Odak Sesleri\">\n    <svg class=\"radio-fab-icon\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n      <path d=\"M3 18v-6a9 9 0 0 1 18 0v6\"/>\n      <path d=\"M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z\"/>\n    </svg>\n    <span class=\"eq-bars\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n  </button>\n\n  <button type=\"button\" class=\"timer-fab\" id=\"openTimerFab\" aria-label=\"Odak ve deneme sayacını aç\" title=\"Odak Sayacı\">\n    <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n      <circle cx=\"12\" cy=\"13.5\" r=\"7.5\"/><path d=\"M12 10v3.5l2.5 1.5\"/><path d=\"M9.5 2.5h5\"/><path d=\"M12 2.5V6\"/><path d=\"M18.5 6.5l1.5 1.5\"/>\n    </svg>\n  </button>\n</div>\n\n<!-- Açılır Odak Sesleri & Çalma Listesi Çekmecesi -->\n<div class=\"radio-backdrop\" id=\"radioBackdrop\"></div>\n<aside class=\"radio-drawer\" id=\"radioDrawer\" role=\"dialog\" aria-modal=\"false\" aria-label=\"Nova Odak Sesleri Çalma Listesi\">\n  <div class=\"radio-drawer-head\">\n    <div class=\"radio-drawer-head-info\">\n      <span>Biraz Dinginlik</span>\n      <strong>Nova Radyo</strong>\n    </div>\n    <button type=\"button\" class=\"radio-close\" id=\"closeRadioDrawer\" aria-label=\"Çalma listesini kapat\">×</button>\n  </div>\n\n  <div class=\"radio-deck\">\n    <div class=\"radio-now\">\n      <div class=\"radio-disc\" id=\"radioDisc\" aria-hidden=\"true\"></div>\n      <div class=\"radio-meta\">\n        <span class=\"radio-idx\" id=\"radioIdx\">PARÇA 01 / 44</span>\n        <h3 class=\"radio-title\" id=\"radioTitle\">Alone Two Days Ago</h3>\n        <span class=\"radio-sub\" id=\"radioStateText\">Başlatmak için bir parça seçin</span>\n      </div>\n    </div>\n\n    <div class=\"radio-prog-wrap\">\n      <input type=\"range\" class=\"radio-seek\" id=\"radioSeek\" min=\"0\" max=\"100\" value=\"0\" aria-label=\"Parça ilerleme çubuğu\" />\n      <div class=\"radio-times\">\n        <span id=\"radioCurTime\">00:00</span>\n        <span id=\"radioTotTime\">04:09</span>\n      </div>\n    </div>\n\n    <div class=\"radio-controls\">\n      <div class=\"radio-btns\">\n        <button type=\"button\" class=\"r-btn\" id=\"radioPrev\" aria-label=\"Önceki parça\">\n          <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M6 6h2v12H6zm3.5 6l8.5 6V6z\"/></svg>\n        </button>\n        <button type=\"button\" class=\"r-btn play\" id=\"radioPlay\" aria-label=\"Çal veya duraklat\">\n          <svg id=\"radioPlayIcon\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M8 5v14l11-7z\"/></svg>\n        </button>\n        <button type=\"button\" class=\"r-btn\" id=\"radioNext\" aria-label=\"Sonraki parça\">\n          <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z\"/></svg>\n        </button>\n        <button type=\"button\" class=\"r-btn\" id=\"radioShuffle\" aria-pressed=\"false\" title=\"Karışık çal\" aria-label=\"Karışık çal\">\n          <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"16 3 21 3 21 8\"/><line x1=\"4\" y1=\"20\" x2=\"21\" y2=\"3\"/><polyline points=\"21 16 21 21 16 21\"/><line x1=\"15\" y1=\"15\" x2=\"21\" y2=\"21\"/><line x1=\"4\" y1=\"4\" x2=\"9\" y2=\"9\"/></svg>\n        </button>\n      </div>\n\n      <label class=\"radio-vol\">\n        <span>Ses</span>\n        <input type=\"range\" id=\"radioVol\" min=\"0\" max=\"1\" step=\"0.05\" value=\"0.65\" aria-label=\"Ses düzeyi\" />\n      </label>\n    </div>\n  </div>\n\n  <div class=\"radio-list-panel\">\n    <div class=\"radio-list-head\">\n      <span>Çalma Listesi</span>\n      <span id=\"radioCountLabel\">44 Parça</span>\n    </div>\n    <div class=\"radio-list\" id=\"radioList\"></div>\n  </div>\n\n  <div class=\"radio-credit\">\n    <span>Enstrümantal müzikler. Salonda kulaklıkla dinlemeniz önerilir</span>\n    <span>Sağa kaydırarak kapat →</span>\n  </div>\n</aside>\n\n<!-- Modern Tek Ekran Sayaç Ayar Penceresi (Drum Picker) -->\n<div class=\"tm-overlay\" id=\"timerModal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"tmModalTitle\">\n  <div class=\"tm-card\">\n    <div class=\"tm-topbar\">\n      <button type=\"button\" class=\"tm-icon-btn\" id=\"closeTimerModal\" aria-label=\"Geri dön ve kapat\">\n        <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"19\" y1=\"12\" x2=\"5\" y2=\"12\"/><polyline points=\"12 19 5 12 12 5\"/></svg>\n      </button>\n      <div class=\"tm-top-radio\" id=\"tmModalTitle\" aria-label=\"Odak radyosu\">\n        <button type=\"button\" class=\"tm-tr-btn\" id=\"tmSetupMusicPlay\" aria-label=\"Radyoyu çal veya duraklat\">\n          <svg id=\"tmSetupMusicIcon\" width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M8 5v14l11-7z\"/></svg>\n        </button>\n        <span class=\"tm-tr-title\" id=\"tmSetupMusicTitle\">Radyo: Alone Two Days Ago</span>\n        <button type=\"button\" class=\"tm-tr-btn\" id=\"tmSetupMusicNext\" aria-label=\"Sonraki parça\">\n          <svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z\"/></svg>\n        </button>\n      </div>\n      <span aria-hidden=\"true\"></span>\n    </div>\n\n    <div class=\"tm-modes\" role=\"tablist\" aria-label=\"Sayaç modu\">\n      <button type=\"button\" class=\"tm-mode-btn active\" id=\"modeCountdown\" data-mode=\"countdown\">Geri Sayım</button>\n      <button type=\"button\" class=\"tm-mode-btn\" id=\"modeStopwatch\" data-mode=\"stopwatch\">Kronometre</button>\n    </div>\n\n    <div class=\"tm-picker-wrap\">\n      <div id=\"countdownSettings\">\n        <div class=\"tm-wheel-headers\">\n          <span>SAAT</span>\n          <span>DAKİKA</span>\n          <span>SANİYE</span>\n        </div>\n        <div class=\"tm-direct-row\" aria-label=\"Doğrudan süre girişi\">\n          <input type=\"number\" class=\"tm-num-in\" id=\"tmInH\" min=\"0\" max=\"9\" inputmode=\"numeric\" value=\"00\" aria-label=\"Saat\" />\n          <span class=\"tm-colon\">:</span>\n          <input type=\"number\" class=\"tm-num-in\" id=\"tmInM\" min=\"0\" max=\"59\" inputmode=\"numeric\" value=\"25\" aria-label=\"Dakika\" />\n          <span class=\"tm-colon\">:</span>\n          <input type=\"number\" class=\"tm-num-in\" id=\"tmInS\" min=\"0\" max=\"59\" inputmode=\"numeric\" value=\"00\" aria-label=\"Saniye\" />\n        </div>\n        <div class=\"tm-wheels\">\n          <div class=\"tm-wheel\" id=\"wheelHours\" aria-label=\"Saat seçimi\"></div>\n          <div class=\"tm-wheel\" id=\"wheelMins\" aria-label=\"Dakika seçimi\"></div>\n          <div class=\"tm-wheel\" id=\"wheelSecs\" aria-label=\"Saniye seçimi\"></div>\n        </div>\n      </div>\n\n      <div class=\"tm-sw-info\" id=\"stopwatchInfo\">\n        <strong>00:00</strong>\n        <span>Kendi hızında serbest süre tut ve bölüm kaydet.</span>\n      </div>\n    </div>\n\n    <div class=\"tm-presets\" id=\"tmPresets\">\n      <button type=\"button\" class=\"tm-pre\" data-min=\"10\">Mola 10'</button>\n      <button type=\"button\" class=\"tm-pre active\" data-min=\"25\">Test 25'</button>\n      <button type=\"button\" class=\"tm-pre\" data-min=\"50\">Blok 50'</button>\n      <button type=\"button\" class=\"tm-pre\" data-min=\"75\">LGS 75'</button>\n      <button type=\"button\" class=\"tm-pre\" data-min=\"130\">KPSS 130'</button>\n      <button type=\"button\" class=\"tm-pre\" data-min=\"165\">TYT 165'</button>\n      <button type=\"button\" class=\"tm-pre\" data-min=\"180\">AYT 180'</button>\n    </div>\n\n    <div class=\"tm-meta-row\">\n      <input type=\"text\" class=\"tm-goal\" id=\"tmGoalInput\" maxlength=\"70\" placeholder=\"Hedef notun (ör. Matematik 30 soru)\" />\n      <button type=\"button\" class=\"tm-alarm-btn\" id=\"tmSoundToggle\" aria-pressed=\"false\">\n        <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9\"/><path d=\"M13.73 21a2 2 0 0 1-3.46 0\"/></svg>\n        <span id=\"tmSoundLabel\">Alarm: Sessiz</span>\n      </button>\n    </div>\n\n    <button type=\"button\" class=\"tm-outline-btn\" id=\"startTimerBtn\">BAŞLAT</button>\n  </div>\n</div>\n\n<!-- Tam Ekran Odaklama Sahnesi (Referans Tasarım) -->\n<div class=\"tm-stage\" id=\"timerStage\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Tam ekran odak sayacı\">\n  <div class=\"tm-topbar\">\n    <button type=\"button\" class=\"tm-icon-btn\" id=\"tmEditBtn\" aria-label=\"Kuruluma dön\">\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"19\" y1=\"12\" x2=\"5\" y2=\"12\"/><polyline points=\"12 19 5 12 12 5\"/></svg>\n    </button>\n    <span class=\"tm-top-title\">ODAK SAYACI</span>\n    <button type=\"button\" class=\"tm-close-pill\" id=\"closeTimerStage\" aria-label=\"Tam ekrandan çık ve kapat\">Kapat ×</button>\n  </div>\n\n  <div class=\"tm-stage-center\">\n    <div class=\"tm-dial-rings\" aria-hidden=\"true\">\n      <div class=\"tm-ring r1\"></div>\n      <div class=\"tm-ring r2\"></div>\n      <div class=\"tm-ring r3\"></div>\n      <svg class=\"tm-clock-svg\" viewBox=\"0 0 100 100\" fill=\"none\">\n        <circle cx=\"50\" cy=\"50\" r=\"44\" stroke=\"currentColor\" stroke-width=\"6\"/>\n        <circle cx=\"50\" cy=\"17\" r=\"2.2\" fill=\"currentColor\"/>\n        <circle cx=\"83\" cy=\"50\" r=\"2.2\" fill=\"currentColor\"/>\n        <circle cx=\"50\" cy=\"83\" r=\"2.2\" fill=\"currentColor\"/>\n        <circle cx=\"17\" cy=\"50\" r=\"2.2\" fill=\"currentColor\"/>\n        <line x1=\"50\" y1=\"50\" x2=\"50\" y2=\"27\" stroke=\"currentColor\" stroke-width=\"4.5\" stroke-linecap=\"round\" id=\"tmHandMin\"/>\n        <line x1=\"50\" y1=\"50\" x2=\"68\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" id=\"tmHandSec\"/>\n        <circle cx=\"50\" cy=\"50\" r=\"4\" fill=\"currentColor\"/>\n      </svg>\n    </div>\n\n    <div class=\"tm-digits\" id=\"tmDigits\">00:25:00</div>\n    <p class=\"tm-stage-sub\" id=\"tmWhisper\">Hedefine ulaşmak için sakin bir başlangıç.</p>\n    <div class=\"tm-stage-goal\" id=\"tmStageGoal\"></div>\n    <div class=\"tm-laps\" id=\"tmLaps\"></div>\n  </div>\n\n  <div class=\"tm-stage-foot\">\n    <div class=\"tm-stage-music\" aria-label=\"Odak sayacı müzik kontrolü\">\n      <button type=\"button\" class=\"tm-sm-btn\" id=\"tmMusicPlay\" aria-label=\"Müziği çal veya duraklat\">\n        <svg id=\"tmMusicIcon\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M8 5v14l11-7z\"/></svg>\n      </button>\n      <span class=\"tm-sm-title\" id=\"tmMusicTitle\">Odak Müziği: Kapalı</span>\n      <button type=\"button\" class=\"tm-sm-btn\" id=\"tmMusicNext\" aria-label=\"Sonraki parça\">\n        <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z\"/></svg>\n      </button>\n    </div>\n    <button type=\"button\" class=\"tm-outline-btn\" id=\"tmPauseBtn\">DURAKLAT</button>\n    <div class=\"tm-sub-actions\">\n      <button type=\"button\" class=\"tm-text-btn\" id=\"tmLapBtn\" style=\"display:none;\">Bölüm Kaydet</button>\n      <button type=\"button\" class=\"tm-text-btn\" id=\"tmResetBtn\">Sıfırla</button>\n      <button type=\"button\" class=\"tm-text-btn\" id=\"tmExitBottomBtn\">Kapat</button>\n    </div>\n  </div>\n</div>\n\n<!-- Sol Alt Sabit Mini Çalar (Müzik Çalarken Görünür) -->\n<div class=\"mini-player\" id=\"miniPlayer\" aria-label=\"Mini müzik çalar\">\n  <button type=\"button\" class=\"mp-btn\" id=\"mpPlay\" aria-label=\"Çal veya duraklat\">\n    <svg id=\"mpPlayIcon\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M8 5v14l11-7z\"/></svg>\n  </button>\n  <button type=\"button\" class=\"mp-title\" id=\"mpTitle\">Nova Odak Sesleri</button>\n  <button type=\"button\" class=\"mp-btn\" id=\"mpNext\" aria-label=\"Sonraki parça\">\n    <svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z\"/></svg>\n  </button>\n  <button type=\"button\" class=\"mp-btn\" id=\"mpClose\" aria-label=\"Müziği kapat\">×</button>\n</div>\n";
    while(wrap.firstChild){
      document.body.appendChild(wrap.firstChild);
    }

  // Fullscreen Monochrome Drum-Picker Focus Timer + Screen Wake Lock API
  (function(){
    var modal = document.getElementById('timerModal');
    var stage = document.getElementById('timerStage');
    var fab = document.getElementById('openTimerFab');
    var navLink = document.getElementById('navTimerLink');
    var mobLink = document.getElementById('mobTimerLink');
    var closeModalBtn = document.getElementById('closeTimerModal');
    var closeStageBtn = document.getElementById('closeTimerStage');
    var exitBottomBtn = document.getElementById('tmExitBottomBtn');
    var startBtn = document.getElementById('startTimerBtn');
    var pauseBtn = document.getElementById('tmPauseBtn');
    var resetBtn = document.getElementById('tmResetBtn');
    var editBtn = document.getElementById('tmEditBtn');
    var lapBtn = document.getElementById('tmLapBtn');

    var wH = document.getElementById('wheelHours');
    var wM = document.getElementById('wheelMins');
    var wS = document.getElementById('wheelSecs');
    var inH = document.getElementById('tmInH');
    var inM = document.getElementById('tmInM');
    var inS = document.getElementById('tmInS');
    var swInfo = document.getElementById('stopwatchInfo');
    var goalIn = document.getElementById('tmGoalInput');
    var soundToggle = document.getElementById('tmSoundToggle');
    var soundLabel = document.getElementById('tmSoundLabel');
    var cdSettings = document.getElementById('countdownSettings');
    var presetsWrap = document.getElementById('tmPresets');

    var digitsEl = document.getElementById('tmDigits');
    var goalEl = document.getElementById('tmStageGoal');
    var whisperEl = document.getElementById('tmWhisper');
    var lapsEl = document.getElementById('tmLaps');
    var handMin = document.getElementById('tmHandMin');
    var handSec = document.getElementById('tmHandSec');

    var selH = 0, selM = 25, selS = 0;
    var soundEnabled = false;
    var mode = 'countdown';
    var totalSec = 25 * 60;
    var currentSec = 25 * 60;
    var running = false;
    var tickId = null;
    var wakeLock = null;
    var lapCount = 0;
    var ITEM_H = 42;

    function pad(n){ return (n < 10 ? '0' : '') + n; }
    function fmtFull(sec){
      var s = Math.max(0, Math.floor(sec));
      var hrs = Math.floor(s / 3600);
      var mins = Math.floor((s % 3600) / 60);
      var rem = s % 60;
      return pad(hrs) + ':' + pad(mins) + ':' + pad(rem);
    }

    function buildWheel(el, max, initial, onPick){
      el.innerHTML = '';
      for(var i = 0; i <= max; i++){
        var d = document.createElement('div');
        d.className = 'tm-wheel-item' + (i === initial ? ' active' : '');
        d.textContent = pad(i);
        d.setAttribute('data-v', String(i));
        (function(val){
          d.addEventListener('click', function(){
            el.scrollTo({ top: val * ITEM_H, behavior: 'smooth' });
            onPick(val);
          });
        })(i);
        el.appendChild(d);
      }
      var scrollT = null;
      el.addEventListener('scroll', function(){
        clearTimeout(scrollT);
        scrollT = setTimeout(function(){
          var idx = Math.max(0, Math.min(max, Math.round(el.scrollTop / ITEM_H)));
          onPick(idx);
          el.querySelectorAll('.tm-wheel-item').forEach(function(item, k){
            item.classList.toggle('active', k === idx);
          });
        }, 55);
      }, { passive: true });
    }

    function setWheelVal(el, val, instant){
      if(!el) return;
      el.scrollTo({ top: val * ITEM_H, behavior: instant ? 'auto' : 'smooth' });
      el.querySelectorAll('.tm-wheel-item').forEach(function(item, k){
        item.classList.toggle('active', k === val);
      });
    }

    function syncInputs(){
      if(inH && document.activeElement !== inH) inH.value = pad(selH);
      if(inM && document.activeElement !== inM) inM.value = pad(selM);
      if(inS && document.activeElement !== inS) inS.value = pad(selS);
    }

    buildWheel(wH, 9, selH, function(v){ selH = v; syncInputs(); });
    buildWheel(wM, 59, selM, function(v){ selM = v; syncInputs(); });
    buildWheel(wS, 59, selS, function(v){ selS = v; syncInputs(); });

    function bindDirectInput(inp, max, wheelEl, setter){
      if(!inp) return;
      inp.addEventListener('focus', function(){ inp.select(); });
      inp.addEventListener('input', function(){
        var v = parseInt(inp.value, 10);
        if(isNaN(v)) v = 0;
        v = Math.max(0, Math.min(max, v));
        setter(v);
        setWheelVal(wheelEl, v, false);
        document.querySelectorAll('#tmPresets .tm-pre').forEach(function(b){ b.classList.remove('active'); });
      });
      inp.addEventListener('blur', function(){
        var v = parseInt(inp.value, 10);
        if(isNaN(v)) v = 0;
        v = Math.max(0, Math.min(max, v));
        setter(v);
        inp.value = pad(v);
        setWheelVal(wheelEl, v, true);
      });
    }
    bindDirectInput(inH, 9, wH, function(v){ selH = v; });
    bindDirectInput(inM, 59, wM, function(v){ selM = v; });
    bindDirectInput(inS, 59, wS, function(v){ selS = v; });

    async function requestWake(){
      if('wakeLock' in navigator){
        try{ wakeLock = await navigator.wakeLock.request('screen'); } catch(e){}
      }
    }

    function releaseWake(){
      if(wakeLock){
        try{ wakeLock.release(); } catch(e){}
        wakeLock = null;
      }
    }

    document.addEventListener('visibilitychange', function(){
      if(document.visibilityState === 'visible' && stage.classList.contains('open') && running){
        requestWake();
      }
    });

    function playGentleChime(){
      if(!soundEnabled) return;
      try{
        var Ctx = window.AudioContext || window.webkitAudioContext;
        var ctx = new Ctx();
        [528, 660].forEach(function(freq, i){
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.35);
          gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.35 + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.35 + 1.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.35);
          osc.stop(ctx.currentTime + i * 0.35 + 1.15);
        });
      } catch(e){}
    }

    function openSetup(e){
      if(e) e.preventDefault();
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function(){
        setWheelVal(wH, selH, true);
        setWheelVal(wM, selM, true);
        setWheelVal(wS, selS, true);
        syncInputs();
      });
    }

    function closeSetup(){
      modal.classList.remove('open');
      if(!stage.classList.contains('open')) document.body.style.overflow = '';
    }

    function setMode(m){
      mode = m;
      document.querySelectorAll('.tm-mode-btn').forEach(function(b){
        b.classList.toggle('active', b.getAttribute('data-mode') === m);
      });
      cdSettings.style.display = m === 'countdown' ? 'block' : 'none';
      if(swInfo) swInfo.style.display = m === 'stopwatch' ? 'flex' : 'none';
      if(presetsWrap) presetsWrap.style.display = m === 'countdown' ? 'flex' : 'none';
    }

    document.getElementById('modeCountdown').addEventListener('click', function(){ setMode('countdown'); });
    document.getElementById('modeStopwatch').addEventListener('click', function(){ setMode('stopwatch'); });

    if(soundToggle){
      soundToggle.addEventListener('click', function(){
        soundEnabled = !soundEnabled;
        soundToggle.classList.toggle('on', soundEnabled);
        soundToggle.setAttribute('aria-pressed', String(soundEnabled));
        if(soundLabel) soundLabel.textContent = soundEnabled ? 'Alarm: Yumuşak Zil Açık' : 'Alarm: Sessiz';
      });
    }

    document.querySelectorAll('#tmPresets .tm-pre').forEach(function(btn){
      btn.addEventListener('click', function(){
        document.querySelectorAll('#tmPresets .tm-pre').forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        var mins = Number(btn.getAttribute('data-min') || 25);
        selH = Math.floor(mins / 60);
        selM = mins % 60;
        selS = 0;
        setWheelVal(wH, selH, false);
        setWheelVal(wM, selM, false);
        setWheelVal(wS, selS, false);
        syncInputs();
      });
    });

    function renderStage(){
      digitsEl.textContent = fmtFull(currentSec);
      if(handSec){
        var secAngle = (currentSec % 60) * 6;
        handSec.setAttribute('transform', 'rotate(' + secAngle + ' 50 50)');
      }
      if(handMin){
        var minAngle = ((currentSec / 60) % 60) * 6;
        handMin.setAttribute('transform', 'rotate(' + minAngle + ' 50 50)');
      }
      if(mode === 'countdown'){
        if(currentSec > 0){
          var h = Math.floor(currentSec / 3600);
          var m = Math.floor((currentSec % 3600) / 60);
          var s = currentSec % 60;
          var parts = [];
          if(h > 0) parts.push(h + ' saat');
          if(m > 0) parts.push(m + ' dakika');
          if(h === 0 && s > 0) parts.push(s + ' saniye');
          whisperEl.textContent = 'Hedefine ' + (parts.join(' ') || '0 saniye') + ' kaldı.';
        } else {
          whisperEl.textContent = 'Süre tamamlandı. Emeğine sağlık — kısa bir nefes alabilirsin.';
        }
      } else {
        whisperEl.textContent = 'Kendi hızında, kendi hedefine ilerliyorsun.';
      }
    }

    function startTick(){
      clearInterval(tickId);
      running = true;
      stage.classList.add('running');
      pauseBtn.textContent = 'DURAKLAT';
      requestWake();
      tickId = setInterval(function(){
        if(mode === 'countdown'){
          if(currentSec > 0){
            currentSec--;
            renderStage();
          }
          if(currentSec === 0){
            clearInterval(tickId);
            running = false;
            stage.classList.remove('running');
            pauseBtn.textContent = 'TEKRAR BAŞLAT';
            playGentleChime();
          }
        } else {
          currentSec++;
          renderStage();
        }
      }, 1000);
    }

    function enterFullscreenStage(){
      if(mode === 'countdown'){
        totalSec = selH * 3600 + selM * 60 + selS;
        if(totalSec <= 0) totalSec = 25 * 60;
        currentSec = totalSec;
        lapBtn.style.display = 'none';
      } else {
        totalSec = 0;
        currentSec = 0;
        lapBtn.style.display = 'inline-block';
      }

      lapCount = 0;
      lapsEl.innerHTML = '';
      goalEl.textContent = goalIn.value.trim();

      modal.classList.remove('open');
      stage.classList.add('open');
      document.body.style.overflow = 'hidden';
      renderStage();

      if(stage.requestFullscreen){
        stage.requestFullscreen().catch(function(){});
      }
      startTick();
    }

    function exitStage(){
      clearInterval(tickId);
      running = false;
      stage.classList.remove('running');
      releaseWake();
      stage.classList.remove('open');
      document.body.style.overflow = '';
      if(document.fullscreenElement && document.exitFullscreen){
        document.exitFullscreen().catch(function(){});
      }
    }

    fab.addEventListener('click', openSetup);
    if(navLink) navLink.addEventListener('click', openSetup);
    if(mobLink) mobLink.addEventListener('click', openSetup);
    closeModalBtn.addEventListener('click', closeSetup);
    modal.addEventListener('click', function(e){ if(e.target === modal) closeSetup(); });
    startBtn.addEventListener('click', enterFullscreenStage);
    closeStageBtn.addEventListener('click', exitStage);
    if(exitBottomBtn) exitBottomBtn.addEventListener('click', exitStage);

    pauseBtn.addEventListener('click', function(){
      if(running){
        clearInterval(tickId);
        running = false;
        stage.classList.remove('running');
        releaseWake();
        pauseBtn.textContent = 'DEVAM ET';
      } else {
        if(mode === 'countdown' && currentSec === 0) currentSec = totalSec;
        startTick();
      }
    });

    resetBtn.addEventListener('click', function(){
      clearInterval(tickId);
      running = false;
      stage.classList.remove('running');
      releaseWake();
      currentSec = mode === 'countdown' ? totalSec : 0;
      lapCount = 0;
      lapsEl.innerHTML = '';
      pauseBtn.textContent = 'BAŞLAT';
      renderStage();
    });

    editBtn.addEventListener('click', function(){
      exitStage();
      openSetup();
    });

    lapBtn.addEventListener('click', function(){
      lapCount++;
      var row = document.createElement('div');
      row.className = 'tm-lap-row';
      row.innerHTML = '<span>Bölüm ' + lapCount + '</span><strong>' + fmtFull(currentSec) + '</strong>';
      lapsEl.insertBefore(row, lapsEl.firstChild);
    });

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        if(modal.classList.contains('open')) closeSetup();
      }
    });
  })();

  // Unified Calm Focus Music Player (Section + Mini Player + Fullscreen Odak Sayacı)
  (function(){
    var tracks = [{"id": 1, "title": "Alone Two Days Ago", "src": "assets/muzik/01-alone-two-days-ago.mp3", "duration": 249}, {"id": 2, "title": "Arnor", "src": "assets/muzik/02-arnor.mp3", "duration": 672}, {"id": 3, "title": "Awakening Dew", "src": "assets/muzik/03-awakening-dew.mp3", "duration": 141}, {"id": 4, "title": "Balynt Afternoon", "src": "assets/muzik/04-balynt-afternoon.mp3", "duration": 93}, {"id": 5, "title": "Braveheart", "src": "assets/muzik/05-braveheart.mp3", "duration": 138}, {"id": 6, "title": "City Life", "src": "assets/muzik/06-city-life.mp3", "duration": 221}, {"id": 7, "title": "Colorful Flowers", "src": "assets/muzik/07-colorful-flowers.mp3", "duration": 243}, {"id": 8, "title": "Cozy Place Chill Background Music", "src": "assets/muzik/08-cozy-place-chill-background-music.mp3", "duration": 236}, {"id": 9, "title": "Daydreams", "src": "assets/muzik/09-daydreams.mp3", "duration": 202}, {"id": 10, "title": "Embrace", "src": "assets/muzik/10-embrace.mp3", "duration": 276}, {"id": 11, "title": "Evening Improvisation with Ethera", "src": "assets/muzik/11-evening-improvisation-with-ethera.mp3", "duration": 169}, {"id": 12, "title": "Ghostrifter Official Purple Dream", "src": "assets/muzik/12-ghostrifter-official-purple-dream.mp3", "duration": 134}, {"id": 13, "title": "Golden Hour", "src": "assets/muzik/13-golden-hour.mp3", "duration": 194}, {"id": 14, "title": "Hope Emotional Soundtrack", "src": "assets/muzik/14-hope-emotional-soundtrack.mp3", "duration": 150}, {"id": 15, "title": "Ice Palace", "src": "assets/muzik/15-ice-palace.mp3", "duration": 174}, {"id": 16, "title": "Illusions", "src": "assets/muzik/16-illusions.mp3", "duration": 226}, {"id": 17, "title": "Late at Night", "src": "assets/muzik/17-late-at-night.mp3", "duration": 216}, {"id": 18, "title": "Magical Moments", "src": "assets/muzik/18-magical-moments.mp3", "duration": 151}, {"id": 19, "title": "Memories of Spring", "src": "assets/muzik/19-memories-of-spring.mp3", "duration": 263}, {"id": 20, "title": "Morning Routine Lofi Study Music", "src": "assets/muzik/20-morning-routine-lofi-study-music.mp3", "duration": 120}, {"id": 21, "title": "November Sunrise", "src": "assets/muzik/21-november-sunrise.mp3", "duration": 140}, {"id": 22, "title": "On Hold for You", "src": "assets/muzik/22-on-hold-for-you.mp3", "duration": 218}, {"id": 23, "title": "On My Way Lofi Study Music", "src": "assets/muzik/23-on-my-way-lofi-study-music.mp3", "duration": 142}, {"id": 24, "title": "RELAX LOFI", "src": "assets/muzik/24-relax-lofi.mp3", "duration": 163}, {"id": 25, "title": "Sakura Girl Sweet Memories", "src": "assets/muzik/25-sakura-girl-sweet-memories.mp3", "duration": 202}, {"id": 26, "title": "Skylines Long Version", "src": "assets/muzik/26-skylines-long-version.mp3", "duration": 185}, {"id": 27, "title": "Snown", "src": "assets/muzik/27-snown.mp3", "duration": 154}, {"id": 28, "title": "Sonder", "src": "assets/muzik/28-sonder.mp3", "duration": 189}, {"id": 29, "title": "Spring", "src": "assets/muzik/29-spring.mp3", "duration": 169}, {"id": 30, "title": "Stratosphere", "src": "assets/muzik/30-stratosphere.mp3", "duration": 171}, {"id": 31, "title": "Study and Relax", "src": "assets/muzik/31-study-and-relax.mp3", "duration": 223}, {"id": 32, "title": "Sunset Landscape", "src": "assets/muzik/32-sunset-landscape.mp3", "duration": 147}, {"id": 33, "title": "The Edge of Something", "src": "assets/muzik/33-the-edge-of-something.mp3", "duration": 355}, {"id": 34, "title": "Transcendence", "src": "assets/muzik/34-transcendence.mp3", "duration": 822}, {"id": 35, "title": "When I Was a Boy", "src": "assets/muzik/35-when-i-was-a-boy.mp3", "duration": 193}, {"id": 36, "title": "Where Are We", "src": "assets/muzik/36-where-are-we.mp3", "duration": 133}, {"id": 37, "title": "Winter Night", "src": "assets/muzik/37-winter-night.mp3", "duration": 159}, {"id": 38, "title": "Wintry", "src": "assets/muzik/38-wintry.mp3", "duration": 161}, {"id": 39, "title": "Afraid of Expressing Myself", "src": "assets/muzik/39-afraid-of-expressing-myself.mp3", "duration": 201}, {"id": 40, "title": "Alex Productions Soft Lo Fi Beat Girl", "src": "assets/muzik/40-alex-productions-soft-lo-fi-beat-girl.mp3", "duration": 223}, {"id": 41, "title": "Echoes in Blue by Tokyo Music Walker", "src": "assets/muzik/41-echoes-in-blue-by-tokyo-music-walker.mp3", "duration": 153}, {"id": 42, "title": "Sb Adriftamonginfinitestars", "src": "assets/muzik/42-sb-adriftamonginfinitestars.mp3", "duration": 405}, {"id": 43, "title": "Scott Buckley Jul", "src": "assets/muzik/43-scott-buckley-jul.mp3", "duration": 207}, {"id": 44, "title": "Tokyo Music Walker Sunset Drive", "src": "assets/muzik/44-tokyo-music-walker-sunset-drive.mp3", "duration": 237}];
    if(!tracks.length) return;

    var audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = 0.65;

    var curIdx = 0;
    var isPlaying = false;
    var shuffle = false;

    var listEl = document.getElementById('radioList');
    var discEl = document.getElementById('radioDisc');
    var idxEl = document.getElementById('radioIdx');
    var titleEl = document.getElementById('radioTitle');
    var stateEl = document.getElementById('radioStateText');
    var seekEl = document.getElementById('radioSeek');
    var curTimeEl = document.getElementById('radioCurTime');
    var totTimeEl = document.getElementById('radioTotTime');
    var volEl = document.getElementById('radioVol');
    var playBtn = document.getElementById('radioPlay');
    var playIcon = document.getElementById('radioPlayIcon');
    var prevBtn = document.getElementById('radioPrev');
    var nextBtn = document.getElementById('radioNext');
    var shufBtn = document.getElementById('radioShuffle');

    var miniEl = document.getElementById('miniPlayer');
    var mpPlay = document.getElementById('mpPlay');
    var mpIcon = document.getElementById('mpPlayIcon');
    var mpTitle = document.getElementById('mpTitle');
    var mpNext = document.getElementById('mpNext');
    var mpClose = document.getElementById('mpClose');

    var tmMusicPlay = document.getElementById('tmMusicPlay');
    var tmMusicIcon = document.getElementById('tmMusicIcon');
    var tmMusicTitle = document.getElementById('tmMusicTitle');
    var tmMusicNext = document.getElementById('tmMusicNext');

    var tmSetupMusicPlay = document.getElementById('tmSetupMusicPlay');
    var tmSetupMusicIcon = document.getElementById('tmSetupMusicIcon');
    var tmSetupMusicTitle = document.getElementById('tmSetupMusicTitle');
    var tmSetupMusicNext = document.getElementById('tmSetupMusicNext');

    var radioFab = document.getElementById('openRadioFab');
    var radioDrawer = document.getElementById('radioDrawer');
    var radioBackdrop = document.getElementById('radioBackdrop');
    var closeRadioDrawerBtn = document.getElementById('closeRadioDrawer');
    var navRadioLink = document.getElementById('navRadioLink');
    var mobRadioLink = document.getElementById('mobRadioLink');

    function setRadioDrawer(open){
      if(!radioDrawer) return;
      radioDrawer.classList.remove('dragging');
      radioDrawer.style.transform = '';
      if(radioBackdrop) radioBackdrop.style.opacity = '';
      radioDrawer.classList.toggle('open', open);
      if(radioBackdrop) radioBackdrop.classList.toggle('open', open);
      if(radioFab){
        radioFab.classList.toggle('open', open);
        radioFab.setAttribute('aria-expanded', String(open));
      }
    }

    // Soldan sağa kaydırarak (boş alan veya çekmece üzerinden) kapatma
    (function(){
      var sX = null, sY = null, dragging = false, lastDx = 0;

      function onStart(x, y, target){
        if(!radioDrawer || !radioDrawer.classList.contains('open')) return;
        if(target && target.closest && target.closest('input[type="range"]')) return;
        sX = x; sY = y; dragging = false; lastDx = 0;
      }

      function onMove(x, y){
        if(sX === null) return;
        var dx = x - sX;
        var dy = y - sY;
        if(!dragging){
          if(Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)){
            sX = null; return;
          }
          if(dx > 12 && Math.abs(dx) > Math.abs(dy)){
            dragging = true;
            radioDrawer.classList.add('dragging');
          }
        }
        if(dragging){
          lastDx = Math.max(0, dx);
          radioDrawer.style.transform = 'translateX(' + lastDx + 'px)';
          if(radioBackdrop){
            var w = radioDrawer.offsetWidth || 360;
            var ratio = Math.max(0, 1 - (lastDx / w));
            radioBackdrop.style.opacity = String(ratio);
          }
        }
      }

      function onEnd(){
        if(sX === null) return;
        var shouldClose = dragging && lastDx > 60;
        sX = null; sY = null;
        if(dragging){
          dragging = false;
          if(shouldClose){
            setRadioDrawer(false);
          } else {
            radioDrawer.classList.remove('dragging');
            radioDrawer.style.transform = '';
            if(radioBackdrop) radioBackdrop.style.opacity = '';
          }
        }
      }

      document.addEventListener('touchstart', function(e){
        if(e.touches.length !== 1) return;
        onStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
      }, { passive: true });
      document.addEventListener('touchmove', function(e){
        if(sX === null || e.touches.length !== 1) return;
        onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      document.addEventListener('touchend', onEnd, { passive: true });
      document.addEventListener('touchcancel', onEnd, { passive: true });
    })();

    if(radioFab) radioFab.addEventListener('click', function(){
      setRadioDrawer(!radioDrawer.classList.contains('open'));
    });
    if(closeRadioDrawerBtn) closeRadioDrawerBtn.addEventListener('click', function(){ setRadioDrawer(false); });
    if(radioBackdrop) radioBackdrop.addEventListener('click', function(){ setRadioDrawer(false); });
    if(mpTitle) mpTitle.addEventListener('click', function(){ setRadioDrawer(true); });
    [navRadioLink, mobRadioLink].forEach(function(el){
      if(!el) return;
      el.addEventListener('click', function(e){
        e.preventDefault();
        var mm = document.getElementById('mobileMenu');
        if(mm) mm.classList.remove('open');
        setRadioDrawer(true);
      });
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && radioDrawer && radioDrawer.classList.contains('open')){
        setRadioDrawer(false);
      }
    });

    var PLAY_SVG = '<path d="M8 5v14l11-7z"/>';
    var PAUSE_SVG = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';

    function fmtDur(sec){
      var s = Math.max(0, Math.floor(sec || 0));
      var m = Math.floor(s / 60);
      var r = s % 60;
      return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
    }

    function pad2(n){ return (n < 10 ? '0' : '') + n; }

    function renderList(){
      if(!listEl) return;
      listEl.innerHTML = '';
      tracks.forEach(function(t, i){
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'r-track' + (i === curIdx ? ' active' : '');
        btn.innerHTML =
          '<span class="rt-left"><span class="rt-num">' + pad2(i + 1) + '</span><span class="rt-name"></span></span>' +
          '<span class="rt-dur">' + fmtDur(t.duration) + '</span>';
        btn.querySelector('.rt-name').textContent = t.title;
        btn.addEventListener('click', function(){
          loadTrack(i, true);
        });
        listEl.appendChild(btn);
      });
    }

    function syncUI(){
      var t = tracks[curIdx];
      if(idxEl) idxEl.textContent = 'PARÇA ' + pad2(curIdx + 1) + ' / ' + pad2(tracks.length);
      if(titleEl) titleEl.textContent = t.title;
      if(totTimeEl) totTimeEl.textContent = fmtDur(audio.duration || t.duration);
      if(stateEl) stateEl.textContent = isPlaying ? 'Şu an çalıyor · Kulaklıkla odaklanın' : 'Duraklatıldı';

      if(discEl) discEl.classList.toggle('spinning', isPlaying);
      if(radioFab) radioFab.classList.toggle('playing', isPlaying);
      if(playIcon) playIcon.innerHTML = isPlaying ? PAUSE_SVG : PLAY_SVG;
      if(mpIcon) mpIcon.innerHTML = isPlaying ? PAUSE_SVG : PLAY_SVG;
      if(tmMusicIcon) tmMusicIcon.innerHTML = isPlaying ? PAUSE_SVG : PLAY_SVG;
      if(tmSetupMusicIcon) tmSetupMusicIcon.innerHTML = isPlaying ? PAUSE_SVG : PLAY_SVG;

      if(mpTitle) mpTitle.textContent = t.title;
      if(tmMusicTitle) tmMusicTitle.textContent = isPlaying ? t.title : ('Odak Müziği: ' + t.title);
      if(tmSetupMusicTitle) tmSetupMusicTitle.textContent = isPlaying ? t.title : ('Radyo: ' + t.title);

      if(listEl){
        listEl.querySelectorAll('.r-track').forEach(function(el, i){
          el.classList.toggle('active', i === curIdx);
        });
      }
    }

    function loadTrack(i, autoPlay){
      curIdx = (i + tracks.length) % tracks.length;
      audio.src = tracks[curIdx].src;
      if(seekEl) seekEl.value = 0;
      if(curTimeEl) curTimeEl.textContent = '00:00';
      if(autoPlay){
        audio.play().then(function(){
          isPlaying = true;
          if(miniEl) miniEl.classList.add('show');
          syncUI();
        }).catch(function(){
          isPlaying = false;
          syncUI();
        });
      } else {
        syncUI();
      }
    }

    function togglePlay(){
      if(!audio.src) audio.src = tracks[curIdx].src;
      if(audio.paused){
        audio.play().then(function(){
          isPlaying = true;
          if(miniEl) miniEl.classList.add('show');
          syncUI();
        }).catch(function(){});
      } else {
        audio.pause();
        isPlaying = false;
        syncUI();
      }
    }

    function stepTrack(dir){
      if(shuffle && tracks.length > 1){
        var next = curIdx;
        while(next === curIdx) next = Math.floor(Math.random() * tracks.length);
        loadTrack(next, true);
      } else {
        loadTrack(curIdx + dir, true);
      }
    }

    audio.addEventListener('timeupdate', function(){
      if(!audio.duration) return;
      if(seekEl) seekEl.value = (audio.currentTime / audio.duration) * 100;
      if(curTimeEl) curTimeEl.textContent = fmtDur(audio.currentTime);
      if(totTimeEl) totTimeEl.textContent = fmtDur(audio.duration);
    });

    audio.addEventListener('ended', function(){ stepTrack(1); });

    if(seekEl){
      seekEl.addEventListener('input', function(){
        if(audio.duration) audio.currentTime = (Number(seekEl.value) / 100) * audio.duration;
      });
    }

    if(volEl){
      volEl.addEventListener('input', function(){
        audio.volume = Number(volEl.value);
      });
    }

    if(shufBtn){
      shufBtn.addEventListener('click', function(){
        shuffle = !shuffle;
        shufBtn.classList.toggle('active', shuffle);
        shufBtn.setAttribute('aria-pressed', String(shuffle));
      });
    }

    if(playBtn) playBtn.addEventListener('click', togglePlay);
    if(prevBtn) prevBtn.addEventListener('click', function(){ stepTrack(-1); });
    if(nextBtn) nextBtn.addEventListener('click', function(){ stepTrack(1); });

    if(mpPlay) mpPlay.addEventListener('click', togglePlay);
    if(mpNext) mpNext.addEventListener('click', function(){ stepTrack(1); });
    if(mpClose) mpClose.addEventListener('click', function(){
      audio.pause();
      isPlaying = false;
      if(miniEl) miniEl.classList.remove('show');
      syncUI();
    });

    if(tmMusicPlay) tmMusicPlay.addEventListener('click', togglePlay);
    if(tmMusicNext) tmMusicNext.addEventListener('click', function(){ stepTrack(1); });
    if(tmSetupMusicPlay) tmSetupMusicPlay.addEventListener('click', togglePlay);
    if(tmSetupMusicNext) tmSetupMusicNext.addEventListener('click', function(){ stepTrack(1); });

    renderList();
    loadTrack(0, false);
  })();

  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', mountNovaWidgets);
  } else {
    mountNovaWidgets();
  }
})();
