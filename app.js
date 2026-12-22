/**
 * ============================================================================
 * PERSONAL SITE INTERACTIVITY — ANANTH SUBBA
 * Powers:
 * - Clean tab navigation (#home, #experience, #journey, #media, #journal, #advocacy, #contact)
 * - Simple 4-section Home tab inspired by deepakpitta.com with real uploaded audio button
 * - Reading & accessibility options (persisted in localStorage, eye-gaze friendly)
 * - Work experience filters & expandable timeline + print/PDF resume
 * - Audio player (MP3/M4A/WAV + sticky mini-player + playback speed + transcripts)
 * - Video lightbox modal & Journal reader modal
 * ============================================================================
 */

(function () {
  "use strict";

  const CONTENT = window.SITE_CONTENT;
  if (!CONTENT) {
    console.error("SITE_CONTENT is missing. Check that data/content.js loaded.");
    return;
  }

  const VALID_TABS = ["home", "experience", "journey", "contact"];
  const STORAGE_KEY = "ananth-site-a11y-prefs";
  const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

  const PLAY_SVG =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"></path></svg>';
  const PAUSE_SVG =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1"></rect><rect x="13.5" y="5" width="4" height="14" rx="1"></rect></svg>';
  const CHEVRON_SVG =
    '<svg class="icon chevron" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';
  const EXTERNAL_SVG =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>';

  const state = {
    activeTab: "home",
    experienceFilter: "All",
    journalFilter: "All",
    playbackRate: 1,
    activeNoteId: null,
    isPlaying: false,
    lastFocusedEl: null,
  };

  const audioEl = document.getElementById("audio-element");
  const announcer = document.getElementById("sr-announcer");

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = "";
    setTimeout(() => {
      announcer.textContent = message;
    }, 30);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(seconds) {
    const safe = Math.max(0, Math.floor(seconds || 0));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  function parseYouTubeEmbed(url) {
    if (!url) return "";
    try {
      const parsed = new URL(url);
      let id = "";
      if (parsed.hostname.includes("youtu.be")) {
        id = parsed.pathname.slice(1).split("/")[0];
      } else if (parsed.searchParams.get("v")) {
        id = parsed.searchParams.get("v");
      } else if (parsed.pathname.includes("/embed/")) {
        id = parsed.pathname.split("/embed/")[1].split("/")[0];
      } else if (parsed.pathname.includes("/shorts/")) {
        id = parsed.pathname.split("/shorts/")[1].split("/")[0];
      }
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0` : "";
    } catch {
      return "";
    }
  }

  function parseVimeoEmbed(url) {
    if (!url) return "";
    const match = String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return match ? `https://player.vimeo.com/video/${match[1]}` : "";
  }

  function createWaveformHeights(seedText, barCount = 34) {
    let hash = 0;
    for (let i = 0; i < seedText.length; i++) {
      hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
    }
    const bars = [];
    for (let i = 0; i < barCount; i++) {
      hash = (hash * 1664525 + 1013904223) >>> 0;
      const rand = (hash % 100) / 100;
      const envelope = Math.sin((i / (barCount - 1)) * Math.PI);
      bars.push(Math.min(100, Math.round(22 + (rand * 46 + envelope * 30))));
    }
    return bars;
  }

  /* --------------------------------------------------------------------------
     Tab Switching
     -------------------------------------------------------------------------- */

  function setActiveTab(tabName, updateHash = true) {
    const tab = VALID_TABS.includes(tabName) ? tabName : "home";
    state.activeTab = tab;

    document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
      panel.hidden = panel.getAttribute("data-tab-panel") !== tab;
    });

    document.querySelectorAll("[data-tab-link]").forEach((link) => {
      const target = link.getAttribute("data-tab-link");
      if (link.classList.contains("nav-link") || link.classList.contains("mobile-nav__link")) {
        if (target === tab) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
    });

    if (updateHash && window.location.hash !== `#${tab}`) {
      history.replaceState(null, "", `#${tab}`);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* --------------------------------------------------------------------------
     Populate Content
     -------------------------------------------------------------------------- */

  function populateStaticContent() {
    const { profile, meta, homeSections, resumeSummary, mndJourney, advocacy, contact } = CONTENT;

    document.title = meta.siteTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);

    // Optional notice banner
    const banner = document.getElementById("template-banner");
    const dismissed = sessionStorage.getItem("template-banner-dismissed") === "1";
    if (CONTENT.showTemplateBanner && !dismissed && banner) {
      banner.hidden = false;
    }

    // Header
    document.getElementById("brand-monogram").textContent = profile.monogram;
    document.getElementById("brand-name").textContent = profile.fullName;

    // Home Tab — Simple Profile + 4 Clean Sections
    const avatar = document.getElementById("home-avatar");
    avatar.src = profile.heroImage;
    avatar.alt = profile.heroImageAlt;
    document.getElementById("home-name").textContent = profile.fullName;
    document.getElementById("home-role").textContent = `${profile.roleLine} · ${profile.location}`;
    document.getElementById("home-bio").textContent = profile.intro;
    document.getElementById("home-linkedin-link").href = profile.linkedinUrl;
    const homeIg = document.getElementById("home-instagram-link");
    if (homeIg && profile.instagramUrl) {
      homeIg.href = profile.instagramUrl;
    }

    const welcomeNote = CONTENT.voiceNotes.find((n) => n.id === profile.welcomeAudioId) || CONTENT.voiceNotes[0];
    if (welcomeNote) {
      document.getElementById("home-audio-title").textContent = welcomeNote.title;
      document.getElementById("home-audio-time").textContent = `0:00 / ${welcomeNote.duration}`;
    }

    document.getElementById("home-sections").innerHTML = homeSections
      .map(
        (sec) => `
        <section class="home-section">
          <div class="home-section__head">
            <h2 class="home-section__title">${escapeHtml(sec.heading)}</h2>
            ${
              sec.linkTab
                ? `<a href="#${escapeHtml(sec.linkTab)}" class="home-section__more" data-tab-link="${escapeHtml(sec.linkTab)}">${escapeHtml(sec.linkLabel || "More →")}</a>`
                : ""
            }
          </div>
          <ul class="home-points">
            ${sec.points
              .map(
                (pt) => `<li><strong>${escapeHtml(pt.lead)}:</strong> ${escapeHtml(pt.text)}</li>`
              )
              .join("")}
          </ul>
        </section>`
      )
      .join("");

    // Print header
    document.getElementById("print-name").textContent = profile.fullName;
    document.getElementById("print-role").textContent = profile.roleLine;
    document.getElementById("print-meta").textContent = `${profile.location} · ${profile.email}`;

    // Experience summary
    document.getElementById("resume-heading").textContent = resumeSummary.heading;
    document.getElementById("resume-lead").textContent = resumeSummary.lead;
    document.getElementById("resume-statement").textContent = resumeSummary.statement;
    if (profile.resumePdfUrl) {
      document.getElementById("print-resume-label").textContent = "Download Resume PDF";
    }

    // Skills
    document.getElementById("skills-grid").innerHTML = CONTENT.skills
      .map(
        (group) => `
        <div class="skill-group">
          <h4 class="skill-group__title">${escapeHtml(group.category)}</h4>
          <ul class="skill-group__list">
            ${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");

    // Education & Recognition
    document.getElementById("education-list").innerHTML = resumeSummary.education
      .map(
        (edu) => `
        <li>
          <p class="edu-item__degree">${escapeHtml(edu.degree)}</p>
          <p class="edu-item__meta">${escapeHtml(edu.institution)} · ${escapeHtml(edu.period)}</p>
          <p class="edu-item__notes">${escapeHtml(edu.notes)}</p>
        </li>`
      )
      .join("");

    document.getElementById("awards-list").innerHTML = resumeSummary.awards
      .map((award) => `<li>${escapeHtml(award)}</li>`)
      .join("");

    // MND Journey
    document.getElementById("journey-heading").textContent = mndJourney.heading;
    document.getElementById("journey-lead").textContent = mndJourney.lead;
    const jBanner = document.getElementById("journey-banner-image");
    jBanner.src = mndJourney.bannerImage;
    jBanner.alt = mndJourney.bannerAlt;
    document.getElementById("journey-banner-caption").textContent = mndJourney.bannerCaption;
    document.getElementById("journey-quote").textContent = mndJourney.pullQuote;

    document.getElementById("journey-timeline").innerHTML = mndJourney.milestones
      .map((step) => {
        const linkedBtn = step.voiceNoteId
          ? `<div class="journey-step__action">
               <button type="button" class="btn btn--secondary btn--sm" data-play-note="${escapeHtml(step.voiceNoteId)}">
                 ${PLAY_SVG}
                 <span>Play audio message</span>
               </button>
             </div>`
          : "";
        return `
        <article class="journey-step">
          <div class="journey-step__header">
            <span class="journey-step__date">${escapeHtml(step.date)}</span>
            <span class="journey-step__category">${escapeHtml(step.category)}</span>
          </div>
          <h3 class="journey-step__title">${escapeHtml(step.title)}</h3>
          <p class="journey-step__body">${escapeHtml(step.body)}</p>
          ${linkedBtn}
        </article>`;
      })
      .join("");

    // Advocacy
    document.getElementById("advocacy-heading").textContent = advocacy.heading;
    document.getElementById("advocacy-lead").textContent = advocacy.lead;

    const fr = advocacy.fundraiser;
    document.getElementById("fundraiser-card").innerHTML = `
      <div class="fundraiser-card__content">
        <p class="eyebrow">${escapeHtml(fr.eyebrow)}</p>
        <h3 class="fundraiser-card__title">${escapeHtml(fr.title)}</h3>
        <p class="fundraiser-card__desc">${escapeHtml(fr.description)}</p>
        <p class="fundraiser-card__note">${escapeHtml(fr.note)}</p>
      </div>
      <a href="${escapeHtml(fr.url)}" class="btn btn--primary" target="_blank" rel="noopener noreferrer">
        <span>${escapeHtml(fr.ctaLabel)}</span>
        ${EXTERNAL_SVG}
      </a>`;

    document.getElementById("orgs-grid").innerHTML = advocacy.organisations
      .map(
        (org) => `
        <article class="org-card">
          <span class="org-card__region">${escapeHtml(org.region)}</span>
          <h3 class="org-card__name">${escapeHtml(org.name)}</h3>
          <p class="org-card__desc">${escapeHtml(org.description)}</p>
          <a href="${escapeHtml(org.url)}" class="org-card__link" target="_blank" rel="noopener noreferrer">
            <span>Visit website</span>
            ${EXTERNAL_SVG}
          </a>
        </article>`
      )
      .join("");

    // Contact
    document.getElementById("contact-heading").textContent = contact.heading;
    document.getElementById("contact-lead").textContent = contact.lead;
    document.getElementById("contact-note").textContent = contact.responseNote;

    const emailLink = document.getElementById("contact-email-link");
    emailLink.href = `mailto:${profile.email}`;
    emailLink.textContent = profile.email;

    document.getElementById("social-links").innerHTML = profile.socials
      .map(
        (s) =>
          `<a href="${escapeHtml(s.url)}" class="social-link" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
      )
      .join("");

    // Footer
    document.getElementById("footer-brand").textContent = profile.fullName;
    document.getElementById("footer-note").textContent = CONTENT.footerNote;
  }

  /* --------------------------------------------------------------------------
     Work Experience Filters & Timeline
     -------------------------------------------------------------------------- */

  function renderExperienceFilters() {
    const focuses = ["All", ...new Set(CONTENT.workExperience.map((r) => r.focus))];
    document.getElementById("experience-filters").innerHTML = focuses
      .map(
        (focus) => `
        <button type="button" class="filter-btn" data-exp-filter="${escapeHtml(focus)}" aria-pressed="${
          state.experienceFilter === focus
        }">${escapeHtml(focus)}</button>`
      )
      .join("");
  }

  function renderExperienceTimeline() {
    const items =
      state.experienceFilter === "All"
        ? CONTENT.workExperience
        : CONTENT.workExperience.filter((r) => r.focus === state.experienceFilter);

    document.getElementById("experience-timeline").innerHTML = items
      .map((item, idx) => {
        const isOpen = idx === 0;
        const detailsId = `details-${item.id}`;
        const voiceBtn = item.voiceNoteId
          ? `<button type="button" class="text-btn" data-play-note="${escapeHtml(item.voiceNoteId)}">Play audio message</button>`
          : "";
        return `
        <article class="timeline-item">
          <div class="timeline-item__meta">
            <span class="timeline-item__period">${escapeHtml(item.period)}</span>
            <span class="timeline-item__location">${escapeHtml(item.location)}</span>
          </div>
          <div class="timeline-item__body">
            <h3 class="timeline-item__role">${escapeHtml(item.role)}</h3>
            <p class="timeline-item__company">${escapeHtml(item.company)}</p>
            <p class="timeline-item__summary">${escapeHtml(item.summary)}</p>
            <div class="timeline-item__actions">
              <button type="button" class="timeline-toggle" aria-expanded="${isOpen}" aria-controls="${escapeHtml(detailsId)}" data-toggle-details="${escapeHtml(detailsId)}">
                <span>${isOpen ? "Hide highlights" : "Show highlights"}</span>
                ${CHEVRON_SVG}
              </button>
              ${voiceBtn}
            </div>
            <div class="timeline-details" id="${escapeHtml(detailsId)}" ${isOpen ? "" : "hidden"}>
              <ul>
                ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
              <ul class="tag-list" aria-label="Skills and focus areas">
                ${item.tags.map((t) => `<li class="tag">${escapeHtml(t)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     Audio Player (Real MP3 / M4A / WAV playback + Home inline bar + Mini-player)
     -------------------------------------------------------------------------- */

  function renderVoiceNotes() {
    document.getElementById("voice-notes-list").innerHTML = CONTENT.voiceNotes
      .map((note) => {
        const bars = createWaveformHeights(note.id, 36);
        const driveLink = note.driveSourceUrl
          ? ` · <a href="${escapeHtml(note.driveSourceUrl)}" target="_blank" rel="noopener noreferrer">Source on Google Drive</a>`
          : "";
        return `
        <article class="voice-card" id="card-${escapeHtml(note.id)}" data-note-card="${escapeHtml(note.id)}">
          <div class="voice-card__top">
            <button type="button" class="player-circle-btn" data-play-note="${escapeHtml(note.id)}" aria-label="Play audio: ${escapeHtml(note.title)}">
              ${PLAY_SVG}
            </button>
            <div class="voice-card__meta">
              <div class="voice-card__eyebrow">
                <span class="voice-card__cat">${escapeHtml(note.category)}</span>
                <span>${escapeHtml(note.date)}${driveLink}</span>
              </div>
              <h4 class="voice-card__title">${escapeHtml(note.title)}</h4>
              <p class="voice-card__summary">${escapeHtml(note.summary)}</p>
            </div>
            <span class="voice-card__duration" data-note-duration="${escapeHtml(note.id)}">${escapeHtml(note.duration)}</span>
          </div>

          <div class="voice-card__player-row">
            <span class="time-label" data-note-elapsed="${escapeHtml(note.id)}">0:00</span>
            <div class="waveform-bars" data-waveform="${escapeHtml(note.id)}" aria-hidden="true">
              ${bars
                .map((h, i) => `<span class="waveform-bar" data-bar-idx="${i}" style="height:${h}%"></span>`)
                .join("")}
            </div>
            <span class="time-label" data-note-total="${escapeHtml(note.id)}">${escapeHtml(note.duration)}</span>
          </div>

          <details class="transcript-box">
            <summary>Read transcript</summary>
            <p>${escapeHtml(note.transcript)}</p>
          </details>
        </article>`;
      })
      .join("");
  }

  function getActiveNote() {
    return CONTENT.voiceNotes.find((n) => n.id === state.activeNoteId) || null;
  }

  function updatePlayerUI() {
    const note = getActiveNote();
    const miniPlayer = document.getElementById("mini-player");
    const homePlayBtn = document.getElementById("home-play-audio-btn");
    const homeTimeEl = document.getElementById("home-audio-time");
    const homeSlider = document.getElementById("home-audio-slider");

    const welcomeId = CONTENT.profile.welcomeAudioId || CONTENT.voiceNotes[0]?.id;
    const welcomeNote = CONTENT.voiceNotes.find((n) => n.id === welcomeId);
    const playingWelcome = state.activeNoteId === welcomeId && state.isPlaying;

    const current = audioEl.currentTime || 0;
    const total = Number.isFinite(audioEl.duration) && audioEl.duration > 0
      ? audioEl.duration
      : (note?.durationSeconds || welcomeNote?.durationSeconds || 1);
    const pct = total > 0 ? Math.min(100, (current / total) * 100) : 0;

    // Sync Home Audio Bar
    if (homePlayBtn) {
      homePlayBtn.innerHTML = `${playingWelcome ? PAUSE_SVG : PLAY_SVG}<span id="home-play-audio-label">${
        playingWelcome ? "Pause Audio" : "Play Audio"
      }</span>`;
      homePlayBtn.setAttribute("aria-label", playingWelcome ? "Pause audio message" : "Play audio message");
    }
    if (welcomeNote && homeTimeEl && homeSlider) {
      if (state.activeNoteId === welcomeId) {
        homeTimeEl.textContent = `${formatTime(current)} / ${formatTime(total)}`;
        homeSlider.value = String(Math.round(pct));
      } else {
        homeTimeEl.textContent = `0:00 / ${welcomeNote.duration}`;
        homeSlider.value = "0";
      }
    }

    // Sync Audio & Video tab cards
    document.querySelectorAll("[data-note-card]").forEach((card) => {
      const id = card.getAttribute("data-note-card");
      const active = id === state.activeNoteId;
      card.classList.toggle("is-active", active);
      const btn = card.querySelector(".player-circle-btn");
      if (btn) {
        const playingThis = active && state.isPlaying;
        btn.innerHTML = playingThis ? PAUSE_SVG : PLAY_SVG;
        const nObj = CONTENT.voiceNotes.find((n) => n.id === id);
        btn.setAttribute("aria-label", `${playingThis ? "Pause" : "Play"} audio: ${nObj ? nObj.title : ""}`);
      }
    });

    if (!note) {
      miniPlayer.hidden = true;
      document.body.classList.remove("has-mini-player");
      return;
    }

    // Sync Sticky Mini-Player
    miniPlayer.hidden = false;
    document.body.classList.add("has-mini-player");
    document.getElementById("mini-title").textContent = note.title;
    document.getElementById("mini-subtitle").textContent = `${note.category} · ${note.date}`;

    const miniPlayBtn = document.getElementById("mini-play-btn");
    miniPlayBtn.innerHTML = state.isPlaying ? PAUSE_SVG : PLAY_SVG;
    miniPlayBtn.setAttribute("aria-label", state.isPlaying ? "Pause audio" : "Play audio");
    document.getElementById("mini-speed-btn").textContent = `${state.playbackRate}×`;
    document.getElementById("mini-current-time").textContent = formatTime(current);
    document.getElementById("mini-total-time").textContent = formatTime(total);
    document.getElementById("mini-progress").value = String(Math.round(pct));

    const elapsedEl = document.querySelector(`[data-note-elapsed="${note.id}"]`);
    if (elapsedEl) elapsedEl.textContent = formatTime(current);
    const totalEl = document.querySelector(`[data-note-total="${note.id}"]`);
    if (totalEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      totalEl.textContent = formatTime(audioEl.duration);
    }
    const durEl = document.querySelector(`[data-note-duration="${note.id}"]`);
    if (durEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      durEl.textContent = formatTime(audioEl.duration);
    }

    const waveEl = document.querySelector(`[data-waveform="${note.id}"]`);
    if (waveEl) {
      const bars = waveEl.querySelectorAll(".waveform-bar");
      const playedCount = Math.round((pct / 100) * bars.length);
      bars.forEach((bar, i) => bar.classList.toggle("is-played", i < playedCount));
    }
  }

  function toggleVoiceNote(noteId) {
    const note = CONTENT.voiceNotes.find((n) => n.id === noteId);
    if (!note) return;

    if (state.activeNoteId === noteId) {
      if (state.isPlaying) pauseVoiceNote();
      else resumeVoiceNote();
      return;
    }

    audioEl.pause();
    state.activeNoteId = note.id;
    state.isPlaying = true;
    audioEl.src = note.audioUrl;
    audioEl.playbackRate = state.playbackRate;
    audioEl
      .play()
      .then(() => {
        announce(`Playing ${note.title}.`);
        updatePlayerUI();
      })
      .catch(() => {
        state.isPlaying = false;
        updatePlayerUI();
        announce("Could not play audio file. Please check the audio source.");
      });
    updatePlayerUI();
  }

  function pauseVoiceNote() {
    state.isPlaying = false;
    audioEl.pause();
    updatePlayerUI();
    announce("Audio paused.");
  }

  function resumeVoiceNote() {
    const note = getActiveNote();
    if (!note) return;
    state.isPlaying = true;
    audioEl.playbackRate = state.playbackRate;
    audioEl.play().catch(() => {
      state.isPlaying = false;
      updatePlayerUI();
    });
    updatePlayerUI();
    announce(`Resumed ${note.title}.`);
  }

  function seekBy(deltaSeconds) {
    if (!getActiveNote() || !Number.isFinite(audioEl.duration)) return;
    audioEl.currentTime = Math.max(0, Math.min(audioEl.duration, audioEl.currentTime + deltaSeconds));
    updatePlayerUI();
  }

  function seekToPercent(percent) {
    const welcomeId = CONTENT.profile.welcomeAudioId || CONTENT.voiceNotes[0]?.id;
    if (!state.activeNoteId && welcomeId) {
      const note = CONTENT.voiceNotes.find((n) => n.id === welcomeId);
      if (note) {
        state.activeNoteId = note.id;
        audioEl.src = note.audioUrl;
      }
    }
    const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
    if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      audioEl.currentTime = (clamped / 100) * audioEl.duration;
    }
    updatePlayerUI();
  }

  function cyclePlaybackSpeed() {
    const idx = SPEED_OPTIONS.indexOf(state.playbackRate);
    state.playbackRate = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    audioEl.playbackRate = state.playbackRate;
    updatePlayerUI();
    announce(`Playback speed set to ${state.playbackRate}x.`);
  }

  function closeMiniPlayer() {
    audioEl.pause();
    audioEl.currentTime = 0;
    state.isPlaying = false;
    state.activeNoteId = null;
    updatePlayerUI();
    announce("Audio player closed.");
  }

  audioEl.addEventListener("timeupdate", updatePlayerUI);
  audioEl.addEventListener("loadedmetadata", updatePlayerUI);
  audioEl.addEventListener("ended", () => {
    state.isPlaying = false;
    updatePlayerUI();
    announce("Audio finished.");
  });

  /* --------------------------------------------------------------------------
     Videos & Lightbox Modal
     -------------------------------------------------------------------------- */

  function renderVideos() {
    document.getElementById("video-grid").innerHTML = CONTENT.videos
      .map((vid) => {
        const isDemo = !vid.videoUrl && !vid.youtubeUrl && !vid.vimeoUrl;
        return `
        <article class="video-card">
          <button type="button" class="video-poster-btn" data-open-video="${escapeHtml(vid.id)}" aria-label="Watch video: ${escapeHtml(vid.title)}">
            <img src="${escapeHtml(vid.poster)}" alt="${escapeHtml(vid.posterAlt)}" />
            <span class="video-play-overlay" aria-hidden="true">
              <span class="video-play-badge">${PLAY_SVG}</span>
            </span>
            <span class="video-duration-tag">${escapeHtml(vid.duration)}</span>
          </button>
          <div class="video-card__body">
            <div class="video-card__meta">
              <span class="voice-card__cat">${escapeHtml(vid.category)}</span>
              <span>${escapeHtml(vid.date)}</span>
              ${isDemo ? '<span class="demo-chip">Editable slot</span>' : ""}
            </div>
            <h4 class="video-card__title">${escapeHtml(vid.title)}</h4>
            <p class="video-card__desc">${escapeHtml(vid.description)}</p>
            <div>
              <button type="button" class="btn btn--secondary btn--sm" data-open-video="${escapeHtml(vid.id)}">
                ${PLAY_SVG}
                <span>Open video slot</span>
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function openVideoModal(videoId, triggerEl) {
    const vid = CONTENT.videos.find((v) => v.id === videoId);
    if (!vid) return;
    if (state.isPlaying) pauseVoiceNote();

    state.lastFocusedEl = triggerEl || document.activeElement;
    document.getElementById("video-modal-meta").textContent = `${vid.category} · ${vid.date}`;
    document.getElementById("video-modal-title").textContent = vid.title;
    document.getElementById("video-modal-desc").textContent = vid.description;
    document.getElementById("video-modal-transcript").textContent = vid.transcript;

    const playerBox = document.getElementById("video-player-container");
    const ytEmbed = parseYouTubeEmbed(vid.youtubeUrl);
    const vimeoEmbed = parseVimeoEmbed(vid.vimeoUrl);

    if (ytEmbed) {
      playerBox.innerHTML = `<iframe src="${escapeHtml(ytEmbed)}" title="${escapeHtml(vid.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    } else if (vimeoEmbed) {
      playerBox.innerHTML = `<iframe src="${escapeHtml(vimeoEmbed)}" title="${escapeHtml(vid.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    } else if (vid.videoUrl) {
      const track = vid.captionsUrl
        ? `<track kind="captions" src="${escapeHtml(vid.captionsUrl)}" srclang="en" label="English" default />`
        : "";
      playerBox.innerHTML = `<video controls playsinline poster="${escapeHtml(vid.poster)}"><source src="${escapeHtml(vid.videoUrl)}" />${track}Your browser does not support video playback.</video>`;
    } else {
      playerBox.innerHTML = `
        <div class="video-demo-placeholder">
          <img src="${escapeHtml(vid.poster)}" alt="${escapeHtml(vid.posterAlt)}" />
          <div class="video-demo-placeholder__card">
            <h3>Video ready for your link</h3>
            <p>Drop an <strong>.mp4</strong> into <code>media/</code> or paste a YouTube / Vimeo link inside <code>data/content.js</code> under <code>videos</code>.</p>
          </div>
        </div>`;
    }

    const modal = document.getElementById("video-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  /* --------------------------------------------------------------------------
     Journal Filters & Reader Modal
     -------------------------------------------------------------------------- */

  function renderJournalFilters() {
    const categories = ["All", ...new Set(CONTENT.journal.map((j) => j.category))];
    document.getElementById("journal-filters").innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="filter-btn" data-journal-filter="${escapeHtml(cat)}" aria-pressed="${
          state.journalFilter === cat
        }">${escapeHtml(cat)}</button>`
      )
      .join("");
  }

  function renderJournalList() {
    const entries =
      state.journalFilter === "All"
        ? CONTENT.journal
        : CONTENT.journal.filter((j) => j.category === state.journalFilter);

    document.getElementById("journal-list").innerHTML = entries
      .map(
        (entry) => `
        <article class="journal-item">
          <div class="journal-item__date">${escapeHtml(entry.date)}<br /><span>${escapeHtml(entry.readTime)}</span></div>
          <div>
            <span class="journal-item__category">${escapeHtml(entry.category)}</span>
            <h3 class="journal-item__title">${escapeHtml(entry.title)}</h3>
            <p class="journal-item__excerpt">${escapeHtml(entry.excerpt)}</p>
          </div>
          <div>
            <button type="button" class="btn btn--secondary btn--sm" data-open-journal="${escapeHtml(entry.id)}">Read note</button>
          </div>
        </article>`
      )
      .join("");
  }

  function openJournalModal(entryId, triggerEl) {
    const entry = CONTENT.journal.find((j) => j.id === entryId);
    if (!entry) return;

    state.lastFocusedEl = triggerEl || document.activeElement;
    document.getElementById("journal-modal-meta").textContent = `${entry.category} · ${entry.date} · ${entry.readTime}`;
    document.getElementById("journal-modal-title").textContent = entry.title;

    const body = document.getElementById("journal-modal-body");
    const paragraphs = entry.content.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const voiceBtn = entry.voiceNoteId
      ? `<p><button type="button" class="btn btn--secondary btn--sm" data-play-note="${escapeHtml(entry.voiceNoteId)}">${PLAY_SVG}<span>Play audio message</span></button></p>`
      : "";
    body.innerHTML = voiceBtn + paragraphs;

    const modal = document.getElementById("journal-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modalId === "video-modal") {
      document.getElementById("video-player-container").innerHTML = "";
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  /* --------------------------------------------------------------------------
     Accessibility Preferences
     -------------------------------------------------------------------------- */

  const DEFAULT_PREFS = {
    textSize: "default",
    contrast: "warm",
    motion: "standard",
    targets: "standard",
  };

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return { ...DEFAULT_PREFS, ...saved };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  function applyPrefs(prefs, save = true) {
    const root = document.documentElement;
    root.setAttribute("data-text-size", prefs.textSize);
    root.setAttribute("data-contrast", prefs.contrast);
    root.setAttribute("data-motion", prefs.motion);
    root.setAttribute("data-targets", prefs.targets);

    document.querySelectorAll("[data-setting]").forEach((btn) => {
      const setting = btn.getAttribute("data-setting");
      const value = btn.getAttribute("data-value");
      btn.setAttribute("aria-pressed", String(prefs[setting] === value));
    });

    if (save) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch {
        // Ignore storage errors
      }
    }
  }

  function handleResumePrint() {
    if (CONTENT.profile.resumePdfUrl) {
      window.open(CONTENT.profile.resumePdfUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.print();
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */

  function bindEvents() {
    const dismissBtn = document.getElementById("dismiss-banner-btn");
    if (dismissBtn) {
      dismissBtn.addEventListener("click", () => {
        document.getElementById("template-banner").hidden = true;
        sessionStorage.setItem("template-banner-dismissed", "1");
      });
    }

    // Accessibility panel
    const a11yBtn = document.getElementById("a11y-toggle-btn");
    const a11yPanel = document.getElementById("a11y-panel");
    const a11yClose = document.getElementById("a11y-close-btn");
    const a11yReset = document.getElementById("a11y-reset-btn");

    function setA11yOpen(open) {
      a11yPanel.hidden = !open;
      a11yBtn.setAttribute("aria-expanded", String(open));
    }

    a11yBtn.addEventListener("click", () => setA11yOpen(a11yPanel.hidden));
    a11yClose.addEventListener("click", () => {
      setA11yOpen(false);
      a11yBtn.focus();
    });
    a11yReset.addEventListener("click", () => {
      applyPrefs({ ...DEFAULT_PREFS });
      announce("Reading preferences reset to defaults.");
    });

    a11yPanel.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-setting]");
      if (!btn) return;
      const current = loadPrefs();
      current[btn.getAttribute("data-setting")] = btn.getAttribute("data-value");
      applyPrefs(current);
      announce("Reading preference updated.");
    });

    // Mobile menu
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    mobileBtn.addEventListener("click", () => {
      const opening = mobileNav.hidden;
      mobileNav.hidden = !opening;
      mobileBtn.setAttribute("aria-expanded", String(opening));
    });

    // Home Play Audio button & slider
    const homePlayBtn = document.getElementById("home-play-audio-btn");
    homePlayBtn.addEventListener("click", () => {
      const id = CONTENT.profile.welcomeAudioId || CONTENT.voiceNotes[0]?.id;
      if (id) toggleVoiceNote(id);
    });
    document.getElementById("home-audio-slider").addEventListener("input", (e) => {
      seekToPercent(e.target.value);
    });

    // Print resume
    document.getElementById("print-resume-btn").addEventListener("click", handleResumePrint);

    // Mini-player controls
    document.getElementById("mini-play-btn").addEventListener("click", () => {
      if (state.isPlaying) pauseVoiceNote();
      else resumeVoiceNote();
    });
    document.getElementById("mini-back-btn").addEventListener("click", () => seekBy(-15));
    document.getElementById("mini-fwd-btn").addEventListener("click", () => seekBy(15));
    document.getElementById("mini-speed-btn").addEventListener("click", cyclePlaybackSpeed);
    document.getElementById("mini-close-btn").addEventListener("click", closeMiniPlayer);
    document.getElementById("mini-progress").addEventListener("input", (e) => seekToPercent(e.target.value));

    // Delegated clicks
    document.addEventListener("click", (e) => {
      const tabLink = e.target.closest("[data-tab-link]");
      if (tabLink) {
        e.preventDefault();
        setActiveTab(tabLink.getAttribute("data-tab-link"));
        if (!mobileNav.hidden) {
          mobileNav.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        }
        return;
      }

      const expFilter = e.target.closest("[data-exp-filter]");
      if (expFilter) {
        state.experienceFilter = expFilter.getAttribute("data-exp-filter");
        renderExperienceFilters();
        renderExperienceTimeline();
        announce(`Showing ${state.experienceFilter} roles.`);
        return;
      }

      const journalFilter = e.target.closest("[data-journal-filter]");
      if (journalFilter) {
        state.journalFilter = journalFilter.getAttribute("data-journal-filter");
        renderJournalFilters();
        renderJournalList();
        announce(`Showing ${state.journalFilter} journal entries.`);
        return;
      }

      const toggleBtn = e.target.closest("[data-toggle-details]");
      if (toggleBtn) {
        const panel = document.getElementById(toggleBtn.getAttribute("data-toggle-details"));
        if (!panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        toggleBtn.setAttribute("aria-expanded", String(willOpen));
        const label = toggleBtn.querySelector("span");
        if (label) label.textContent = willOpen ? "Hide highlights" : "Show highlights";
        return;
      }

      const playBtn = e.target.closest("[data-play-note]");
      if (playBtn) {
        toggleVoiceNote(playBtn.getAttribute("data-play-note"));
        return;
      }

      const vidBtn = e.target.closest("[data-open-video]");
      if (vidBtn) {
        openVideoModal(vidBtn.getAttribute("data-open-video"), vidBtn);
        return;
      }

      const journalBtn = e.target.closest("[data-open-journal]");
      if (journalBtn) {
        openJournalModal(journalBtn.getAttribute("data-open-journal"), journalBtn);
        return;
      }

      const closeModalEl = e.target.closest("[data-close-modal]");
      if (closeModalEl) {
        closeModal(closeModalEl.getAttribute("data-close-modal"));
      }
    });

    // Hash routing support (hidden/unknown hashes fall back to home)
    window.addEventListener("hashchange", () => {
      const target = window.location.hash.replace("#", "").toLowerCase();
      setActiveTab(VALID_TABS.includes(target) ? target : "home", false);
    });

    // Escape closes modals, panels & mobile nav
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!document.getElementById("video-modal").hidden) {
        closeModal("video-modal");
      } else if (!document.getElementById("journal-modal").hidden) {
        closeModal("journal-modal");
      } else if (!a11yPanel.hidden) {
        setA11yOpen(false);
        a11yBtn.focus();
      } else if (!mobileNav.hidden) {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
        mobileBtn.focus();
      }
    });

    // Copy email
    document.getElementById("copy-email-btn").addEventListener("click", () => {
      const email = CONTENT.profile.email;
      const feedback = document.getElementById("copy-feedback");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(() => {
            feedback.textContent = "Email address copied.";
          })
          .catch(() => {
            feedback.textContent = `Copy manually: ${email}`;
          });
      } else {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        feedback.textContent = "Email address copied.";
      }
      setTimeout(() => {
        feedback.textContent = "";
      }, 3500);
    });

    // Static mailto draft composer
    document.getElementById("contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const topic = document.getElementById("sender-topic").value;
      const message = document.getElementById("sender-message").value.trim();
      const feedback = document.getElementById("form-feedback");

      if (!name || !message) {
        feedback.textContent = "Please add your name and a short message first.";
        return;
      }

      const subject = encodeURIComponent(`[Website] ${topic} — from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}`);
      window.location.href = `mailto:${CONTENT.profile.email}?subject=${subject}&body=${body}`;
      feedback.textContent = "Opening your email draft...";
      setTimeout(() => {
        feedback.textContent = "";
      }, 4500);
    });
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */

  applyPrefs(loadPrefs(), false);
  populateStaticContent();
  renderExperienceFilters();
  renderExperienceTimeline();
  renderVoiceNotes();
  renderVideos();
  renderJournalFilters();
  renderJournalList();
  bindEvents();

  const initialTab = window.location.hash.replace("#", "").toLowerCase();
  setActiveTab(VALID_TABS.includes(initialTab) ? initialTab : "home", false);
})();
