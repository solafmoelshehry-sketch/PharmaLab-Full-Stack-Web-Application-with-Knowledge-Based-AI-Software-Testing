import { EXPERIMENTS_CATALOG, WORKSTATIONS, EQUIPMENT_CATALOG, LEARNING_TOPICS } from '../core/catalog.js';
import { VirtualLabScene } from '../scene/labScene.js';

export class UIViews {
  constructor({ storage, onNavigate, onStartExperiment, onToast }) {
    this.storage = storage;
    this.onNavigate = onNavigate;
    this.onStartExperiment = onStartExperiment;
    this.onToast = onToast;
    this.activeLabScene = null;
    this.selectedTopicId = LEARNING_TOPICS[0].id;
  }

  cleanupActiveScene() {
    if (this.activeLabScene) {
      this.activeLabScene.dispose();
      this.activeLabScene = null;
    }
  }

  computeMetrics() {
    const attempts = this.storage.state.attempts || [];
    const totalExperiments = EXPERIMENTS_CATALOG.length;
    const completedIds = new Set(attempts.filter(a => a.status === 'Completed').map(a => a.experimentId));
    const completedCount = completedIds.size;
    const remainingCount = totalExperiments - completedCount;

    const avgScore = attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + Number(a.score || 0), 0) / attempts.length)
      : 0;

    const expSeconds = attempts.reduce((sum, a) => sum + Number(a.durationSeconds || 0), 0);
    const totalSeconds = (this.storage.state.labTimeSeconds || 0) + expSeconds;
    const totalMinutes = Math.floor(totalSeconds / 60);

    const lastAttempt = attempts.length > 0 ? attempts[attempts.length - 1] : null;
    const progressPct = Math.round((completedCount / totalExperiments) * 100);
    const recommended = EXPERIMENTS_CATALOG.find(e => !completedIds.has(e.id)) || EXPERIMENTS_CATALOG[0];

    return {
      attempts,
      totalExperiments,
      completedIds,
      completedCount,
      remainingCount,
      avgScore,
      totalMinutes,
      totalSeconds,
      lastAttempt,
      progressPct,
      recommended
    };
  }

  // =========================================================================
  // A. DASHBOARD
  // =========================================================================
  renderDashboard(container) {
    const user = this.storage.currentUser;
    const m = this.computeMetrics();

    container.innerHTML = `
      <div class="dashboard-hero">
        <div>
          <h1>Welcome back, ${user.name}</h1>
          <p>Student ID: <strong>${user.id}</strong> &bull; ${user.year} &bull; Enter the 3D Virtual Pharmaceutical Laboratory to perform interactive compounding and quality control experiments.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-cyan" id="dash-enter-lab">Enter 3D Virtual Lab</button>
          <button class="btn btn-outline" id="dash-browse-exp">Browse All Experiments</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Available Experiments</div>
          <div class="kpi-value">${m.totalExperiments}</div>
          <div class="kpi-sub">4 Clinical Workstations</div>
        </div>
        <div class="kpi-card teal">
          <div class="kpi-label">Completed Experiments</div>
          <div class="kpi-value">${m.completedCount} / ${m.totalExperiments}</div>
          <div class="kpi-sub">${m.remainingCount} remaining</div>
        </div>
        <div class="kpi-card cyan">
          <div class="kpi-label">Average Score</div>
          <div class="kpi-value">${m.attempts.length > 0 ? m.avgScore + '%' : '—'}</div>
          <div class="kpi-sub">Across ${m.attempts.length} total attempt(s)</div>
        </div>
        <div class="kpi-card warning">
          <div class="kpi-label">Total Lab Time</div>
          <div class="kpi-value">${m.totalMinutes} min</div>
          <div class="kpi-sub">${m.totalSeconds} sec active practice</div>
        </div>
      </div>

      <div class="two-col-grid">
        <div class="card">
          <div class="card-header">
            <span class="card-title">Overall Curriculum Progress</span>
            <span class="badge badge-blue">${m.progressPct}% Complete</span>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar-fill" style="width:${m.progressPct}%"></div>
          </div>
          <p style="font-size:0.84rem;color:#475569;margin-top:8px;">
            Last Experiment Performed: <strong>${m.lastAttempt ? m.lastAttempt.experimentName + ' (' + m.lastAttempt.score + '%)' : 'None yet — start your first experiment below!'}</strong>
          </p>

          <div style="margin-top:18px;padding:14px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:9px;">
            <div style="font-size:0.75rem;font-weight:800;color:#0369a1;text-transform:uppercase;">Recommended Next Experiment</div>
            <div style="font-size:1.05rem;font-weight:700;color:#0b1f3a;margin:4px 0;">${m.recommended.name}</div>
            <div style="font-size:0.83rem;color:#475569;margin-bottom:10px;">${m.recommended.description}</div>
            <button class="btn btn-primary btn-sm" id="dash-start-rec">Start Recommended Experiment</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">Recent Simulation Results</span>
            <button class="btn btn-outline btn-sm" id="dash-view-reports">All Reports</button>
          </div>
          ${m.attempts.length === 0 ? `
            <div style="padding:28px 12px;text-align:center;color:#64748b;font-size:0.88rem;">
              No simulation attempts recorded yet.<br/>Complete any experiment in the 3D Lab or Experiments tab to populate live results.
            </div>
          ` : `
            <table class="data-table">
              <thead><tr><th>Experiment</th><th>Score</th><th>Status</th></tr></thead>
              <tbody>
                ${m.attempts.slice(-4).reverse().map(a => `
                  <tr>
                    <td><strong>${a.experimentName}</strong><br/><span style="font-size:0.74rem;color:#64748b;">${a.date}</span></td>
                    <td><span class="badge ${a.score >= 80 ? 'badge-success' : 'badge-warning'}">${a.score}%</span></td>
                    <td>${a.status}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    `;

    container.querySelector('#dash-enter-lab').onclick = () => this.onNavigate('lab');
    container.querySelector('#dash-browse-exp').onclick = () => this.onNavigate('experiments');
    container.querySelector('#dash-start-rec').onclick = () => this.onStartExperiment(m.recommended.id);
    container.querySelector('#dash-view-reports').onclick = () => this.onNavigate('reports');
  }

  // =========================================================================
  // B. 3D VIRTUAL LABORATORY
  // =========================================================================
  renderVirtualLab(container) {
    container.classList.add('lab-fullscreen');
    container.innerHTML = `
      <div class="lab-3d-wrapper">
        <div id="lab-canvas-container"></div>

        <div class="lab-hud-top">
          <div class="lab-hud-panel">
            <div style="font-size:0.76rem;color:#67e8f9;font-weight:700;text-transform:uppercase;">Navigation Mode</div>
            <div class="mode-switcher">
              <button class="mode-btn active" id="mode-orbit-btn">Orbit / Explore</button>
              <button class="mode-btn" id="mode-walk-btn">First-Person Walk (WASD)</button>
            </div>
            <div id="walk-hint" class="hidden" style="font-size:0.74rem;color:#cbd5e1;margin-top:6px;">
              Move: <strong>W A S D</strong> &bull; Look: <strong>Drag Mouse</strong> &bull; Interact: <strong>Press E</strong>
            </div>
          </div>

          <div class="lab-hud-panel">
            <div style="font-size:0.76rem;color:#67e8f9;font-weight:700;text-transform:uppercase;">Jump to Workstation</div>
            <div class="station-teleport-bar">
              ${WORKSTATIONS.map(st => `<button class="station-pill-btn" data-jump="${st.id}">${st.name}</button>`).join('')}
            </div>
          </div>
        </div>

        <div id="lab-crosshair" class="lab-crosshair hidden"></div>
        <div id="lab-proximity-prompt" class="lab-proximity-prompt hidden"></div>

        <div id="lab-inspector-drawer" class="lab-inspector-drawer hidden">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-cyan" id="insp-badge">Equipment</span>
            <button id="insp-close" class="btn btn-outline btn-sm">&times;</button>
          </div>
          <h3 id="insp-title" style="color:#0b1f3a;margin-bottom:6px;">Title</h3>
          <p id="insp-desc" style="font-size:0.84rem;color:#475569;margin-bottom:10px;"></p>
          <div id="insp-usage" style="font-size:0.8rem;background:#f8fafc;padding:9px;border-radius:6px;margin-bottom:12px;"></div>
          <div id="insp-experiments-box"></div>
        </div>
      </div>
    `;

    const canvasHost = container.querySelector('#lab-canvas-container');
    const drawer = container.querySelector('#lab-inspector-drawer');
    const proxPrompt = container.querySelector('#lab-proximity-prompt');

    const openInspector = ({ type, equipment, station }) => {
      drawer.classList.remove('hidden');
      if (type === 'equipment' && equipment) {
        container.querySelector('#insp-badge').textContent = `${equipment.category} • ${station ? station.name : ''}`;
        container.querySelector('#insp-title').textContent = equipment.name;
        container.querySelector('#insp-desc').textContent = equipment.desc;
        container.querySelector('#insp-usage').innerHTML = `<strong>Scientific Use:</strong> ${equipment.usage}`;
      } else if (station) {
        container.querySelector('#insp-badge').textContent = `Workstation ${station.code}`;
        container.querySelector('#insp-title').textContent = station.name;
        container.querySelector('#insp-desc').textContent = station.description;
        container.querySelector('#insp-usage').innerHTML = `<strong>Assigned Protocols:</strong> ${station.experiments.length} interactive experiment(s)`;
      }

      const stExps = EXPERIMENTS_CATALOG.filter(e => e.stationId === station.id);
      container.querySelector('#insp-experiments-box').innerHTML = `
        <div style="font-size:0.76rem;font-weight:800;color:#64748b;text-transform:uppercase;margin-bottom:6px;">Station Experiments</div>
        ${stExps.map(exp => `
          <div style="border:1px solid #dce4ef;border-radius:8px;padding:10px;margin-bottom:8px;">
            <div style="font-weight:700;font-size:0.88rem;color:#0b1f3a;">${exp.name}</div>
            <div style="font-size:0.76rem;color:#64748b;margin:3px 0 8px;">${exp.difficulty} • ${exp.estimatedTime}</div>
            <button class="btn btn-primary btn-sm btn-block" data-launch-exp="${exp.id}">Start Practical Experiment</button>
          </div>
        `).join('')}
      `;

      container.querySelectorAll('[data-launch-exp]').forEach(btn => {
        btn.onclick = () => this.onStartExperiment(btn.getAttribute('data-launch-exp'));
      });
    };

    this.activeLabScene = new VirtualLabScene(canvasHost, {
      onSelectObject: openInspector,
      onNearStationChange: (st) => {
        if (st) {
          proxPrompt.classList.remove('hidden');
          proxPrompt.innerHTML = `Near <strong>${st.name}</strong> — Press <strong>E</strong> or click equipment to inspect &amp; run experiments`;
        } else {
          proxPrompt.classList.add('hidden');
        }
      },
      onLaunchExperiment: (expId) => this.onStartExperiment(expId),
      onTimeTick: (secs) => this.storage.addLabTime(secs)
    });

    const orbitBtn = container.querySelector('#mode-orbit-btn');
    const walkBtn = container.querySelector('#mode-walk-btn');
    const walkHint = container.querySelector('#walk-hint');
    const crosshair = container.querySelector('#lab-crosshair');

    orbitBtn.onclick = () => {
      this.activeLabScene.setMode('orbit');
      orbitBtn.classList.add('active');
      walkBtn.classList.remove('active');
      walkHint.classList.add('hidden');
      crosshair.classList.add('hidden');
    };
    walkBtn.onclick = () => {
      this.activeLabScene.setMode('walk');
      walkBtn.classList.add('active');
      orbitBtn.classList.remove('active');
      walkHint.classList.remove('hidden');
      crosshair.classList.remove('hidden');
    };

    container.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => {
        const stId = btn.getAttribute('data-jump');
        this.activeLabScene.focusStation(stId);
        const st = WORKSTATIONS.find(s => s.id === stId);
        if (st) openInspector({ type: 'station', station: st });
      };
    });

    container.querySelector('#insp-close').onclick = () => drawer.classList.add('hidden');
  }

  // =========================================================================
  // C. EXPERIMENTS CATALOG
  // =========================================================================
  renderExperiments(container) {
    const m = this.computeMetrics();
    container.innerHTML = `
      <div class="card" style="margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h3 style="color:#0b1f3a;">Pharmaceutical Practical Simulation Catalog</h3>
          <p style="font-size:0.86rem;color:#475569;">Select any experiment to launch its interactive simulation engine, or enter the 3D Virtual Lab to inspect the apparatus first.</p>
        </div>
        <button class="btn btn-cyan" id="exp-go-3d">Open 3D Lab Environment</button>
      </div>

      <div class="exp-grid">
        ${EXPERIMENTS_CATALOG.map(exp => {
          const isDone = m.completedIds.has(exp.id);
          const expAttempts = m.attempts.filter(a => a.experimentId === exp.id);
          const bestScore = expAttempts.length > 0 ? Math.max(...expAttempts.map(a => a.score)) : null;

          return `
            <div class="exp-card">
              <div>
                <div class="exp-card-top">
                  <span class="badge badge-blue">${exp.category}</span>
                  <span class="badge ${isDone ? 'badge-success' : 'badge-gray'}">
                    ${isDone ? `Completed (Best: ${bestScore}%)` : 'Not Completed'}
                  </span>
                </div>
                <h3>${exp.name}</h3>
                <p class="exp-desc">${exp.description}</p>
                <div class="exp-meta-row">
                  <span>Station: <strong>${exp.stationName}</strong></span>
                  <span>&bull; Difficulty: <strong>${exp.difficulty}</strong></span>
                  <span>&bull; Est: <strong>${exp.estimatedTime}</strong></span>
                </div>
                <div class="exp-tags">
                  ${exp.equipment.map(eq => `<span class="eq-chip">${eq}</span>`).join('')}
                </div>
                <div class="exp-objectives">
                  <strong>Learning Objectives:</strong>
                  <ul>
                    ${exp.objectives.map(o => `<li>${o}</li>`).join('')}
                  </ul>
                </div>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-primary btn-block" data-start-exp="${exp.id}">
                  ${isDone ? 'Re-run Simulation' : 'Start Experiment'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.querySelector('#exp-go-3d').onclick = () => this.onNavigate('lab');
    container.querySelectorAll('[data-start-exp]').forEach(btn => {
      btn.onclick = () => this.onStartExperiment(btn.getAttribute('data-start-exp'));
    });
  }

  // =========================================================================
  // D. LEARNING CENTER
  // =========================================================================
  renderLearningCenter(container) {
    const topic = LEARNING_TOPICS.find(t => t.id === this.selectedTopicId) || LEARNING_TOPICS[0];
    const quizSaved = this.storage.state.quizResults[topic.id];

    container.innerHTML = `
      <div class="learning-layout">
        <div class="card" style="padding:14px;">
          <div class="ws-section-title">Curriculum Modules (9)</div>
          <div class="topic-list">
            ${LEARNING_TOPICS.map(t => {
              const passed = this.storage.state.quizResults[t.id];
              return `
                <button class="topic-btn ${t.id === topic.id ? 'active' : ''}" data-topic="${t.id}">
                  <span>${t.title}</span>
                  ${passed ? `<span class="badge badge-success">${passed.score}/${passed.total}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 style="color:#0b1f3a;font-size:1.25rem;">${topic.title}</h2>
            <button class="btn btn-primary btn-sm" id="lc-launch-related">Practice Related Experiment</button>
          </div>
          <p style="color:#334155;margin-bottom:16px;">${topic.summary}</p>

          <div style="background:#f8fafc;padding:14px;border-radius:8px;margin-bottom:16px;">
            <strong style="color:#0b1f3a;">Learning Objectives:</strong>
            <ul style="padding-left:18px;margin-top:6px;color:#475569;font-size:0.9rem;">
              ${topic.objectives.map(o => `<li>${o}</li>`).join('')}
            </ul>
          </div>

          <h4 style="color:#0b1f3a;margin-bottom:8px;">Key Pharmaceutical Terminology</h4>
          <table class="data-table" style="margin-bottom:20px;">
            <thead><tr><th style="width:180px;">Term</th><th>Definition &amp; Clinical Relevance</th></tr></thead>
            <tbody>
              ${topic.terms.map(tm => `<tr><td><strong>${tm.term}</strong></td><td>${tm.def}</td></tr>`).join('')}
            </tbody>
          </table>

          <div style="border-top:1px solid #dce4ef;padding-top:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h4 style="color:#0b1f3a;">Knowledge Check Quiz</h4>
              ${quizSaved ? `<span class="badge badge-success">Saved Score: ${quizSaved.score} / ${quizSaved.total}</span>` : ''}
            </div>
            <form id="lc-quiz-form">
              ${topic.quiz.map((qItem, qIdx) => `
                <div style="margin-bottom:14px;background:#f8fafc;padding:12px;border-radius:8px;">
                  <div style="font-weight:600;margin-bottom:8px;font-size:0.9rem;">Q${qIdx + 1}. ${qItem.q}</div>
                  ${qItem.options.map((opt, oIdx) => `
                    <label style="display:block;font-size:0.86rem;margin-bottom:4px;cursor:pointer;">
                      <input type="radio" name="q_${qIdx}" value="${oIdx}" required /> ${opt}
                    </label>
                  `).join('')}
                </div>
              `).join('')}
              <button type="submit" class="btn btn-teal btn-sm">Submit Quiz Answers</button>
            </form>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-topic]').forEach(btn => {
      btn.onclick = () => {
        this.selectedTopicId = btn.getAttribute('data-topic');
        this.renderLearningCenter(container);
      };
    });

    container.querySelector('#lc-launch-related').onclick = () => this.onStartExperiment(topic.relatedExp);

    container.querySelector('#lc-quiz-form').onsubmit = async (e) => {
      e.preventDefault();
      let score = 0;
      topic.quiz.forEach((qItem, idx) => {
        const chosen = Number(container.querySelector(`input[name="q_${idx}"]:checked`).value);
        if (chosen === qItem.answer) score++;
      });
      await this.storage.saveQuizResult(topic.id, score, topic.quiz.length);
      this.onToast(`Quiz Submitted: ${score}/${topic.quiz.length}`, 'success');
      this.renderLearningCenter(container);
    };
  }

  // =========================================================================
  // E. MY REPORTS & ANALYTICS
  // =========================================================================
  renderReports(container) {
    const m = this.computeMetrics();
    const user = this.storage.currentUser;

    // Weak areas diagnostic
    const weakNotes = [];
    m.attempts.forEach(a => {
      if (a.mistakes > 0) weakNotes.push(`${a.experimentName}: ${a.mistakes} procedural error(s) — ${a.feedback}`);
    });
    if (m.remainingCount > 0) {
      weakNotes.push(`${m.remainingCount} practical simulation(s) not yet attempted.`);
    }

    container.innerHTML = `
      <div class="card" style="margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h3 style="color:#0b1f3a;">Performance &amp; Laboratory Assessment Report</h3>
          <p style="font-size:0.85rem;color:#475569;">Student: <strong>${user.name}</strong> (${user.id}) &bull; Overall Average: <strong>${m.attempts.length ? m.avgScore + '%' : 'N/A'}</strong></p>
        </div>
        <div class="no-print" style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" id="rep-export-csv">Export CSV</button>
          <button class="btn btn-primary btn-sm" id="rep-export-pdf">Print / Save PDF</button>
        </div>
      </div>

      <div class="two-col-grid" style="margin-bottom:20px;">
        <div class="card">
          <div class="card-header"><span class="card-title">Experiment Scores Overview</span></div>
          ${EXPERIMENTS_CATALOG.map(exp => {
            const expRuns = m.attempts.filter(a => a.experimentId === exp.id);
            const best = expRuns.length ? Math.max(...expRuns.map(r => r.score)) : 0;
            return `
              <div style="margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
                  <span>${exp.name}</span>
                  <strong>${expRuns.length ? best + '%' : 'Not Attempted'}</strong>
                </div>
                <div class="progress-bar-wrap" style="height:8px;">
                  <div class="progress-bar-fill" style="width:${best}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="card">
          <div class="card-header"><span class="card-title">Diagnostic Weak Areas &amp; Suggestions</span></div>
          ${weakNotes.length === 0 ? `
            <p style="color:#059669;font-size:0.88rem;">Outstanding performance! All experiments completed with zero procedural errors.</p>
          ` : `
            <ul style="padding-left:18px;font-size:0.85rem;color:#334155;display:flex;flex-direction:column;gap:8px;">
              ${weakNotes.map(w => `<li>${w}</li>`).join('')}
            </ul>
          `}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><span class="card-title">Detailed Attempt History (${m.attempts.length})</span></div>
        ${m.attempts.length === 0 ? `
          <p style="color:#64748b;font-size:0.88rem;">No completed attempts yet.</p>
        ` : `
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Experiment</th>
                  <th>Date</th>
                  <th>Start / End</th>
                  <th>Duration</th>
                  <th>Final Result</th>
                  <th>Score</th>
                  <th>Mistakes</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${m.attempts.slice().reverse().map(a => `
                  <tr>
                    <td><strong>${a.experimentName}</strong></td>
                    <td>${a.date}</td>
                    <td>${a.startTime} – ${a.completionTime}</td>
                    <td>${a.durationSeconds}s</td>
                    <td>${a.finalResult}</td>
                    <td><span class="badge ${a.score >= 80 ? 'badge-success' : 'badge-warning'}">${a.score}%</span></td>
                    <td>${a.mistakes}</td>
                    <td>${a.status}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    container.querySelector('#rep-export-pdf').onclick = () => window.print();
    container.querySelector('#rep-export-csv').onclick = () => {
      const headers = ['Experiment Name', 'Date', 'Start Time', 'Completion Time', 'Duration (s)', 'Final Result', 'Score', 'Mistakes', 'Status'];
      const rows = m.attempts.map(a => [
        `"${a.experimentName}"`, a.date, a.startTime, a.completionTime, a.durationSeconds, `"${a.finalResult}"`, a.score, a.mistakes, a.status
      ].join(','));
      const csv = [headers.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `PharmaLab_Report_${user.id}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      this.onToast('CSV Report exported.', 'success');
    };
  }

  // =========================================================================
  // F. PROFILE
  // =========================================================================
  renderProfile(container) {
    const user = this.storage.currentUser;
    const m = this.computeMetrics();

    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <div class="card-header"><span class="card-title">Student Profile Information</span></div>
          ${user.isDemo ? `<div class="demo-notice">This is a pre-configured sample student account for evaluation. You may edit details or register a dedicated account anytime.</div>` : ''}
          <form id="profile-edit-form">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" id="prof-name" value="${user.name}" required />
            </div>
            <div class="form-group">
              <label>Student ID</label>
              <input type="text" value="${user.id}" disabled />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" value="${user.email}" disabled />
            </div>
            <div class="form-group">
              <label>Academic Year</label>
              <select id="prof-year">
                ${['1st Year Pharmacy', '2nd Year Pharmacy', '3rd Year Pharmacy', '4th Year Pharmacy', 'PharmD Intern'].map(y =>
                  `<option value="${y}" ${user.year === y ? 'selected' : ''}>${y}</option>`
                ).join('')}
              </select>
            </div>
            <button type="submit" class="btn btn-primary">Save Profile Changes</button>
          </form>
        </div>

        <div class="card">
          <div class="card-header"><span class="card-title">Academic Activity Summary</span></div>
          <table class="data-table">
            <tbody>
              <tr><td>Completed Experiments</td><td><strong>${m.completedCount} / ${m.totalExperiments}</strong></td></tr>
              <tr><td>In-Progress / Remaining</td><td><strong>${m.remainingCount}</strong></td></tr>
              <tr><td>Average Simulation Score</td><td><strong>${m.attempts.length ? m.avgScore + '%' : 'N/A'}</strong></td></tr>
              <tr><td>Total Simulation Attempts</td><td><strong>${m.attempts.length}</strong></td></tr>
              <tr><td>Learning Quizzes Passed</td><td><strong>${Object.keys(this.storage.state.quizResults).length} / ${LEARNING_TOPICS.length}</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelector('#profile-edit-form').onsubmit = async (e) => {
      e.preventDefault();
      const newName = container.querySelector('#prof-name').value.trim();
      const newYear = container.querySelector('#prof-year').value;
      await this.storage.updateProfile(newName, newYear);
      document.getElementById('topbar-username').textContent = newName;
      document.getElementById('topbar-avatar').textContent = newName.charAt(0).toUpperCase();
      this.onToast('Profile updated successfully.', 'success');
    };
  }

  // =========================================================================
  // G. SETTINGS
  // =========================================================================
  renderSettings(container) {
    container.innerHTML = `
      <div class="card" style="max-width:680px;">
        <div class="card-header"><span class="card-title">Platform &amp; Educational Simulation Settings</span></div>
        <div style="margin-bottom:18px;">
          <h4 style="font-size:0.95rem;margin-bottom:4px;">Storage Engine Status</h4>
          <p style="font-size:0.85rem;color:#475569;">
            Active Storage Mode: <strong>${this.storage.backendAvailable ? 'Node.js / Express Persistent Database' : 'Browser LocalStorage Offline Mode'}</strong>
          </p>
        </div>

        <div style="margin-bottom:18px;padding:14px;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;">
          <h4 style="font-size:0.92rem;color:#92400e;margin-bottom:4px;">Educational Simulation Disclaimer</h4>
          <p style="font-size:0.82rem;color:#78350f;">
            PharmaLab is an academic simulation tool designed for pre-laboratory training and conceptual reinforcement. Numerical parameters (such as weighing tolerances and dissolution intervals) reflect educational scenarios and do not replace physical pharmacopoeial testing.
          </p>
        </div>

        <div style="border-top:1px solid #dce4ef;padding-top:16px;">
          <h4 style="font-size:0.95rem;color:#991b1b;margin-bottom:6px;">Reset Student Simulation Progress</h4>
          <p style="font-size:0.83rem;color:#475569;margin-bottom:10px;">Clear all saved experiment attempts, quiz scores, and lab timer records for your current account.</p>
          <button class="btn btn-danger btn-sm" id="settings-reset-btn">Reset All My Progress</button>
        </div>
      </div>
    `;

    container.querySelector('#settings-reset-btn').onclick = async () => {
      if (confirm('Are you sure you want to delete all recorded experiment attempts and quiz scores?')) {
        await this.storage.resetProgress();
        this.onToast('Student progress has been reset.', 'success');
        this.onNavigate('dashboard');
      }
    };
  }
}
