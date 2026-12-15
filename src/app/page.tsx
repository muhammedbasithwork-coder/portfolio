const basePath = process.env.GITHUB_PAGES === "true" ? "/portfolio" : "";

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Muhammed Basith home">
          <span>MB</span>
        </a>
        <div className="nav-links">
          <a href="#research">Research</a>
          <a href="#cv">CV</a>
          <a href="#about">Profile</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Computer Vision · Biomedical AI · Research</p>
          <h1>
            Muhammed
            <br />
            <span>Basith.</span>
          </h1>
          <p className="intro">
            Aspiring PhD researcher developing intelligent, interpretable, and
            clinically meaningful computer vision systems.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#research">
              Explore research <span>↗</span>
            </a>
            <a
              className="button secondary"
              href="mailto:muhammedbasithwork@gmail.com"
            >
              Get in touch
            </a>
            <a className="button secondary" href={`${basePath}/Muhammed_Basith_CV.pdf`} download>
              Download CV
            </a>
          </div>
        </div>

        <div className="orbit" aria-label="Research interests">
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="orbit-core">
            <span>AI</span>
          </div>
          <span className="orbit-label label-one">Vision</span>
          <span className="orbit-label label-two">Medical</span>
          <span className="orbit-label label-three">Reliability</span>
        </div>
      </section>

      <section className="section" id="research">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Research &amp; Publications</h2>
        </div>

        <div className="papers">
          <article className="paper featured">
            <div className="paper-number">01</div>
            <div className="paper-content">
              <div className="paper-tags">
                <span>Medical Imaging</span>
                <span>Computer Vision</span>
              </div>
              <h3>
                SC-MSDNet: Spatial-consistent multi-view self-distillation for
                retinal OCT classification
              </h3>
              <p>
                A spatially consistent deep learning framework for robust retinal
                OCT classification, achieving 99.5% accuracy on OCT2017 and
                strong zero-shot generalization.
              </p>
              <div className="paper-meta">
                <span>Computers in Biology and Medicine · 2026</span>
                <a href={`${basePath}/papers/SC-MSDNet_Spatial-consistent_multi-view_self-distillation_for_retinal_OCT_classification.pdf`} target="_blank" rel="noreferrer">
                  Read paper <b>↗</b>
                </a>
              </div>
            </div>
          </article>

          <article className="paper">
            <div className="paper-number">02</div>
            <div className="paper-content">
              <div className="paper-tags">
                <span>Shape Analysis</span>
                <span>Clinical CT</span>
              </div>
              <h3>
                Spherical Tensor Harmonic Moments for Vertebral Surface
                Descriptors
              </h3>
              <p>
                Rotation-, scale-, and translation-invariant geometric descriptors
                for vertebral morphology analysis in clinical CT.
              </p>
              <div className="paper-meta">
                <span>Lin. University College · 2026</span>
                <a href={`${basePath}/papers/Spherical_Tensor_Harmonic_Moments_for_Rotation.pdf`} target="_blank" rel="noreferrer">
                  Read paper <b>↗</b>
                </a>
              </div>
            </div>
          </article>

          <article className="paper">
            <div className="paper-number">03</div>
            <div className="paper-content">
              <div className="paper-tags">
                <span>Graph Learning</span>
                <span>Explainability</span>
              </div>
              <h3>
                Reliability-Aware and Explainability-Driven Evaluation of GNNs
              </h3>
              <p>
                A comprehensive reliability framework for GCN, GAT, and GraphSAGE
                covering confidence calibration and model interpretability.
              </p>
              <div className="paper-meta">
                <span>Citation Network Study · 2026</span>
                <a href={`${basePath}/papers/Reliability-Aware_and_Explainability-Driven.pdf`} target="_blank" rel="noreferrer">
                  Read paper <b>↗</b>
                </a>
              </div>
            </div>
          </article>

          <article className="paper">
            <div className="paper-number">04</div>
            <div className="paper-content">
              <div className="paper-tags">
                <span>Multimodal AI</span>
                <span>IoT</span>
              </div>
              <h3>
                Multimodal Foundation Models and IoT for Intelligent Gait Recovery
              </h3>
              <p>
                A forward-looking framework for adaptive stroke rehabilitation,
                bridging acute monitoring and long-term home-based recovery.
              </p>
              <div className="paper-meta">
                <span>Biomedical Rehabilitation · 2026</span>
                <a href={`${basePath}/papers/Multimodal_Foundation_Models_and_IoT.pdf`} target="_blank" rel="noreferrer">
                  Read paper <b>↗</b>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="cv-section" id="cv">
        <div className="section-heading cv-heading">
          <p className="eyebrow">Academic &amp; professional profile</p>
          <h2>Curriculum Vitae</h2>
        </div>

        <div className="cv-grid">
          <article className="cv-block">
            <p className="cv-label">Education</p>
            <div className="cv-entry">
              <div>
                <span>2022–2025</span>
                <h3>BSc Computer Science</h3>
                <p>Lincoln University College · Abu Dhabi, UAE</p>
              </div>
            </div>
            <div className="cv-entry">
              <div>
                <span>Graduated 2022</span>
                <h3>High School Certificate</h3>
                <p>The Model Private School · Commerce Stream</p>
              </div>
            </div>
          </article>

          <article className="cv-block">
            <p className="cv-label">Experience</p>
            <div className="cv-entry">
              <div>
                <span>2024–2025</span>
                <h3>Field Survey Officer — Team Lead</h3>
                <p>Symmetry Research Consultants · Dubai Holdings</p>
              </div>
            </div>
            <div className="cv-entry">
              <div>
                <span>2023–2024</span>
                <h3>Field Survey Officer</h3>
                <p>Symmetry Research Consultants · Abu Dhabi Municipality</p>
              </div>
            </div>
            <div className="cv-entry">
              <div>
                <span>2023</span>
                <h3>Billing &amp; Invoice Processing Assistant</h3>
                <p>Elixir Group of Companies</p>
              </div>
            </div>
            <div className="cv-entry">
              <div>
                <h3>Sales Associate (Part-Time)</h3>
                <p>THREADS · Abu Dhabi, UAE</p>
              </div>
            </div>
          </article>

          <article className="cv-block cv-projects">
            <p className="cv-label">Academic projects</p>
            <div className="cv-entry">
              <div>
                <span>2023–2024 · Final year thesis</span>
                <h3>Real-Time Emotion Detection</h3>
                <p>CNN-based facial emotion recognition with Flask, TensorFlow, OpenCV, and live webcam analysis.</p>
              </div>
            </div>
            <div className="cv-entry">
              <div>
                <span>2023–2024 · Academic project</span>
                <h3>Comfort Clean HR Web Application</h3>
                <p>Full-stack role-based HR platform with attendance, payroll, leave workflows, 2FA, and reporting.</p>
              </div>
            </div>
          </article>

          <article className="cv-block cv-skills">
            <p className="cv-label">Technical toolkit</p>
            <div className="skill-cloud">
              <span>Python</span>
              <span>PyTorch</span>
              <span>TensorFlow</span>
              <span>Computer Vision</span>
              <span>Medical Imaging</span>
              <span>Graph Neural Networks</span>
              <span>Explainable AI</span>
              <span>OpenCV</span>
              <span>Flask</span>
              <span>PHP</span>
              <span>SQL</span>
              <span>Git</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Keras</span>
              <span>PyTorch Geometric</span>
              <span>NumPy</span>
              <span>Pandas</span>
              <span>Scikit-learn</span>
              <span>Matplotlib</span>
              <span>REST APIs</span>
              <span>Model Calibration</span>
              <span>Vision Transformers</span>
            </div>
            <p className="cv-label cv-sub-label">Languages</p>
            <p className="cv-languages">
              English (Fluent) · Hindi (Fluent) · Arabic (Conversational) ·
              Malayalam (Native)
            </p>
            <a className="cv-download" href={`${basePath}/Muhammed_Basith_CV.pdf`} download>
              Download full CV <b>↓</b>
            </a>
          </article>

          <article className="cv-block cv-publications">
            <p className="cv-label">Publications &amp; research</p>
            <ol className="publication-list">
              <li>
                <strong>SC-MSDNet: Spatial-consistent multi-view self-distillation for retinal OCT classification.</strong>{" "}
                Mubassir Javad Mujeeb, Muhammed Basith, et al. (2026).
                <em> Computers in Biology and Medicine (Q1).</em>{" "}
                DOI: 10.1016/j.compbiomed.2026.003896.
              </li>
              <li>
                <strong>Multimodal Foundation Models and IoT Ecosystems for Personalized, Intelligent Gait Recovery in Stroke Rehabilitation.</strong>{" "}
                Mubassir Javad Mujeeb, Muhammed Basith, Munawar Savad Mujeeb,
                Salif Bin Sakeer (2026). Proceedings of IEEE WF-IoT.
              </li>
              <li>
                <strong>Spherical Tensor Harmonic Moments for Rotation- and Scale-Invariant Vertebral Surface Descriptors in Clinical CT.</strong>{" "}
                Mubassir Javad Mujeeb, Muhammed Basith (2026). Accepted to
                ITT-2026 (35% acceptance rate).
              </li>
              <li>
                <strong>Dual-System Neuroeconomics of Intertemporal Health–Sustainability Trade-offs.</strong>{" "}
                Piotr Kalinowski, Muhammed Basith, Mubassir Javad Mujeeb
                (2026). Accepted to IEEE ICISAS 2026; collaborative work with
                the University of Warwick team.
              </li>
              <li>
                <strong>RF-EMN: A Lightweight Retinal Flow-Enhanced Manifold Network for Efficient OCT Image Classification.</strong>{" "}
                Mubassir Javad Mujeeb, Munawar Savad, Muhammed Basith (2026).
                Accepted to the 4th IEEE DMIHER International Conference on
                Artificial Intelligence in Healthcare, Education and Industry.
              </li>
              <li>
                <strong>LEDN: Lesion Ecosystem Dynamics Network with Pathology Ecosystem Complexity Index for Interpretable Retinal OCT Image Classification.</strong>{" "}
                Mubassir Javad Mujeeb, Muhammed Basith (2026). Preprint.
              </li>
              <li>
                <strong>Reliability-Aware &amp; Explainability-Driven Evaluation of Graph Neural Networks on Citation Networks.</strong>{" "}
                Mubassir Javad Mujeeb, Muhammed Basith (2026). Proceedings of
                IEEE CCNCPS 2026 (32.1% acceptance rate).
              </li>
            </ol>
          </article>

          <article className="cv-block">
            <p className="cv-label">Memberships &amp; service</p>
            <div className="cv-entry">
              <div>
                <span>2026–Present</span>
                <h3>IEEE Member</h3>
                <p>Institute of Electrical and Electronics Engineers</p>
              </div>
            </div>
            <div className="cv-entry">
              <div>
                <span>2026</span>
                <h3>Peer Reviewer</h3>
                <p>IEEE DELCON · Reviewed 2 papers</p>
              </div>
            </div>
            <div className="cv-entry">
              <div>
                <h3>Community Service Volunteer</h3>
                <p>Abu Dhabi, UAE</p>
              </div>
            </div>
          </article>

          <article className="cv-block">
            <p className="cv-label">Certifications</p>
            <ul className="cv-certifications">
              <li>AI &amp; Digital Forensics Summer School — Khalifa University × Google.org (2025)</li>
              <li>AI/ML in Space Biology Training — NASA Ames Research Center (2025)</li>
              <li>Prompt Engineering — Dubai Future Foundation (2025)</li>
              <li>ChatGPT in Smart Learning — Hamdan Bin Mohammed Smart University (2025)</li>
              <li>1 Million Prompters Program — Dubai Centre for AI (2025)</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="profile" id="about">
        <div className="profile-copy">
          <p className="eyebrow">Research profile</p>
          <h2>Where engineering meets clinical impact.</h2>
          <p>
            My work explores how computer vision, graph learning, and multimodal
            foundation models can turn complex biomedical data into reliable,
            interpretable, and human-centered clinical insights.
          </p>
        </div>
        <div className="interest-list">
          <div>
            <span>01</span>
            <h3>Medical Image Analysis</h3>
          </div>
          <div>
            <span>02</span>
            <h3>Trustworthy &amp; Explainable AI</h3>
          </div>
          <div>
            <span>03</span>
            <h3>Geometric Deep Learning</h3>
          </div>
          <div>
            <span>04</span>
            <h3>Multimodal Biomedical Systems</h3>
          </div>
        </div>
      </section>

      <footer id="contact">
        <p className="eyebrow">Open to research opportunities</p>
        <h2>Let&apos;s advance meaningful AI together.</h2>
        <a href="mailto:muhammedbasithwork@gmail.com">
          muhammedbasithwork@gmail.com <span>↗</span>
        </a>
        <a
          className="linkedin-link"
          href="https://www.linkedin.com/in/muhammed-basith-7bb86a373"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn profile <span>↗</span>
        </a>
        <div className="footer-bottom">
          <span>© 2026 Muhammed Basith</span>
          <span>Computer Vision &amp; Biomedical AI</span>
        </div>
      </footer>
    </main>
  );
}
