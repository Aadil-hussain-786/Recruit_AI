/* ============================================
   RECRUIT AI — Professional Animations & Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initHeroMockup();
  initScrollReveal();
  initBookingForm();
  initCountUpOnScroll();
  initPlayground();
});

/* ---------- PRELOADER & ENTRANCE ---------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) {
    document.body.classList.add('hero-animated');
    return;
  }

  // The signature completes drawing around 3.2s, dismiss preloader at 3.4s
  setTimeout(() => {
    preloader.classList.add('loaded');
    
    // Trigger entrance animations shortly after preloader starts opening
    setTimeout(() => {
      document.body.classList.add('hero-animated');
    }, 300);
  }, 3400);
}

/* ---------- NAVBAR ---------- */
function initNavbar() {
  const nav = document.getElementById('main-nav');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ---------- HERO MOCKUP ANIMATION ---------- */
function initHeroMockup() {
  const phases = [
    document.getElementById('phase-1'),
    document.getElementById('phase-2'),
    document.getElementById('phase-3'),
  ];

  const flyingFile = document.getElementById('flying-file');
  const uploadZone = document.getElementById('upload-zone');

  if (!phases[0] || !phases[1] || !phases[2]) return;

  let currentPhase = 0;

  function activatePhase(index) {
    phases.forEach((p, i) => {
      if (i === index) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
  }

  function runLoop() {
    // Phase 1: File drag
    currentPhase = 0;
    activatePhase(0);
    resetPhase1();

    // Show flying file after 400ms
    setTimeout(() => {
      flyingFile.style.opacity = '1';
      flyingFile.style.transition = 'all 0.3s ease';
    }, 400);

    // Animate file to drop zone
    setTimeout(() => {
      const canvas = document.getElementById('mockup-canvas');
      if (!canvas) return;
      const canvasRect = canvas.getBoundingClientRect();

      flyingFile.style.transition = 'all 1s cubic-bezier(0.22, 1, 0.36, 1)';
      flyingFile.style.left = '50%';
      flyingFile.style.top = '50%';
      flyingFile.style.transform = 'translate(-50%, -50%)';

      setTimeout(() => {
        uploadZone.classList.add('active');
      }, 500);
    }, 900);

    // Phase 2: Processing
    setTimeout(() => {
      flyingFile.style.opacity = '0';
      uploadZone.classList.remove('active');
      currentPhase = 1;
      activatePhase(1);
    }, 2200);

    // Phase 3: Result
    setTimeout(() => {
      currentPhase = 2;
      activatePhase(2);
      animateResultCard();
    }, 4500);

    // Restart loop
    setTimeout(() => {
      resetAll();
      runLoop();
    }, 9000);
  }

  function resetPhase1() {
    flyingFile.style.opacity = '0';
    flyingFile.style.transition = 'none';
    flyingFile.style.left = '0';
    flyingFile.style.top = '10px';
    flyingFile.style.transform = 'none';
    uploadZone.classList.remove('active');
  }

  function resetAll() {
    phases.forEach(p => p.classList.remove('active'));
    resetPhase1();

    // Reset score ring
    const scoreFill = document.querySelector('.score-fill');
    if (scoreFill) scoreFill.classList.remove('animate');

    // Reset skill bars
    document.querySelectorAll('.skill-fill').forEach(bar => {
      bar.style.width = '0';
      bar.classList.remove('animate');
    });
  }

  function animateResultCard() {
    // Animate score ring
    setTimeout(() => {
      const scoreFill = document.querySelector('.score-fill');
      if (scoreFill) scoreFill.classList.add('animate');
    }, 200);

    // Animate skill bars
    setTimeout(() => {
      document.querySelectorAll('.skill-fill').forEach(bar => {
        const targetWidth = bar.getAttribute('data-width');
        bar.style.width = targetWidth + '%';
        bar.classList.add('animate');
      });
    }, 400);
  }

  // Start
  setTimeout(runLoop, 600);
}

/* ---------- SCROLL REVEAL ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-step, .reveal-up, .section-head');

  // Add reveal-up to section heads
  document.querySelectorAll('.section-head').forEach(el => {
    if (!el.classList.contains('reveal-up')) {
      el.classList.add('reveal-up');
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Stagger step cards
        const stepRows = [...document.querySelectorAll('.reveal-step')];
        const idx = stepRows.indexOf(entry.target);
        if (idx >= 0) {
          entry.target.style.transitionDelay = `${idx * 0.12}s`;
        }
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  });

  items.forEach(el => observer.observe(el));

  // Also observe section heads
  document.querySelectorAll('.section-head').forEach(el => observer.observe(el));
}

/* ---------- COUNT-UP ANIMATION ---------- */
function initCountUpOnScroll() {
  const sfVals = document.querySelectorAll('.sf-val');

  function animateCount(el) {
    const text = el.textContent.trim();
    const hasPlus = text.includes('+');
    const hasPercent = text.includes('%');
    const numStr = text.replace(/[^0-9.]/g, '');
    const target = parseFloat(numStr);
    if (isNaN(target)) return;

    const duration = 1500;
    const startTime = performance.now();
    const isFloat = numStr.includes('.');

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      let display;
      if (isFloat) {
        display = current.toFixed(1);
      } else {
        display = Math.floor(current).toLocaleString();
      }

      if (hasPercent) display += '%';
      if (hasPlus) display += '+';

      el.textContent = display;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  sfVals.forEach(el => observer.observe(el));
}

/* ---------- BOOKING FORM ---------- */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const success = document.getElementById('form-success');

  if (!form || !success) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const company = document.getElementById('company-name').value.trim();
    const email = document.getElementById('email-address').value.trim();

    if (!company || !email) return;

    // Animate button
    const btn = document.getElementById('submit-btn');
    btn.textContent = 'Processing...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
      form.classList.add('hidden');
      success.classList.remove('hidden');
      console.log('Form submitted:', { company, email });
    }, 800);
  });

  // Input focus effects
  form.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.form-field').style.transform = 'translateY(-1px)';
    });
    input.addEventListener('blur', () => {
      input.closest('.form-field').style.transform = 'translateY(0)';
    });
  });
}

/* ---------- AI INTERACTIVE PLAYGROUND / SIMULATOR ---------- */
function initPlayground() {
  const candidateInterviews = {
    sarah: {
      name: "Sarah Jenkins",
      role: "Backend Engineer",
      skills: ["System Design", "Database Systems", "API Performance"],
      dialogue: [
        {
          speaker: "ai",
          text: "Hi Sarah, thanks for joining the automatic technical screening. Let's start with database strategy. How would you design a database indexing strategy for a high-write volume table?",
          log: "Question 1 dispatched: Topic - Database Scalability",
          eval: { score: 50, desc: "Awaiting candidate response...", bar1: 20, bar2: 20, bar3: 10 }
        },
        {
          speaker: "user",
          text: "I would put a B-tree index on all columns of the table to make sure every query runs extremely fast.",
          log: "Candidate responded. Running semantic integrity verification...",
          eval: { score: 35, desc: "Scanning... High-write penalty check...", bar1: 20, bar2: 10, bar3: 10 }
        },
        {
          speaker: "ai-alert",
          text: "Warning: High-write penalty ignored. Every index adds significant write overhead. Why put indexes on all columns for a high-write table?",
          log: "Integrity Flag: Sub-optimal index strategy detected. Initiating deep dive questioning...",
          eval: { score: 25, desc: "Vague answer detected. Adjusting scoring threshold.", bar1: 15, bar2: 10, bar3: 10 }
        },
        {
          speaker: "ai",
          text: "Putting indexes on all columns dramatically slows down INSERTs and UPDATEs. How would you balance search speed with write latency in a real-world scenario?",
          log: "Adaptive Querying: Follow-up question dispatched.",
          eval: { score: 35, desc: "Follow-up question active. Testing mitigation skills.", bar1: 20, bar2: 15, bar3: 15 }
        },
        {
          speaker: "user",
          text: "Ah, my bad. For high-write, I should only index fields used in frequent WHERE clauses. I'd also look into using Composite Indexes and query performance analyzing tools like EXPLAIN ANALYZE in Postgres.",
          log: "Candidate responded. Analyzing technical accuracy...",
          eval: { score: 75, desc: "Concept corrected. Composite Indexing & query analysis mentioned.", bar1: 65, bar2: 70, bar3: 50 }
        },
        {
          speaker: "ai",
          text: "Excellent. Let's talk about EXPLAIN. What is the difference between a Seq Scan and an Index Scan in a Postgres execution plan?",
          log: "Next Question dispatched: Topic - Execution Plan Analysis",
          eval: { score: 80, desc: "Scanning concepts... Topic Mastery growing.", bar1: 75, bar2: 80, bar3: 65 }
        },
        {
          speaker: "user",
          text: "Seq Scan reads the entire table from disk, which is O(N). Index Scan uses the index tree (O(log N)) to point directly to tuples. For small tables, Seq Scan can actually be faster.",
          log: "Semantic analysis complete. High accuracy rating verified.",
          eval: { score: 92, desc: "Excellent understanding of time complexity and database indexing internals.", bar1: 88, bar2: 95, bar3: 90 }
        }
      ]
    },
    vikram: {
      name: "Vikram Mehta",
      role: "React Developer",
      skills: ["React Architecture", "State Management", "Bundle Optimization"],
      dialogue: [
        {
          speaker: "ai",
          text: "Hi Vikram. Let's discuss React rendering performance. How do you prevent unnecessary child component re-renders when a parent state changes?",
          log: "Question 1 dispatched: Topic - React Render Cycle Optimization",
          eval: { score: 50, desc: "Awaiting candidate response...", bar1: 20, bar2: 10, bar3: 20 }
        },
        {
          speaker: "user",
          text: "I would use React.memo on child components. It does a shallow comparison of props to prevent re-renders.",
          log: "Candidate responded. Verifying depth of memoization knowledge...",
          eval: { score: 70, desc: "React.memo correct. Checking edge cases (objects/functions)...", bar1: 60, bar2: 50, bar3: 40 }
        },
        {
          speaker: "ai",
          text: "That is correct. But what happens if you pass an inline function or object as a prop to a memoized child component?",
          log: "Adaptive Querying: Testing reference equality concepts.",
          eval: { score: 72, desc: "Awaiting reference equality response...", bar1: 65, bar2: 55, bar3: 45 }
        },
        {
          speaker: "user",
          text: "Well, inline functions or objects are recreated on every render. So the reference changes, and React.memo fails. The child still re-renders.",
          log: "Technical accuracy verified. Checking mitigation methods...",
          eval: { score: 85, desc: "Reference equality issue correctly identified.", bar1: 80, bar2: 75, bar3: 65 }
        },
        {
          speaker: "ai",
          text: "Perfect response. How do you solve this reference equality issue for functions and objects?",
          log: "Mitigation follow-up dispatched.",
          eval: { score: 86, desc: "Testing useMemo and useCallback mastery...", bar1: 80, bar2: 80, bar3: 70 }
        },
        {
          speaker: "user",
          text: "I would wrap the function in a useCallback hook, and the object in a useMemo hook, with proper dependency arrays, to cache their references.",
          log: "Session completed. State and memory optimization verified.",
          eval: { score: 94, desc: "Outstanding mastery of React performance hooks and reference caching.", bar1: 95, bar2: 92, bar3: 94 }
        }
      ]
    }
  };

  let activeCandidate = 'sarah';
  let currentStep = 0;
  let runningTimeouts = [];
  let currentScoreVal = 0;

  const chatContainer = document.getElementById('chat-messages-container');
  const thinkingStatus = document.getElementById('thinking-status-text');
  const dummyInput = document.getElementById('dummy-input');
  const logsContainer = document.getElementById('live-logs-container');
  const integrityCircle = document.getElementById('integrity-circle');
  const integrityPercentage = document.getElementById('integrity-percentage');
  const integrityAnalysis = document.getElementById('integrity-analysis');

  const skill1Name = document.getElementById('skill-1-name');
  const skill2Name = document.getElementById('skill-2-name');
  const skill3Name = document.getElementById('skill-3-name');
  
  const skill1Val = document.getElementById('skill-1-val');
  const skill2Val = document.getElementById('skill-2-val');
  const skill3Val = document.getElementById('skill-3-val');

  const skill1Bar = document.getElementById('skill-1-bar');
  const skill2Bar = document.getElementById('skill-2-bar');
  const skill3Bar = document.getElementById('skill-3-bar');

  const controlButtons = document.querySelectorAll('.play-cand-btn');

  if (!chatContainer || !thinkingStatus || !dummyInput || !logsContainer) return;

  function clearAllSimulations() {
    runningTimeouts.forEach(clearTimeout);
    runningTimeouts = [];
    chatContainer.innerHTML = '';
    logsContainer.innerHTML = '';
    currentScoreVal = 0;
    updateGauge(0);
    updateCompetencyBars(0, 0, 0);
  }

  function addLog(text, type = 'system') {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const log = document.createElement('div');
    log.className = `log-entry ${type}`;
    log.textContent = `[${timestamp}] ${text}`;
    logsContainer.appendChild(log);
    logsContainer.scrollTop = logsContainer.scrollHeight;
  }

  function updateGauge(target) {
    let start = currentScoreVal;
    const duration = 600;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // Ease out cubic
      const current = Math.round(start + (target - start) * eased);

      integrityPercentage.textContent = `${current}%`;
      integrityCircle.setAttribute('stroke-dasharray', `${current}, 100`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        currentScoreVal = target;
      }
    }
    requestAnimationFrame(animate);
  }

  function updateCompetencyBars(bar1, bar2, bar3) {
    skill1Val.textContent = `${bar1}%`;
    skill2Val.textContent = `${bar2}%`;
    skill3Val.textContent = `${bar3}%`;

    skill1Bar.style.width = `${bar1}%`;
    skill2Bar.style.width = `${bar2}%`;
    skill3Bar.style.width = `${bar3}%`;
  }

  function startCandidateSession(candidateKey) {
    clearAllSimulations();
    activeCandidate = candidateKey;
    currentStep = 0;

    const candData = candidateInterviews[activeCandidate];
    
    // Set skill names
    skill1Name.textContent = candData.skills[0];
    skill2Name.textContent = candData.skills[1];
    skill3Name.textContent = candData.skills[2];

    addLog(`Session initialized for ${candData.name} (${candData.role}).`, 'system');
    addLog(`AI Recruiter online. Starting structured interview...`, 'system');
    
    executeStep();
  }

  function executeStep() {
    const candData = candidateInterviews[activeCandidate];
    if (currentStep >= candData.dialogue.length) {
      thinkingStatus.textContent = 'Session Completed';
      thinkingStatus.classList.remove('typing');
      dummyInput.placeholder = 'Interview finished';
      addLog(`[SYSTEM]: Technical evaluation complete for ${candData.name}. Final rank score: ${candData.dialogue[candData.dialogue.length - 1].eval.score}%.`, 'success');
      return;
    }

    const step = candData.dialogue[currentStep];
    const isAI = step.speaker.startsWith('ai');
    const isAlert = step.speaker === 'ai-alert';

    if (isAlert) {
      thinkingStatus.textContent = 'AI Recruiter is raising alert...';
      thinkingStatus.classList.add('typing');
      
      const t = setTimeout(() => {
        // Render alert card
        const alertWrapper = document.createElement('div');
        alertWrapper.className = 'cm-ai-alert';
        alertWrapper.innerHTML = `
          <div class="cm-alert-card">
            <div class="cm-alert-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" fill="#000" stroke="#000" stroke-width="1"/><path d="M10 5v6M10 14h.01" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <div class="cm-alert-text">
              <strong>Smart Checking Alert:</strong> ${step.text}
            </div>
          </div>
        `;
        chatContainer.appendChild(alertWrapper);
        chatContainer.scrollTop = chatContainer.scrollHeight;

        // Update dashboard
        updateGauge(step.eval.score);
        integrityAnalysis.textContent = step.eval.desc;
        updateCompetencyBars(step.eval.bar1, step.eval.bar2, step.eval.bar3);
        addLog(step.log, 'alert');

        currentStep++;
        const tNext = setTimeout(executeStep, 2200);
        runningTimeouts.push(tNext);
      }, 1200);
      runningTimeouts.push(t);
      return;
    }

    // Standard bubble typing simulation
    if (isAI) {
      thinkingStatus.textContent = 'AI Recruiter is typing...';
      thinkingStatus.classList.add('typing');
      dummyInput.placeholder = `${candData.name} is waiting...`;
    } else {
      thinkingStatus.textContent = `${candData.name} is typing...`;
      thinkingStatus.classList.add('typing');
      dummyInput.placeholder = `${candData.name} is typing response...`;
    }

    // Add typing indicator
    const typingBubble = document.createElement('div');
    typingBubble.className = `chat-msg ${isAI ? 'cm-ai' : 'cm-user'}`;
    typingBubble.innerHTML = `
      ${isAI ? '<div class="cm-avatar cm-av-ai">AI</div>' : ''}
      <div class="cm-typing-bubble">
        <span></span><span></span><span></span>
      </div>
      ${!isAI ? `<div class="cm-avatar cm-av-user">${activeCandidate === 'sarah' ? 'SJ' : 'VM'}</div>` : ''}
    `;
    chatContainer.appendChild(typingBubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    const tType = setTimeout(() => {
      // Remove typing indicator
      chatContainer.removeChild(typingBubble);

      // Add real message bubble
      const msgBubble = document.createElement('div');
      msgBubble.className = `chat-msg ${isAI ? 'cm-ai' : 'cm-user'}`;
      msgBubble.innerHTML = `
        ${isAI ? '<div class="cm-avatar cm-av-ai">AI</div>' : ''}
        <div class="cm-bubble">${step.text}</div>
        ${!isAI ? `<div class="cm-avatar cm-av-user">${activeCandidate === 'sarah' ? 'SJ' : 'VM'}</div>` : ''}
      `;
      chatContainer.appendChild(msgBubble);
      chatContainer.scrollTop = chatContainer.scrollHeight;

      // Update dashboard metrics
      updateGauge(step.eval.score);
      integrityAnalysis.textContent = step.eval.desc;
      updateCompetencyBars(step.eval.bar1, step.eval.bar2, step.eval.bar3);
      addLog(step.log, isAI ? 'ai' : 'success');

      // Set input values to showcase typing effect
      if (!isAI) {
        dummyInput.placeholder = 'Sarah is silent...';
      }

      currentStep++;
      const tNext = setTimeout(executeStep, 2600);
      runningTimeouts.push(tNext);
    }, 1800);
    runningTimeouts.push(tType);
  }

  // Bind controls
  controlButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const cand = btn.getAttribute('data-candidate');
      if (cand === activeCandidate) return;

      controlButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      startCandidateSession(cand);
    });
  });

  // Start with default sarah
  startCandidateSession('sarah');
}
