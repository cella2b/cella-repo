// Static, reviewed homepage markup. Keep submissions and server data out of this template.
export const portfolioMarkup = String.raw`
<div id="cella-studio">
  <section class="cl-hero" id="cl-home" aria-labelledby="cl-title">
    <video class="cl-film" id="cl-film" autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture aria-label="Food and travel videos by Cella" poster="/cella/v5/start.webp">
      <source src="/cella/v5/reel.mp4" type="video/mp4" />
      <source src="/cella/v5/reel.webm" type="video/webm" />
    </video>
    <div class="cl-veil" aria-hidden="true"></div>
    <header class="cl-nav">
      <nav aria-label="Main">
        <button type="button" class="cl-info cursor-interaction" aria-controls="cl-about" aria-expanded="false"><span class="cl-info-text">About me</span></button>
        <a class="cursor-interaction" href="#cl-work">My work</a> <a class="cl-top-analytics cursor-interaction" href="/analytics">Analytics</a> <a class="cl-top-shop cursor-interaction" href="#discount-codes" aria-label="Discount codes"><span>Discount codes</span><span>Codes</span></a>
      </nav>
      <a class="cl-pill cursor-interaction" href="#cl-contact">Contact me</a>
    </header>
    <h1 id="cl-title" class="cl-signature"><img src="/cella/v5/cella.svg" width="675" height="270" alt="Cella"></h1>
    <div class="cl-actions">
      <a class="cl-jump cursor-interaction" href="#cl-social">My links</a>
      <button class="cl-control cl-awaiting cursor-interaction" type="button" aria-label="Play video" aria-controls="cl-film">
        <span class="cl-stop" hidden><svg data-lucide="pause" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg></span>
        <span class="cl-start"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span>
        <span class="cl-clock" aria-hidden="true">Play video</span>
      </button>
    </div>
    <div class="cl-about" id="cl-about" hidden>
      <h2 class="cl-print">I’m Marcella<span class="cl-dot">.</span></h2>
      <p>I live in Sydney. I share where I eat and what I pay on @cella.channel. I also interview stallholders at Paddy’s Markets.</p>
      <p>I film and edit videos for businesses that take socials seriously. I manage social accounts and coach creators.</p>
      <a class="cl-pill cursor-interaction" href="#cl-work">See my work</a>
    </div>
    <div class="cl-timer" aria-hidden="true"><span></span></div>
  </section>
  <section class="cl-strip" aria-labelledby="cl-partners">
    <div class="cl-strip-start">
      <h2 id="cl-partners">Brands I’ve <br>worked with</h2>
      <div class="cl-brand-actions">
        <button type="button" class="cl-view-all" aria-controls="cl-rails" aria-expanded="false">View all</button>
        <button type="button" class="cl-motion cursor-interaction" aria-label="Pause brands" aria-controls="cl-rails"><span class="cl-moving"><svg data-lucide="pause" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg></span><span class="cl-still" hidden><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></button>
      </div>
    </div>
    <div id="cl-rails" class="cl-rails">
      <div class="cl-conveyor">
        <div class="cl-track" id="cl-track-1">
          <a class="cl-emblem mark-medium cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DMIJ1koT_Ac/" aria-label="Watch my Google video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Google" title="Watch my Google video"><img src="/cella/v5/v0-8.webp" alt="Google" width="300" height="102" draggable="false"></a>
          <a class="cl-emblem mark-script cursor-interaction" href="https://www.instagram.com/reel/DCi4bvXRMNK/" aria-label="Watch my Merivale video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Merivale" title="Watch my Merivale video"><img src="/cella/v5/v0-5.webp" alt="Merivale" width="300" height="134" draggable="false"></a>
          <a class="cl-emblem mark-klook-brand cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DWz7SHdiPHG/" aria-label="Watch my New York video with Klook" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Klook" title="Watch my New York video with Klook"><img src="/cella/v5/partner-klook.webp" alt="Klook" width="100" height="30" draggable="false"></a>
          <a class="cl-emblem mark-crown cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DRIyUhwEyUs/" aria-label="Watch my Epicurean buffet video at Crown Sydney" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Crown Sydney" title="Watch my Epicurean buffet video at Crown Sydney"><img src="/cella/v5/partner-crown.webp" alt="Crown Sydney" width="220" height="175" draggable="false"></a>
          <a class="cl-emblem mark-short cursor-interaction" href="https://www.tiktok.com/@cella.channel/video/7582468033919061269" aria-label="Watch my Cricut iron-on label tutorial" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Cricut" title="Watch my Cricut iron-on label tutorial"><img src="/cella/v5/partner-cricut.webp" alt="Cricut" width="383" height="107" draggable="false"></a>
          <a class="cl-emblem mark-lettered cursor-interaction" href="https://www.instagram.com/reel/DgucgWUTyOY/" aria-label="Watch my Paddy’s Markets video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Paddy’s Markets" title="Watch my Paddy’s Markets video"><img src="/cella/v5/partner-paddys-markets.webp" alt="Paddy’s Markets" width="300" height="149" draggable="false"></a>
          <a class="cl-emblem mark-medium cursor-interaction" href="https://www.instagram.com/p/C7lieSwvMGA/" aria-label="Mirvac campaign on Instagram" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Mirvac" title="Mirvac campaign on Instagram"><img src="/cella/v5/v0-7.svg" alt="Mirvac" width="965" height="300" draggable="false"></a>
          <a class="cl-emblem mark-seal cursor-interaction" href="https://www.tiktok.com/@cella.channel/video/7582074261318454548" aria-label="Watch my Anita Gelato video at South Eveleigh" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Anita Gelato" title="Watch my Anita Gelato video at South Eveleigh"><img src="/cella/v5/partner-anita.webp" alt="Anita Gelato" width="304" height="300" draggable="false"></a>
          <a class="cl-emblem mark-compact cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DD2zOx5TUXs/" aria-label="Watch my ESCA Group video at Jōji" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="ESCA Group" title="Watch my ESCA Group video at Jōji"><img src="/cella/v5/partner-esca.webp" alt="ESCA Group" width="185" height="66" draggable="false"></a>
          <a class="cl-emblem mark-panel cursor-interaction" href="https://www.instagram.com/reel/C_FfYv1qBgr/" aria-label="Watch my Pure Milford video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Pure Milford" title="Watch my Pure Milford video"><img src="/cella/v5/partner-pure-milford.webp" alt="Pure Milford" width="300" height="252" draggable="false"></a>
          <a class="cl-emblem mark-star cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DZKTMYwz89t/" aria-label="Watch my burger video at The International Sydney" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="The International Sydney" title="Watch my burger video at The International Sydney"><img src="/cella/v5/partner-international.webp" alt="The International Sydney" width="185" height="189" draggable="false"></a>
          <a class="cl-emblem mark-wide cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DJOerIdza8m/" aria-label="Watch my Pullman Melbourne video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Pullman Hotels &amp; Resorts" title="Watch my Pullman Melbourne video"><img src="/cella/v5/partner-pullman.webp" alt="Pullman Hotels &amp; Resorts" width="480" height="96" draggable="false"></a>
          <a class="cl-emblem mark-long cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DRTxoe-E--4/" aria-label="Watch my DoorDash video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="DoorDash" title="Watch my DoorDash video"><img src="/cella/v5/partner-door-dash.webp" alt="DoorDash" width="510" height="60" draggable="false"></a>
          <a class="cl-emblem mark-wide cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DRtxtAHExxb/" aria-label="Watch my Kings Cross Quarter video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Kings Cross Quarter" title="Watch my Kings Cross Quarter video"><img src="/cella/v5/partner-kings-cross-quarter.webp" alt="Kings Cross Quarter" width="510" height="139" draggable="false"></a>
          <a class="cl-emblem mark-retreat cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DCGdp8HqAp2/" aria-label="Watch my stay at The Lane Retreat" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="The Lane Retreat" title="Watch my stay at The Lane Retreat"><img src="/cella/v5/partner-lane.webp" alt="The Lane Retreat" width="333" height="300" draggable="false"></a>
          <a class="cl-emblem mark-small cursor-interaction" href="https://www.tiktok.com/@cella.channel/video/7438150762368126229" aria-label="Watch my McCain video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="McCain" title="Watch my McCain video"><img src="/cella/v5/partner-mccain.webp" alt="McCain" width="90" height="53" draggable="false"></a>
          <a class="cl-emblem mark-long cursor-interaction" href="https://www.instagram.com/reel/DO5dyI0kwqZ/" aria-label="Watch my Placemaking NSW video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Placemaking NSW" title="Watch my Placemaking NSW video"><img src="/cella/v5/v0-9.webp" alt="Placemaking NSW" width="300" height="86" draggable="false"></a>
          <a class="cl-emblem mark-vivid cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DKJiFLrz8i_/" aria-label="Watch my Vivid Fire Kitchen video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Vivid Sydney" title="Watch my Vivid Fire Kitchen video"><img src="/cella/v5/partner-vivid.webp" alt="Vivid Sydney" width="218" height="72" draggable="false"></a>
          <a class="cl-emblem mark-short cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DQh6aRFEyht/" aria-label="Watch my video at Chin Chin Sydney, part of LUCAS Restaurants" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="LUCAS Restaurants · Chin Chin" title="Watch my video at Chin Chin Sydney, part of LUCAS Restaurants"><img src="/cella/v5/partner-lucas.webp" alt="LUCAS Restaurants" width="250" height="36" draggable="false"></a>
          <a class="cl-emblem mark-seal cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DCYic05R6u9/" aria-label="Watch my Kickin’Inn video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Kickin’Inn" title="Watch my Kickin’Inn video"><img src="/cella/v5/kickin.webp" alt="Kickin’Inn" width="154" height="150" draggable="false"></a>
          <a class="cl-emblem mark-tall cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DQobpZvk9nM/" aria-label="Watch my video for The Streets of Barangaroo" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="The Streets of Barangaroo" title="Watch my video for The Streets of Barangaroo"><img src="/cella/v5/partner-streets-of-barangaroo.webp" alt="The Streets of Barangaroo" width="180" height="180" draggable="false"></a>
          <a class="cl-emblem mark-medium cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DJQ8FSPz_S5/" aria-label="Watch my visit to EQ Wellbeing" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="EQ Wellbeing" title="Watch my visit to EQ Wellbeing"><img src="/cella/v5/partner-eq.webp" alt="EQ Wellbeing" width="305" height="51" draggable="false"></a>
        </div>
      </div>
      <div class="cl-conveyor">
        <div class="cl-track" id="cl-track-2">
          <a class="cl-emblem mark-compact cursor-interaction" href="https://www.tiktok.com/@cella.channel/video/7694476693469154581" aria-label="Watch my Uber and Australian Red Cross clothing drive video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Uber" title="Watch my Uber and Australian Red Cross clothing drive video"><img src="/cella/v5/uber.svg" alt="Uber" width="480" height="170" draggable="false"></a>
          <a class="cl-emblem mark-wide cursor-interaction" href="https://www.instagram.com/reel/DThnydbk8Eg/" aria-label="Watch my KitchenAid video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="KitchenAid" title="Watch my KitchenAid video"><img src="/cella/v5/v0-6.webp" alt="KitchenAid" width="300" height="26" draggable="false"></a>
          <a class="cl-emblem mark-compact cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DA8HJPpqHr0/" aria-label="Watch my restaurant visit at Hotel Morris" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Hotel Morris" title="Watch my restaurant visit at Hotel Morris"><img src="/cella/v5/partner-morris.webp" alt="Hotel Morris" width="308" height="168" draggable="false"></a>
          <a class="cl-emblem mark-upstate cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DbDL-O_RuvJ/" aria-label="Watch my morning at Upstate" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Upstate" title="Watch my morning at Upstate"><img src="/cella/v5/partner-upstate.webp" alt="Upstate" width="480" height="152" draggable="false"></a>
          <a class="cl-emblem mark-medium cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DGNTQ2nROX5/" aria-label="Watch my MILKRUN video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="MILKRUN" title="Watch my MILKRUN video"><img src="/cella/v5/partner-milkrun.webp" alt="MILKRUN" width="170" height="43" draggable="false"></a>
          <span class="cl-emblem mark-cirque" data-brand="Cirque du Soleil" title="Cirque du Soleil"><img src="/cella/v5/partner-cirque.webp" alt="Cirque du Soleil" width="310" height="300" draggable="false"></span>
          <a class="cl-emblem mark-medium cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DZ9kCw-zkxP/" aria-label="Watch my Vibe Hotels video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Vibe Hotels" title="Watch my Vibe Hotels video"><img src="/cella/v5/partner-vibe-hotels.webp" alt="Vibe Hotels" width="510" height="186" draggable="false"></a>
          <a class="cl-emblem mark-short cursor-interaction" href="https://www.tiktok.com/@cella.channel/video/7675627572948258068" aria-label="Watch my Buono Mochi Ice video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Buono Mochi Ice" title="Watch my Buono Mochi Ice video"><img src="/cella/v5/partner-buono.webp" alt="Buono Mochi Ice" width="480" height="216" draggable="false"></a>
          <a class="cl-emblem mark-medium cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DKRWilCzNxM/" aria-label="Watch my Vivid dining video at Gateway Sydney" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Gateway Sydney" title="Watch my Vivid dining video at Gateway Sydney"><img src="/cella/v5/partner-gateway.webp" alt="Gateway Sydney" width="450" height="64" draggable="false"></a>
          <a class="cl-emblem mark-compact cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DToSyUfk7x2/" aria-label="Watch my Quest video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Quest" title="Watch my Quest video"><img src="/cella/v5/partner-quest.webp" alt="Quest" width="202" height="100" draggable="false"></a>
          <a class="cl-emblem mark-lettered cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DG5Dek2zPLw/" aria-label="Watch my Scarborough Wine Co video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Scarborough Wine Co" title="Watch my Scarborough Wine Co video"><img src="/cella/v5/partner-scarborough.webp" alt="Scarborough Wine Co" width="170" height="89" draggable="false"></a>
          <a class="cl-emblem mark-wide cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DG2h-47T4Ta/" aria-label="Watch my Australian Avocados video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Australian Avocados" title="Watch my Australian Avocados video"><img src="/cella/v5/partner-australian-avocados.webp" alt="Australian Avocados" width="510" height="142" draggable="false"></a>
          <a class="cl-emblem mark-shiomi cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DIyCo0bz3LG/" aria-label="Watch my Tokyo Bay Shiomi Prince Hotel video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Tokyo Bay Shiomi Prince Hotel" title="Watch my Tokyo Bay Shiomi Prince Hotel video"><img src="/cella/v5/partner-shiomi.webp" alt="Tokyo Bay Shiomi Prince Hotel" width="360" height="242" draggable="false"></a>
          <a class="cl-emblem mark-medium cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DTaEYpsE-HH/" aria-label="Watch my Harris Farm Markets video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Harris Farm Markets" title="Watch my Harris Farm Markets video"><img src="/cella/v5/partner-harris-farm.webp" alt="Harris Farm Markets" width="428" height="130" draggable="false"></a>
          <a class="cl-emblem mark-joji cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DOf52SgEcrf/" aria-label="Watch my bottomless lunch at Jōji" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Jōji" title="Watch my bottomless lunch at Jōji"><img src="/cella/v5/partner-joji.webp" alt="Jōji" width="480" height="285" draggable="false"></a>
          <a class="cl-emblem mark-dark cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DV8VGaJk66E/" aria-label="Watch my Wingboy video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Wingboy" title="Watch my Wingboy video"><img src="/cella/v5/partner-wingboy.webp" alt="Wingboy" width="510" height="208" draggable="false"></a>
          <a class="cl-emblem mark-compact cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DE1_9JSxYck/" aria-label="Watch my KALM Bali villa video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="KALM Bali" title="Watch my KALM Bali villa video"><img src="/cella/v5/partner-kalm.webp" alt="KALM Bali" width="317" height="104" draggable="false"></a>
          <span class="cl-emblem mark-compact" data-brand="Ninja" title="Ninja"><img src="/cella/v5/ninja.webp" alt="Ninja" width="300" height="169" draggable="false"></span>
          <a class="cl-emblem mark-short cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DDS9NAbz703/" aria-label="Watch my Masala Kitchen video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Masala Kitchen" title="Watch my Masala Kitchen video"><img src="/cella/v5/partner-masala-kitchen.webp" alt="Masala Kitchen" width="510" height="216" draggable="false"></a>
          <a class="cl-emblem mark-short cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DaKcG9WTCBO/" aria-label="Watch my video for The WEST Journal" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="The WEST Journal" title="Watch my video for The WEST Journal"><img src="/cella/v5/partner-the-west-journal.webp" alt="The WEST Journal" width="290" height="110" draggable="false"></a>
          <a class="cl-emblem mark-seal cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DFhd8H6v3V7/" aria-label="Watch my Jalsa video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="Jalsa" title="Watch my Jalsa video"><img src="/cella/v5/partner-jalsa.webp" alt="Jalsa" width="165" height="132" draggable="false"></a>
          <a class="cl-emblem mark-long cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DLwlC5GTxia/" aria-label="Watch my AT Parramatta video" target="_blank" rel="noopener noreferrer" draggable="false" data-brand="AT Parramatta" title="Watch my AT Parramatta video"><img src="/cella/v5/partner-at-parramatta.webp" alt="AT Parramatta" width="339" height="52" draggable="false"></a>
        </div>
      </div>
    </div>
  </section>
  <section class="cl-work" id="cl-work" aria-labelledby="cl-work-title">
    <div class="cl-work-head">
      <h2 id="cl-work-title"><span class="cl-ink"><img alt="My work" width="1247" height="360" src="/cella/v5/work.svg"></span></h2>
      <div class="cl-arrows">
        <button type="button" class="cl-previous cl-round cursor-interaction" aria-controls="cl-reels" aria-label="Previous brand"><svg data-lucide="chevron-down" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>
        <button type="button" class="cl-next cl-round cursor-interaction" aria-controls="cl-reels" aria-label="Next brand"><svg data-lucide="chevron-down" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>
      </div>
    </div>
    <div class="cl-deck" id="cl-reels" role="region" aria-label="Brand videos" aria-roledescription="carousel">
      <a class="cl-sample cl-paddys cursor-interaction" href="https://www.instagram.com/reel/DgucgWUTyOY/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Paddy’s Markets, Meet the stallholders on Instagram">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Market</span><span class="cl-ink"><img alt="mornings" width="1122" height="360" src="/cella/v5/mornings.svg"></span></div>
        <div class="cl-caption"><div><strong>Paddy’s Markets</strong><small>Meet the stallholders</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-merivale cursor-interaction" href="https://www.instagram.com/reel/DCi4bvXRMNK/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Merivale, Crab night at Good Luck on Instagram">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Crab</span><span class="cl-ink"><img alt="night" width="663" height="360" src="/cella/v5/night.svg"></span></div>
        <div class="cl-caption"><div><strong>Merivale</strong><small>Crab night at Good Luck</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-drive cursor-interaction" href="https://www.tiktok.com/@cella.channel/video/7694476693469154581" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Uber x Australian Red Cross, Clothing drive">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Clothing</span><span class="cl-ink"><img alt="drive" width="654" height="360" src="/cella/v5/drive.svg"></span></div>
        <div class="cl-caption"><div><strong>Uber x Australian Red Cross</strong><small>Clothing drive</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-milford cursor-interaction" href="https://www.instagram.com/reel/C_FfYv1qBgr/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Pure Milford, A day on Milford Sound on Instagram">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Milford</span><span class="cl-ink"><img alt="Sound" width="798" height="360" src="/cella/v5/sound.svg"></span></div>
        <div class="cl-caption"><div><strong>Pure Milford</strong><small>A day on Milford Sound</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-kitchenaid cursor-interaction" href="https://www.instagram.com/reel/DThnydbk8Eg/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch the KitchenAid mango granita recipe on Instagram">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Mango</span><span class="cl-ink"><img alt="granita" width="899" height="360" src="/cella/v5/granita.svg"></span></div>
        <div class="cl-caption"><div><strong>KitchenAid</strong><small>Mango granita</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-barangaroo cursor-interaction" href="https://www.instagram.com/reel/DO5dyI0kwqZ/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Placemaking NSW, Lunch in Barangaroo on Instagram">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Lunch in</span><span class="cl-ink"><img alt="Barangaroo" width="1398" height="360" src="/cella/v5/barangaroo.svg"></span></div>
        <div class="cl-caption"><div><strong>Placemaking NSW</strong><small>Lunch in Barangaroo</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-dubai cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DSmORkJk8Hn/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Bucks Afloat, A day on the water in Dubai">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Dubai</span><span class="cl-ink"><img alt="Marina" width="956" height="360" src="/cella/v5/marina.svg"></span></div>
        <div class="cl-caption"><div><strong>Bucks Afloat</strong><small>A day on the water in Dubai</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-kings cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DRtxtAHExxb/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch the Kings Cross Quarter neighbourhood guide on Instagram">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Kings</span><span class="cl-ink"><img alt="Cross" width="705" height="360" src="/cella/v5/cross.svg"></span></div>
        <div class="cl-caption"><div><strong>Kings Cross Quarter</strong><small>Neighbourhood guide</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-vibe cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DZ9kCw-zkxP/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Vibe Hotels in Darling Harbour">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Winter</span><span class="cl-ink"><img alt="weekend" width="1089" height="360" src="/cella/v5/weekend.svg"></span></div>
        <div class="cl-caption"><div><strong>Vibe Hotels</strong><small>Darling Harbour in winter</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-milk cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DGNTQ2nROX5/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch MILKRUN’s strawberry matcha pop-up">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Strawberry</span><span class="cl-ink"><img alt="matcha" width="898" height="360" src="/cella/v5/matcha.svg"></span></div>
        <div class="cl-caption"><div><strong>MILKRUN</strong><small>Strawberry matcha pop-up</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-yumcha cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DQh6aRFEyht/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Chin Chin Sydney, Yum cha in Surry Hills">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Yum</span><span class="cl-ink"><img alt="cha" width="454" height="360" src="/cella/v5/yumcha.svg"></span></div>
        <div class="cl-caption"><div><strong>Chin Chin Sydney</strong><small>Yum cha in Surry Hills</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-beef cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DKt5zh5TCNu/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Australian Beef birria tacos">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Birria</span><span class="cl-ink"><img alt="tacos" width="681" height="360" src="/cella/v5/tacos.svg"></span></div>
        <div class="cl-caption"><div><strong>Australian Beef</strong><small>Birria tacos</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-quest cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DToSyUfk7x2/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Quest at Sydney Olympic Park">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Sydney</span><span class="cl-ink"><img alt="stay" width="569" height="360" src="/cella/v5/stay.svg"></span></div>
        <div class="cl-caption"><div><strong>Quest</strong><small>A night at Olympic Park</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-wing cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DV8VGaJk66E/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Wingboy’s Wednesday wings">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Wednesday</span><span class="cl-ink"><img alt="wings" width="736" height="360" src="/cella/v5/wings.svg"></span></div>
        <div class="cl-caption"><div><strong>Wingboy</strong><small>Wednesday wings</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-lamb cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DJqqq4dTLG-/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch my Australian Lamb souvlaki video">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Lamb</span><span class="cl-ink"><img alt="souvlaki" width="1067" height="360" src="/cella/v5/souvlaki.svg"></span></div>
        <div class="cl-caption"><div><strong>Australian Lamb</strong><small>Souvlaki at two Sydney restaurants</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
      <a class="cl-sample cl-goog cursor-interaction" href="https://www.instagram.com/cella.channel/reel/DMIJ1koT_Ac/" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="Watch Google Gemini at Paddy’s Markets">
        <div class="cl-art" aria-hidden="true"><span class="cl-bill">Fresh</span><span class="cl-ink"><img alt="finds" width="621" height="360" src="/cella/v5/finds.svg"></span></div>
        <div class="cl-caption"><div><strong>Google</strong><small>Gemini at Paddy’s Markets</small></div><span class="cl-play"><svg data-lucide="play" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></span></div>
      </a>
    </div>
  </section>
  <section class="cl-partner" id="cl-analytics" aria-labelledby="cl-stats-heading">
    <div>
      <h2 id="cl-stats-heading" class="cl-ink"><img src="/cella/v5/stats.svg" alt="My stats" width="1213" height="360"></h2>
      <p>See my Instagram and TikTok views for 30 or 90 days.</p>
    </div>
    <a class="cl-pill cl-gate" href="/analytics">Request access</a>

  </section>
  <section class="cl-journey" id="cl-shop" aria-labelledby="cl-trips-title">
    <div class="cl-postcard">
      <img src="/cella/v5/street.webp" alt="On a tree-lined street" width="1152" height="1536" loading="lazy">
      <img src="/cella/v5/breakfast.webp" alt="Pancakes with berries, banana and cream" width="960" height="1280" loading="lazy">
    </div>
    <div class="cl-copy" id="discount-codes">
      <h2 id="cl-trips-title" class="cl-ink"><img alt="Discount codes" src="/cella/v5/discount.svg" width="1907" height="360"></h2>
      <div class="cl-offer">
        <a class="cl-store cursor-interaction" href="https://www.klook.com/kreatorshop/heycella?aid=136737" target="_blank" rel="sponsored noopener noreferrer">
          <span class="cl-offer-title">My Klook shop<svg data-lucide="external-link" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></span>
          <span>Bali, Tokyo and New York</span>
        </a>
        <button class="cl-coupon cursor-interaction" type="button" aria-label="Copy Klook discount code CELLAFOODKLOOK">
          <span class="cl-token">CELLAFOODKLOOK</span>
          <span class="cl-clip"><svg data-lucide="copy" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><svg data-lucide="check" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>Copy</span></span>
        </button>
      </div>
      <div class="cl-offer">
        <a class="cl-store cursor-interaction" href="https://holafly.sjv.io/c/6122052/2006335/24764" target="_blank" rel="sponsored noopener noreferrer">
          <span class="cl-offer-title">Holafly eSIMs<svg data-lucide="external-link" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></span>
          <span>Mobile data overseas</span>
        </a>
        <button class="cl-coupon cursor-interaction" type="button" aria-label="Copy Holafly discount code CELLAHOLAFLY">
          <span class="cl-token">CELLAHOLAFLY</span>
          <span class="cl-clip"><svg data-lucide="copy" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg><svg data-lucide="check" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>Copy</span></span>
        </button>
      </div>
      <p class="cl-feedback" role="status" aria-live="polite"></p>
      <small>I may earn a commission when you use these links.</small>
    </div>
  </section>
  <section class="cl-guides" aria-labelledby="cl-guides-heading">
    <h2 id="cl-guides-heading" class="cl-ink"><img alt="My guides" width="1387" height="360" src="/cella/v5/guides.svg"></h2>
    <div class="cl-editions">
      <article class="cl-book cl-date">
        <div class="cl-cover">
          <span class="cl-eyebrow">Sydney</span>
          <h3>Sydney date<br>nights, sorted.</h3>
          <span class="cl-tag">A$29</span>
        </div>
        <p>Eight date ideas in Sydney. Each includes dinner, a budget for two and a plan for wet weather.</p>
        <details>
          <summary class="cursor-interaction">Preview a date</summary>
          <div class="cl-inside">
            <strong>ANTE, Newtown</strong>
            <p>Walk from Newtown Station along King Street. Arrive early to get a table. I’d order the katsu and the mushroom noodles.</p>
            <p>Allow two to three hours. Budget A$150 to A$220 for two. Check the opening hours before you go.</p>
            <span>Guide with search tool. A$29.</span>
          </div>
        </details>
        <small class="cl-sale" id="cl-sydney-buy">Available soon</small>
      </article>
      <article class="cl-book cl-market">
        <div class="cl-cover">
          <span class="cl-eyebrow">Sydney markets</span>
          <h3>My market<br>shopping guide.</h3>
          <span class="cl-tag">PDF</span>
        </div>
        <p>See what I paid for nine items. Use the worksheet to compare my prices with yours.</p>
        <details>
          <summary class="cursor-interaction">See sample prices</summary>
          <div class="cl-inside">
            <strong>What I paid at the markets</strong>
            <p>In November 2026, I paid $5.70 for 475 g of cherries. I paid $1.80 for 400 g of peaches and $2 for a rockmelon.</p>
            <p>Add travel and parking to the market total. Compare this with the cost of buying the same items near home.</p>
            <span>Three pages. All prices are in Australian dollars.</span>
          </div>
        </details>
        <small class="cl-sale" id="cl-market-buy">Available soon</small>
      </article>
    </div>
  </section>
  <section class="cl-letter" id="cl-news" aria-labelledby="cl-letter-title">
    <div>
      <h2 id="cl-letter-title"><span class="cl-print">After Hours</span><span class="cl-ink"><img alt="with Cella" width="1339" height="360" src="/cella/v5/with.svg"></span></h2>
    </div>
    <div>
      <p>I work full time and make videos after hours. I write about pay, career decisions and how I fit both jobs into my week.</p>
      <a class="cl-pill cursor-interaction" href="https://substack.com/@heycella" target="_blank" rel="noopener noreferrer">Subscribe on Substack</a>
    </div>
  </section>
  <section class="cl-index" id="cl-social" aria-labelledby="cl-my-links">
    <div class="cl-sign">
      <h2 class="cl-ink" id="cl-my-links"><img alt="My links" width="1223" height="360" src="/cella/v5/links.svg"></h2>
      <div class="cl-printout" aria-hidden="true">
        <div class="cl-window">
          <img alt="" src="/cella/v5/dinner.webp" class="cl-current" loading="lazy">
          <img alt="" src="/cella/v5/breakfast.webp" loading="lazy">
          <img alt="" src="/cella/v5/street.webp" loading="lazy">
          <img alt="" src="/cella/v5/cella.webp" loading="lazy">
        </div>
      </div>
    </div>
    <div class="cl-list">
      <a class="cl-link cursor-interaction" href="https://www.instagram.com/cella.channel/" target="_blank" rel="noopener noreferrer" draggable="false">
        <span class="cl-name">Instagram</span><span class="cl-handle">@cella.channel</span>
      </a>
      <a class="cl-link cursor-interaction" href="https://www.tiktok.com/@cella.channel/" target="_blank" rel="noopener noreferrer" draggable="false">
        <span class="cl-name">TikTok</span><span class="cl-handle">@cella.channel</span>
      </a>
      <a class="cl-link cursor-interaction" href="https://www.youtube.com/@cellas.channel" target="_blank" rel="noopener noreferrer" draggable="false">
        <span class="cl-name">YouTube</span><span class="cl-handle">@cellas.channel</span>
      </a>
      <a class="cl-link cursor-interaction" href="https://www.facebook.com/cellas.channel" target="_blank" rel="noopener noreferrer" draggable="false">
        <span class="cl-name">Facebook</span><span class="cl-handle">Cella’s Channel</span>
      </a>
    </div>
  </section>
  <footer class="cl-end" id="cl-contact">
    <h2 class="cl-ink"><img alt="Let’s talk" width="1262" height="360" src="/cella/v5/talk.svg"></h2>
    <div class="cl-contact">
      <a href="mailto:info@heycella.com" class="cl-email cursor-interaction">info@heycella.com</a>
      <a href="#cl-home" aria-label="Back to top" class="cl-round cursor-interaction"><svg data-lucide="chevron-down" aria-hidden="true"  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></a>
    </div>
  </footer>
</div>
`
