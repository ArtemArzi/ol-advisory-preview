(() => {
  document.documentElement.classList.add("js-ready");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PRACTICES = {
    companies: {
      eyebrow: "Practice 01 · Corporate Structuring",
      title: "Company Formation",
      titleMain: "Company ",
      titleAccent: "Formation",
      breadcrumb: "Company Formation",
      linkText: "Explore Company Formation",
      image: "./assets/images/courtyard-glass.jpg",
      imageAlt: "Contemporary European travertine limestone and dark bronze glass headquarters facade",
      summary:
        "Incorporation and statutory upkeep of international holding, trading and operating companies aligned with commercial substance and banking criteria.",
      deliverables: [
        "Jurisdiction selection matched to ownership profile, commercial flows and reporting obligations",
        "Incorporation filing, constitutional documents, registered office and corporate secretary setup",
        "Annual statutory renewals, good-standing filings and structural updates as operations grow"
      ],
      note:
        "Illustrative scope: exact supported countries and statutory terms are finalized from client data prior to launch.",
      audience: [
        "International founders establishing cross-border operating or holding structures",
        "Digital, SaaS and e-commerce groups consolidating intellectual property or regional contracts",
        "Existing company owners migrating or restructuring legacy corporate vehicles"
      ],
      scope: [
        "Comparative jurisdiction review covering corporate governance, reporting and banking fit",
        "Preparation of incorporation packs, KYC verification and registry submission coordination",
        "Ongoing corporate administration, registry certificates and statutory maintenance"
      ],
      sequenceLead:
        "Incorporation is planned alongside banking and operational requirements so the chosen entity remains usable from day one.",
      matrix: [
        {
          track: "International Operating Company",
          prerequisites: "Clear commercial activity, UBO verification and counterparty geography outline",
          docs: "Corporate charter, shareholder registry, KYC and proof-of-address files",
          status: "Pending client matrix"
        },
        {
          track: "Holding & IP Structure",
          prerequisites: "Group ownership chart, subsidiary jurisdictions and governance objectives",
          docs: "Structure memorandum, constitutional filings and director resolutions",
          status: "Pending client matrix"
        },
        {
          track: "Corporate Redomiciliation / Renewal",
          prerequisites: "Existing certificate of good standing and current statutory status review",
          docs: "Historical corporate records, transfer filings and updated registry pack",
          status: "Pending client matrix"
        }
      ],
      steps: [
        {
          title: "Structure & Activity Assessment",
          desc: "Define commercial flows, ownership structure and banking objectives to narrow eligible jurisdictions."
        },
        {
          title: "KYC & Incorporation Pack",
          desc: "Collect beneficiary verification records, draft constitutional documents and confirm entity details."
        },
        {
          title: "Registry Filing & Corporate Kit",
          desc: "Coordinate official incorporation, obtain registry certificates and deliver organized corporate records."
        },
        {
          title: "Ongoing Statutory Governance",
          desc: "Maintain annual renewals, corporate changes and documentation required by banking partners."
        }
      ]
    },
    funds: {
      eyebrow: "Practice 02 · Fiduciary & Asset Protection",
      title: "Funds & Trusts",
      titleMain: "Funds & ",
      titleAccent: "Trusts",
      breadcrumb: "Funds & Trusts",
      linkText: "Explore Funds & Trusts",
      image: "./assets/images/limestone-colonnade.webp",
      imageAlt: "Sunlit travertine colonnade representing fiduciary and trust structuring",
      summary:
        "Tailored private foundations, family trusts and investment fund vehicles built for long-term governance, continuity and cross-border asset stewardship.",
      deliverables: [
        "Structural design for private foundations, discretionary trusts and investment vehicles",
        "Drafting coordination for charters, trust deeds, letters of wishes and governance rules",
        "Liaison with licensed trustees, council members, administrators and custody institutions"
      ],
      note:
        "Illustrative scope: confirmed fiduciary jurisdictions and regulated partner roles are supplied by the client prior to launch.",
      audience: [
        "Principals and business families planning multi-generational succession and asset continuity",
        "Founders separating operating risk from long-term holdings and investment portfolios",
        "Investment managers establishing private or structured collective vehicles"
      ],
      scope: [
        "Comparison of trust, foundation and fund structures aligned with family or investor goals",
        "Governance drafting coordination, beneficiary framework design and compliance readiness",
        "Introductions to regulated trustees, fund administrators and custodial partners"
      ],
      sequenceLead:
        "Fiduciary structures require clear governance rules and verified source-of-wealth documentation before formation.",
      matrix: [
        {
          track: "Private Interest Foundation",
          prerequisites: "Defined purpose, council governance structure and verified founder background",
          docs: "Foundation charter, regulations, beneficiary rules and KYC/SoW pack",
          status: "Pending client matrix"
        },
        {
          track: "Family & Succession Trust",
          prerequisites: "Settlor objectives, asset inventory and cross-border tax advisor coordination",
          docs: "Trust deed, letter of wishes, trustee onboarding and source-of-wealth records",
          status: "Pending client matrix"
        },
        {
          track: "Investment Fund Vehicle",
          prerequisites: "Investment mandate, investor eligibility profile and administrator selection",
          docs: "Offering memorandum inputs, corporate setup and regulatory notification pack",
          status: "Pending client matrix"
        }
      ],
      steps: [
        {
          title: "Objective & Governance Mapping",
          desc: "Clarify asset categories, beneficiary protections, control mechanics and cross-border considerations."
        },
        {
          title: "Vehicle & Partner Selection",
          desc: "Identify the suitable legal vehicle and coordinate with licensed trustees or fund administrators."
        },
        {
          title: "Instrument Drafting & Onboarding",
          desc: "Finalize constitutional deeds, compliance documentation and institutional onboarding checks."
        },
        {
          title: "Long-Term Stewardship",
          desc: "Support periodic governance reviews, asset additions and administrative reporting."
        }
      ]
    },
    licensing: {
      eyebrow: "Practice 03 · Regulatory Licensing",
      title: "iGaming & Crypto Licensing",
      titleMain: "iGaming & Crypto ",
      titleAccent: "Licensing",
      breadcrumb: "iGaming & Crypto Licensing",
      linkText: "Explore Licensing Practice",
      image: "./assets/images/stone-atrium.jpg",
      imageAlt: "Minimalist European honed travertine atrium representing regulatory licensing advisory",
      summary:
        "End-to-end preparation of regulatory applications, corporate governance packs and compliance alignment for digital asset and gaming operators.",
      deliverables: [
        "Jurisdiction feasibility assessment aligned with product model and target markets",
        "AML, KYC and internal compliance framework preparation prior to regulator filing",
        "Coordination with local legal counsel, corporate directors and regulatory bodies"
      ],
      note:
        "Illustrative scope: exact regulatory jurisdictions and filing prerequisites are confirmed from client documentation prior to launch.",
      audience: [
        "Online gaming operators launching B2C platforms or expanding into regulated markets",
        "B2B game studios, aggregators and platform suppliers requiring vendor authorization",
        "Crypto exchanges, custodians and digital asset service providers aligning with VASP rules"
      ],
      scope: [
        "Jurisdiction comparison mapped to target markets, payment partners and operating model",
        "Corporate incorporation, local substance planning and key personnel readiness review",
        "AML, KYC, responsible gaming or custody policy pack preparation and filing coordination"
      ],
      sequenceLead:
        "Every licensing mandate is staged so eligibility gaps and payment constraints are addressed before formal application fees are committed.",
      matrix: [
        {
          track: "iGaming B2C Operator Track",
          prerequisites: "Eligible corporate entity, fit-and-proper shareholder vetting and certified technical platform",
          docs: "Business plan, AML and responsible gaming policies, UBO due diligence pack",
          status: "Pending client matrix"
        },
        {
          track: "iGaming B2B Supplier Track",
          prerequisites: "Software integrity documentation, corporate standing and defined partner distribution model",
          docs: "Technical architecture brief, corporate registry documents, governance controls",
          status: "Pending client matrix"
        },
        {
          track: "Crypto / VASP Authorization Track",
          prerequisites: "Defined token or custody flow, compliance officer role and jurisdiction-specific substance",
          docs: "AML/CFT program, risk assessment, transaction monitoring and wallet security controls",
          status: "Pending client matrix"
        }
      ],
      steps: [
        {
          title: "Model & Market Diagnostic",
          desc: "Review product mechanics, target customer regions and payment processing requirements to shortlist realistic jurisdictions."
        },
        {
          title: "Corporate & Substance Setup",
          desc: "Establish the applicant entity, appoint eligible directors or compliance officers and align local operational prerequisites."
        },
        {
          title: "Compliance Pack & Filing",
          desc: "Prepare AML, KYC and governance documentation, compile UBO verification files and coordinate formal regulator submission."
        },
        {
          title: "Regulator Queries & Post-Licensing",
          desc: "Manage follow-up clarification requests and transition into ongoing statutory reporting and banking alignment."
        }
      ]
    },
    banking: {
      eyebrow: "Practice 04 · Banking Introductions",
      title: "Personal & Corporate Banking",
      titleMain: "Personal & Corporate ",
      titleAccent: "Banking",
      breadcrumb: "Personal & Corporate Banking",
      linkText: "Explore Banking Advisory",
      image: "./assets/images/boardroom.webp",
      imageAlt: "Private advisory boardroom with dark walnut table and sunlit travertine wall",
      summary:
        "Structured onboarding preparation and introductions for corporate operating accounts, multi-currency payment infrastructure and private client banking.",
      deliverables: [
        "Pre-onboarding compliance review of corporate structure, counterparties and transaction profile",
        "Preparation of clear business narratives, source-of-funds and source-of-wealth files",
        "Targeted introductions to eligible banks or electronic money institutions matching risk appetite"
      ],
      note:
        "Illustrative scope: partner bank eligibility depends on client profile and confirmed institutional coverage.",
      audience: [
        "International companies needing reliable corporate operating and settlement accounts",
        "Licensed digital asset and iGaming entities aligning compliant payment rails",
        "Entrepreneurs and private clients preparing personal or multi-currency banking applications"
      ],
      scope: [
        "Eligibility screening against current institutional onboarding criteria before submitting applications",
        "Organization of corporate, financial and source-of-wealth documentation for compliance teams",
        "Coordination through onboarding interviews, compliance queries and account activation"
      ],
      sequenceLead:
        "Account opening outcomes depend on thorough pre-screening and clear documentation alongside verified institutional appetite.",
      matrix: [
        {
          track: "Corporate Operating Account",
          prerequisites: "Active corporate standing, clear counterparty list and verifiable commercial contracts",
          docs: "Corporate kit, transaction profile, UBO verification and supporting agreements",
          status: "Pending client matrix"
        },
        {
          track: "Multi-Currency EMI / Payment Account",
          prerequisites: "Defined settlement currencies, processing volumes and website compliance readiness",
          docs: "Business description, flow-of-funds overview and beneficiary due diligence",
          status: "Pending client matrix"
        },
        {
          track: "Personal & Private Banking Track",
          prerequisites: "Documented source of wealth, residency profile and asset custody objectives",
          docs: "Personal KYC, source-of-wealth narrative and supporting financial statements",
          status: "Pending client matrix"
        }
      ],
      steps: [
        {
          title: "Profile & Risk Pre-Screening",
          desc: "Assess entity jurisdiction, industry classification and payment corridors against institutional criteria."
        },
        {
          title: "Compliance File Preparation",
          desc: "Assemble clean corporate records, source-of-funds explanations and expected transaction summaries."
        },
        {
          title: "Targeted Institutional Introduction",
          desc: "Present the prepared dossier to suitable banking or EMI partners and coordinate onboarding steps."
        },
        {
          title: "Follow-Up & Activation Support",
          desc: "Assist with compliance clarifications until account onboarding is completed."
        }
      ]
    }
  };

  const INSIGHTS = {
    igaming: {
      practice: "licensing",
      tag: "Licensing · Draft Editorial Preview",
      title: "Preparing compliance documentation before an iGaming license application",
      paragraphs: [
        "In a typical licensing briefing, readers find a concise checklist covering corporate standing, fit-and-proper shareholder records, technical platform certification and internal AML controls.",
        "Each live article will display its verification date, covered jurisdiction scope and a direct link to the related service page."
      ]
    },
    banking: {
      practice: "banking",
      tag: "Corporate · Draft Editorial Preview",
      title: "Aligning entity jurisdiction with actual corporate banking eligibility",
      paragraphs: [
        "Founders often incorporate an entity first and discover banking constraints later. Evaluating payment corridors, counterparty geography and substance expectations together prevents costly restructuring.",
        "Published briefings connect directly to the relevant incorporation and banking service pages."
      ]
    },
    regulation: {
      practice: "general",
      tag: "Regulation · Draft Editorial Preview",
      title: "How legislative update workflows keep international structures current",
      paragraphs: [
        "Automated monitoring can collect draft summaries from official regulatory bulletins, followed by mandatory human legal and editorial review prior to publication.",
        "Unverified drafts stay outside public routes so the blog remains accurate and trustworthy for search and clients."
      ]
    }
  };

  const PRACTICE_LABELS = {
    companies: "Company Formation",
    funds: "Funds & Trusts",
    licensing: "iGaming & Crypto Licensing",
    banking: "Personal & Corporate Banking",
    general: "General Advisory Inquiry"
  };

  const header = document.querySelector("[data-header]");
  const hero = document.querySelector("[data-hero]");
  if (header) {
    const onScrollHeader = () => {
      const overHero = Boolean(hero) && hero.getBoundingClientRect().bottom > header.offsetHeight;
      header.classList.toggle("is-over-hero", overHero);
    };
    onScrollHeader();
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    window.addEventListener("resize", onScrollHeader, { passive: true });
  }

  const revealTargets = document.querySelectorAll("[data-reveal], [data-reveal-frame], [data-rule]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  const parallaxImages = Array.from(document.querySelectorAll("[data-parallax]"));
  if (parallaxImages.length > 0 && !prefersReducedMotion) {
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      if (window.innerWidth < 1080) {
        parallaxImages.forEach((img) => {
          img.style.transform = "";
        });
        return;
      }
      const vh = window.innerHeight || 900;
      parallaxImages.forEach((img) => {
        const frame = img.parentElement;
        if (!frame) return;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-18, Math.min(18, progress * -26));
        img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.05)`;
      });
    };
    const scheduleParallax = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", scheduleParallax, { passive: true });
  }

  const backdrop = document.querySelector("[data-backdrop]");
  const consultationDrawer = document.querySelector("[data-drawer]");
  const insightDrawer = document.querySelector("[data-insight-drawer]");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileOpenBtn = document.querySelector("[data-mobile-open]");
  let lastTrigger = null;

  const lockBody = (locked) => {
    document.body.classList.toggle("scroll-locked", locked);
  };

  const closeAllOverlays = (restoreFocus = true) => {
    if (consultationDrawer) {
      consultationDrawer.classList.remove("is-open");
      consultationDrawer.setAttribute("aria-hidden", "true");
    }
    if (insightDrawer) {
      insightDrawer.classList.remove("is-open");
      insightDrawer.setAttribute("aria-hidden", "true");
    }
    if (mobileDrawer) {
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
    }
    if (mobileOpenBtn) {
      mobileOpenBtn.setAttribute("aria-expanded", "false");
    }
    if (backdrop) {
      backdrop.classList.remove("is-open");
    }
    lockBody(false);
    if (restoreFocus && lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  const getActiveOverlay = () => {
    if (consultationDrawer && consultationDrawer.classList.contains("is-open")) return consultationDrawer;
    if (insightDrawer && insightDrawer.classList.contains("is-open")) return insightDrawer;
    if (mobileDrawer && mobileDrawer.classList.contains("is-open")) return mobileDrawer;
    return null;
  };

  const openConsultationDrawer = (practiceKey, trigger) => {
    const hadOpenOverlay = Boolean(getActiveOverlay());
    closeAllOverlays(false);
    if (!hadOpenOverlay) {
      lastTrigger = trigger || document.activeElement;
    }
    if (!consultationDrawer) return;
    const existingReceipt = consultationDrawer.querySelector(".form-receipt");
    if (existingReceipt) existingReceipt.remove();
    const drawerForm = consultationDrawer.querySelector("[data-inquiry-form]");
    if (drawerForm) {
      drawerForm.reset();
      drawerForm.hidden = false;
      drawerForm.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute("aria-invalid"));
      drawerForm.querySelectorAll(".field__error").forEach((el) => {
        el.textContent = "";
      });
    }
    const select = consultationDrawer.querySelector('select[name="practice"]');
    if (select && practiceKey && PRACTICE_LABELS[practiceKey]) {
      select.value = practiceKey;
    }
    consultationDrawer.classList.add("is-open");
    consultationDrawer.setAttribute("aria-hidden", "false");
    if (backdrop) backdrop.classList.add("is-open");
    lockBody(true);
    const firstInput = consultationDrawer.querySelector(
      "form:not([hidden]) input, form:not([hidden]) select, [data-reset-form], [data-close-drawer]"
    );
    if (firstInput) firstInput.focus();
  };

  const openInsightDrawer = (key, trigger) => {
    const item = INSIGHTS[key];
    if (!item || !insightDrawer) return;
    const hadOpenOverlay = Boolean(getActiveOverlay());
    closeAllOverlays(false);
    if (!hadOpenOverlay) {
      lastTrigger = trigger || document.activeElement;
    }
    const tagEl = insightDrawer.querySelector("[data-insight-tag]");
    const titleEl = insightDrawer.querySelector("[data-insight-title]");
    const bodyEl = insightDrawer.querySelector("[data-insight-body]");
    const ctaBtn = insightDrawer.querySelector("[data-open-drawer]");
    if (tagEl) tagEl.textContent = item.tag;
    if (titleEl) titleEl.textContent = item.title;
    if (ctaBtn && item.practice) {
      ctaBtn.setAttribute("data-open-drawer", item.practice);
    }
    if (bodyEl) {
      bodyEl.innerHTML = "";
      item.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.style.margin = "0";
        p.textContent = text;
        bodyEl.appendChild(p);
      });
    }
    insightDrawer.classList.add("is-open");
    insightDrawer.setAttribute("aria-hidden", "false");
    if (backdrop) backdrop.classList.add("is-open");
    lockBody(true);
    const closeBtn = insightDrawer.querySelector("[data-close-insight]");
    if (closeBtn) closeBtn.focus();
  };

  document.addEventListener("click", (event) => {
    const openDrawerTrigger = event.target.closest("[data-open-drawer]");
    if (openDrawerTrigger) {
      event.preventDefault();
      openConsultationDrawer(openDrawerTrigger.getAttribute("data-open-drawer"), openDrawerTrigger);
      return;
    }

    const insightTrigger = event.target.closest("[data-open-insight]");
    if (insightTrigger) {
      event.preventDefault();
      openInsightDrawer(insightTrigger.getAttribute("data-open-insight"), insightTrigger);
      return;
    }

    if (event.target.closest("[data-close-drawer]") || event.target.closest("[data-close-insight]")) {
      closeAllOverlays(true);
      return;
    }

    if (event.target === backdrop) {
      closeAllOverlays(true);
      return;
    }

    if (event.target.closest("[data-mobile-open]")) {
      closeAllOverlays(false);
      lastTrigger = mobileOpenBtn;
      if (mobileDrawer) {
        mobileDrawer.classList.add("is-open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        if (mobileOpenBtn) mobileOpenBtn.setAttribute("aria-expanded", "true");
        lockBody(true);
        const closeBtn = mobileDrawer.querySelector("[data-mobile-close]");
        if (closeBtn) closeBtn.focus();
      }
      return;
    }

    if (event.target.closest("[data-mobile-close]") || event.target.closest("[data-mobile-link]")) {
      closeAllOverlays(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    const activeOverlay = getActiveOverlay();
    if (!activeOverlay) return;
    if (event.key === "Escape") {
      closeAllOverlays(true);
      return;
    }
    if (event.key === "Tab") {
      const focusables = Array.from(
        activeOverlay.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  const practiceTabs = Array.from(document.querySelectorAll("[data-practice-tab]"));
  const practicePanel = document.querySelector("[data-practice-panel]");
  if (practiceTabs.length > 0 && practicePanel) {
    const imageEl = practicePanel.querySelector("[data-panel-image]");
    const eyebrowEl = practicePanel.querySelector("[data-panel-eyebrow]");
    const titleEl = practicePanel.querySelector("[data-panel-title]");
    const summaryEl = practicePanel.querySelector("[data-panel-summary]");
    const listEl = practicePanel.querySelector("[data-panel-list]");
    const noteEl = practicePanel.querySelector("[data-panel-note]");
    const linkEl = practicePanel.querySelector("[data-panel-link]");
    const ctaEl = practicePanel.querySelector("[data-panel-cta]");

    const renderPracticeTab = (key) => {
      const data = PRACTICES[key];
      if (!data) return;

      practiceTabs.forEach((tab) => {
        const active = tab.getAttribute("data-practice-tab") === key;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active) {
          practicePanel.setAttribute("aria-labelledby", tab.id);
        }
      });

      const applyContent = () => {
        if (imageEl) {
          imageEl.src = data.image;
          imageEl.alt = data.imageAlt;
        }
        if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
        if (titleEl) {
        titleEl.textContent = "";
        titleEl.appendChild(document.createTextNode(data.titleMain));
        const em = document.createElement("em");
        em.textContent = data.titleAccent;
        titleEl.appendChild(em);
      }
        if (summaryEl) summaryEl.textContent = data.summary;
        if (noteEl) noteEl.textContent = data.note;
        if (linkEl) {
          linkEl.href = `./service.html?practice=${key}`;
          linkEl.textContent = data.linkText;
        }
        if (ctaEl) {
          ctaEl.setAttribute("data-open-drawer", key);
        }
        if (listEl) {
          listEl.innerHTML = "";
          data.deliverables.forEach((item, idx) => {
            const li = document.createElement("li");
            const num = document.createElement("span");
            num.className = "deliverable-list__index";
            num.textContent = `0${idx + 1}`;
            const text = document.createElement("span");
            text.textContent = item;
            li.appendChild(num);
            li.appendChild(text);
            listEl.appendChild(li);
          });
        }
        practicePanel.classList.remove("is-switching");
      };

      if (prefersReducedMotion) {
        applyContent();
      } else {
        practicePanel.classList.add("is-switching");
        window.setTimeout(applyContent, 150);
      }
    };

    practiceTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        renderPracticeTab(tab.getAttribute("data-practice-tab"));
      });
      tab.addEventListener("keydown", (event) => {
        let nextIndex = -1;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          nextIndex = (index + 1) % practiceTabs.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          nextIndex = (index - 1 + practiceTabs.length) % practiceTabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = practiceTabs.length - 1;
        }
        if (nextIndex >= 0) {
          event.preventDefault();
          const target = practiceTabs[nextIndex];
          target.focus();
          renderPracticeTab(target.getAttribute("data-practice-tab"));
        }
      });
    });
  }

  const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
  const matrixRows = Array.from(document.querySelectorAll("[data-matrix-body] tr"));
  const filterCount = document.querySelector("[data-filter-count]");
  if (filterBtns.length > 0 && matrixRows.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        let visible = 0;
        matrixRows.forEach((row) => {
          const match = category === "all" || row.getAttribute("data-category") === category;
          row.hidden = !match;
          if (match) visible += 1;
        });
        if (filterCount) {
          const noun = visible === 1 ? "illustrative track" : "illustrative tracks";
          filterCount.textContent = `Showing ${visible} ${noun}`;
        }
      });
    });
  }

  if (document.body.getAttribute("data-page") === "service") {
    const switchBtns = Array.from(document.querySelectorAll("[data-svc-switch]"));
    const heroImageEl = document.querySelector("[data-svc-hero-image]");
    const breadcrumbEl = document.querySelector("[data-svc-breadcrumb]");
    const eyebrowEl = document.querySelector("[data-svc-eyebrow]");
    const titleEl = document.querySelector("[data-svc-title]");
    const leadEl = document.querySelector("[data-svc-lead]");
    const audienceEl = document.querySelector("[data-svc-audience]");
    const scopeEl = document.querySelector("[data-svc-scope]");
    const matrixEl = document.querySelector("[data-svc-matrix]");
    const seqLeadEl = document.querySelector("[data-svc-sequence-lead]");
    const stepsEl = document.querySelector("[data-svc-steps]");
    const selectEl = document.querySelector("[data-svc-select]");
    const drawerBtns = Array.from(document.querySelectorAll("[data-service-drawer-btn]"));

    const renderList = (container, items) => {
      if (!container) return;
      container.innerHTML = "";
      items.forEach((text, idx) => {
        const li = document.createElement("li");
        const num = document.createElement("span");
        num.className = "deliverable-list__index";
        num.textContent = `0${idx + 1}`;
        const span = document.createElement("span");
        span.textContent = text;
        li.appendChild(num);
        li.appendChild(span);
        container.appendChild(li);
      });
    };

    const applyServicePractice = (rawKey, updateUrl) => {
      const key = PRACTICES[rawKey] ? rawKey : "licensing";
      const data = PRACTICES[key];
      document.title = `${data.title} · OL Advisory (Prototype)`;

      switchBtns.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-svc-switch") === key ? "true" : "false");
      });

      if (heroImageEl) {
        heroImageEl.src = data.image;
        heroImageEl.alt = data.imageAlt;
      }
      if (breadcrumbEl) breadcrumbEl.textContent = data.breadcrumb;
      if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
      if (titleEl) {
        titleEl.textContent = "";
        titleEl.appendChild(document.createTextNode(data.titleMain));
        const em = document.createElement("em");
        em.textContent = data.titleAccent;
        titleEl.appendChild(em);
      }
      if (leadEl) leadEl.textContent = data.summary;
      if (seqLeadEl) seqLeadEl.textContent = data.sequenceLead;
      if (selectEl) selectEl.value = key;
      drawerBtns.forEach((btn) => btn.setAttribute("data-open-drawer", key));

      renderList(audienceEl, data.audience);
      renderList(scopeEl, data.scope);

      if (matrixEl) {
        matrixEl.innerHTML = "";
        data.matrix.forEach((row) => {
          const tr = document.createElement("tr");
          const tdTrack = document.createElement("td");
          tdTrack.className = "matrix-table__practice";
          tdTrack.setAttribute("data-label", "Illustrative Track");
          tdTrack.textContent = row.track;
          const tdPre = document.createElement("td");
          tdPre.setAttribute("data-label", "Core Prerequisites");
          tdPre.textContent = row.prerequisites;
          const tdDocs = document.createElement("td");
          tdDocs.setAttribute("data-label", "Documentation Focus");
          tdDocs.textContent = row.docs;
          const tdStatus = document.createElement("td");
          tdStatus.setAttribute("data-label", "Status");
          const badge = document.createElement("span");
          badge.className = "matrix-table__badge";
          badge.textContent = row.status;
          tdStatus.appendChild(badge);
          tr.appendChild(tdTrack);
          tr.appendChild(tdPre);
          tr.appendChild(tdDocs);
          tr.appendChild(tdStatus);
          matrixEl.appendChild(tr);
        });
      }

      if (stepsEl) {
        stepsEl.innerHTML = "";
        data.steps.forEach((step, idx) => {
          const li = document.createElement("li");
          li.className = "process-item is-visible";
          const num = document.createElement("span");
          num.className = "process-item__num";
          num.textContent = `0${idx + 1}`;
          const wrap = document.createElement("div");
          const h3 = document.createElement("h3");
          h3.className = "process-item__title";
          h3.textContent = step.title;
          const p = document.createElement("p");
          p.className = "process-item__desc";
          p.textContent = step.desc;
          wrap.appendChild(h3);
          wrap.appendChild(p);
          li.appendChild(num);
          li.appendChild(wrap);
          stepsEl.appendChild(li);
        });
      }

      if (updateUrl && window.history && typeof window.history.replaceState === "function") {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("practice", key);
        window.history.replaceState(null, "", nextUrl.toString());
      }
    };

    const initialPractice = new URLSearchParams(window.location.search).get("practice") || "licensing";
    applyServicePractice(initialPractice, false);

    switchBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyServicePractice(btn.getAttribute("data-svc-switch"), true);
      });
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const attachFormHandler = (form) => {
    const parent = form.parentElement;
    if (!parent) return;

    const setFieldError = (input, message) => {
      const errId = input.getAttribute("aria-describedby");
      const errEl = errId ? document.getElementById(errId) : null;
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (errEl) errEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        if (errEl) errEl.textContent = "";
      }
    };

    form.addEventListener("input", (event) => {
      const target = event.target;
      if (target && target.getAttribute("aria-invalid") === "true") {
        setFieldError(target, "");
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = form.querySelector('input[name="name"]');
      const emailInput = form.querySelector('input[name="email"]');
      const practiceInput = form.querySelector('select[name="practice"]');
      const messageInput = form.querySelector('textarea[name="message"]');
      const consentInput = form.querySelector('input[name="consent"]');

      let firstInvalid = null;
      const mark = (input, msg) => {
        setFieldError(input, msg);
        if (msg && !firstInvalid) firstInvalid = input;
      };

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const practiceVal = practiceInput ? practiceInput.value : "general";
      const messageVal = messageInput ? messageInput.value.trim() : "";
      const consentVal = consentInput ? consentInput.checked : false;

      mark(nameInput, nameVal.length < 2 ? "Please enter your name." : "");
      mark(emailInput, !emailPattern.test(emailVal) ? "Please enter a valid work email address." : "");
      mark(messageInput, messageVal.length < 15 ? "Please include at least 15 characters describing your objective." : "");
      mark(consentInput, !consentVal ? "Please confirm the prototype preview notice before submitting." : "");

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const demoId = `DEMO-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const practiceLabel = PRACTICE_LABELS[practiceVal] || "General Advisory Inquiry";

      const receipt = document.createElement("div");
      receipt.className = "form-receipt";
      receipt.setAttribute("role", "status");
      receipt.setAttribute("aria-live", "polite");
      receipt.innerHTML = `
        <p class="eyebrow" style="margin-bottom: 0.45rem;">Simulated Inquiry Receipt</p>
        <h3 class="section-h3">Preview submission validated.</h3>
        <p style="margin: 0.75rem 0 0; font-size: 0.94rem; color: var(--ink-muted);">
          No data left this browser. In production, validated inquiries are planned for email delivery to the responsible advisor with a parallel Telegram alert.
        </p>
        <div class="form-receipt__meta">
          <div>
            <span class="form-receipt__label">Preview ID</span>
            <span>${demoId}</span>
          </div>
          <div>
            <span class="form-receipt__label">Selected Practice</span>
            <span>${practiceLabel}</span>
          </div>
          <div>
            <span class="form-receipt__label">Email Channel</span>
            <span>Simulated OK · Advisor inbox</span>
          </div>
          <div>
            <span class="form-receipt__label">Telegram Channel</span>
            <span>Simulated OK · Parallel alert</span>
          </div>
        </div>
        <button class="btn btn--outline" type="button" data-reset-form>Submit another test inquiry</button>
      `;

      form.hidden = true;
      parent.appendChild(receipt);

      const resetBtn = receipt.querySelector("[data-reset-form]");
      if (resetBtn) {
        resetBtn.focus();
        resetBtn.addEventListener("click", () => {
          const preservedPractice = practiceInput ? practiceInput.value : "";
          receipt.remove();
          form.reset();
          if (practiceInput && preservedPractice) {
            practiceInput.value = preservedPractice;
          }
          form.hidden = false;
          if (nameInput) nameInput.focus();
        });
      }
    });
  };

  document.querySelectorAll("[data-inquiry-form]").forEach(attachFormHandler);
})();
