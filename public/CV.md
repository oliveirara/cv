# Renan Alves de Oliveira

*AI & Software Engineer | Production Data & AI Systems | Ph.D. in Astrophysics*

- **Location:** Maringá, Paraná, Brazil
- **Email:** fisica.renan@gmail.com
- **Links:** [Website](https://oliveirara.github.io/cv/), [LinkedIn](https://www.linkedin.com/in/oliveirara/), [GitHub](https://github.com/oliveirara)
- **Research profiles:** [ORCID](https://orcid.org/0000-0002-0200-3833), [Google Scholar](https://scholar.google.com/citations?user=WsKXAeQAAAAJ), [NASA ADS](https://ui.adsabs.harvard.edu/search/q=orcid%3A0000-0002-0200-3833&sort=date%20desc), [INSPIRE](https://inspirehep.net/authors/1708827), [Lattes](http://lattes.cnpq.br/1895596998416086)

*Last updated December 2026.*

## Summary

AI and Software Engineer with a Ph.D. in Astrophysics. I started out building computational models for astronomical data; today I design, build, and ship production data and AI systems on AWS, OCI, Azure, and GCP, from ETL/ELT pipelines and large-scale inference to computer vision models, multi-agent LLM systems, APIs, and web front ends. Recent work includes a satellite weed-mapping pipeline serving 1,100+ farms and fitness metrics shipped to millions of Samsung Galaxy Watch users. I work with everyone from engineers to C-level executives, and with Sales and Customer Success from scoping through deployment.

## Experience

### AI Developer Specialist
BemAgro S.A., Ribeirão Preto, SP (Remote)  
*Mar 2026 – Present*

- Built and operated the production satellite weed-mapping pipeline (Sentinel-2 ingestion from STAC catalogs, cloud masking, super-resolution, per-field weed-pressure maps) powering the client-facing product on ephemeral Oracle Cloud (OCI) VMs, serving 1,100+ farms across ~5,200 runs in a single production week (peak of 270 concurrent VMs) and 13,100+ successful runs.
- Developed the weed-mapping model from its first version (CNN) to its replacement by a fine-tuned Vision Transformer foundation model, validated against drone ground truth with cross-validation and bootstrap 95% CIs: +37% weed-patch IoU, −27% missed heavily infested fields, and nearly 2× more infested fields estimated with lower error.
- Developed a computer vision pipeline processing multispectral drone and satellite imagery (NDVI, SAVI, EVI, among others) for automated crop health assessment and precision recommendations.
- Accelerated CPU inference 2.8× (bf16, ≤0.36 pp drift) with memory-budgeted processing to fit large farms on 8 GB VMs. Hardened reliability with automatic failover between satellite data providers and a structured retryable/non-retryable error taxonomy.
- Implemented end-to-end run_id tracing across scheduler, VM, and pipeline with per-step latency and peak-RAM profiling; established a model registry with GitHub Actions model promotion workflows, MLflow tracking, and 770+ pytest tests.
- Integrated the pipeline with the company's geospatial platform (FastAPI, Celery, PostgreSQL/PostGIS): scheduled acquisitions, ingestion APIs, and parallel bucket uploads with idempotent retries.
- Provisioned and operated compute across OCI, Azure, and GCP.
- Partnered with Sales, Customer Success, and external clients to define product and UI improvements; presented statistical model diagnostics and roadmaps directly to the CEO.
- Accelerated engineering delivery with AI coding tools (Claude Code, Codex, Antigravity, Kiro), backed by rigorous code review and automated testing.

### AI Specialist
Turing (formerly Psyche Aerospace), Campinas, SP  
*Jan 2025 – Jan 2026*

- Architected and deployed production multi-agent systems on AWS managing 200+ specialized agents and 1,000+ API integrations (LangChain, LlamaIndex, n8n, WSO2) with RAG, web search, and third-party services to automate complex back-office workflows at scale.
- Deployed a scalable multi-tenant FastAPI service on Kubernetes (AWS EKS), serving multiple client workloads from a unified service.
- Built an automated image analysis and environmental recovery reporting pipeline for an enterprise client using the Anthropic Claude API and OpenAI API, converting raw imagery into structured, domain-specific reports.
- Created and deployed APIs for Robotic Process Automation (RPA) integrating GUI applications and LLMs.
- Implemented a high-performance RAG system using GPU-accelerated FAISS (flat index) over 3M+ documents, achieving 95–100% recall with low latency for hallucination detection and real-time information retrieval.
- Built AWS infrastructure (EC2, SageMaker, Bedrock, EKS) to automate data collection and fine-tuning of Microsoft Phi-4 on a large-scale agricultural corpus, delivering a domain-specific LLM for agribusiness.

### Samsung Electronics (Samsung R&D Institute Brazil)
Campinas, SP  
*Aug 2022 – Dec 2024*

**Project Leader** (Sep 2023 – Dec 2024)

- Led end-to-end development of advanced fitness metrics for Samsung Galaxy Watch (VO2max/%VO2max, AT/AnT detection, HRmax estimation), coordinating a 12-person cross-functional team to ship features to millions of active users on schedule.
- Coordinated sensor data integration (heart rate, accelerometer, GPS) and algorithm validation with research teams.
- Co-inventor of a patent application (WO2026073326A1) for estimating calorie sources (carbohydrate, fat, protein), stamina, training load, and recovery time from smartwatch and body-composition (BIA) data, using ML models of respiratory exchange ratio and energy expenditure trained on metabolic-cart data from 532 participants.
- Gave regular milestone and model-evolution presentations to internal clients and leadership, with technical and business documentation aligning R&D progress with company goals.

**Data Engineer Sr** (Aug 2022 – Dec 2024)

- Built automated ETL pipelines (Python/Pandas, PostgreSQL) for processing time-series health metrics (HR, speed, VO2/VCO2), improving model training efficiency and reducing manual preprocessing time.
- Implemented an automated data quality and validation framework in CI/CD (GitHub Actions), reducing production data errors and ensuring cross-environment integrity.
- Redesigned data ingestion and storage architecture (MinIO S3-compatible object storage, PostgreSQL), accelerating data retrieval and enabling real-time time-series monitoring dashboards in Microsoft Power BI.

### Researcher (Ph.D.)
Universidade Federal do Espírito Santo (UFES) & CBPF, Vitória, ES  
*Aug 2018 – Apr 2024*

- Built a consolidated compilation of 30,000+ strong gravitational lensing systems from 50+ literature catalogs ahead of the Rubin Observatory, cross-matched with redshifts and velocity dispersions, and used it to test General Relativity: combined with previous samples, it gives the most stringent constraint on the PPN parameter γ.
- Built a static-site data platform for the 30k-system catalog: a Python ETL that reads from an S3-compatible object store and writes sharded JSON, a React/TypeScript front end with client-side search (first version in Streamlit), and CI/CD on GitHub Actions; cut the initial data load from 125 MB to 6 MB.
- Selected targets and prepared imaging cutouts, finding charts, and visibility plots for spectroscopic follow-up proposals (Gemini, SOAR, CASLEO, SIFS) with collaborators in Brazil, Argentina, and the US.
- Generated image cutouts for the catalog in seven wide-field surveys (CFHTLenS, CS82, RCSLenS, KiDS, HSC, DES, DESI Legacy) and cross-matched it with photometric and spectroscopic catalogs (e.g., SDSS, LAMOST).
- Administered the research group's HPC cluster on Enterprise Linux (CentOS) from 2019; optimized computational workflows with Cython, Numba, and parallelization, and mentored students in Python and Unix/Shell.

### Visiting Researcher (Ph.D. Sandwich, CAPES-PDSE)
Flatiron Institute, Center for Computational Astrophysics, New York, NY  
*Nov 2019 – Mar 2020*

- Developed a neural emulator (V-Net, PyTorch) that maps fast linear predictions to fully non-linear N-body simulations (Quijote), more accurate than state-of-the-art approximate methods (COLA) and generalizing to unseen cosmologies; accepted at the NeurIPS 2020 Machine Learning and the Physical Sciences workshop.
- Contributed to a field-level emulator with StyleGAN-style conditioning on cosmological parameters (ApJ 2023, 90+ citations) and to a study of what the network learns about structure formation (PNAS Nexus 2023); continued the collaboration remotely through 2021.
- Benchmarked model deployment via ONNX to OpenVINO and TensorRT for fast single-GPU inference.

### Researcher (M.Sc.)
Universidade Estadual de Londrina (UEL), Londrina, PR  
*Aug 2016 – Sep 2018*

- Tested statistical isotropy and Gaussianity of Planck CMB maps at all scales (ℓ up to 1500) with multipole and Fréchet vectors and Pearson's χ² tests, over ~400 GB of Monte Carlo simulations run on SLURM clusters; published in Physics of the Dark Universe (2020).
- Developed polyMV, a Python/C library that converts spherical harmonic coefficients into multipole vectors, listed in the Astrophysics Source Code Library (ascl:2007.009). Research visit to UFRJ (Nov 2017).

### Undergraduate Researcher
Universidade Estadual de Londrina (UEL), Londrina, PR  
*Mar 2011 – Feb 2016*

- Research projects in cosmology (unfunded 2011–2013; UEL scholarship 2015–2016): analytical solutions of the Friedmann equations, gravitational torsion, and CMB two-point correlation function and power spectrum.

### Junior Researcher (Summer Intern)
Hydrologic Research Center, Del Mar, CA  
*Jul 2014 – Aug 2014*

- Ran a sensitivity analysis of the Infinite Slope Model (factor of safety vs. soil type, thickness, and slope) for landslide prediction; the work informed HRC's extension of its landslide prediction system.

## Education

### Ph.D. in Astrophysics, Cosmology and Gravitation
Universidade Federal do Espírito Santo (UFES), Vitória, ES  
*Aug 2018 – Apr 2024*

- Thesis: *Probing Cosmology with an Eye on Rubin: from Strong Lensing to the Large-Scale Structure of the Universe*. Advisor: Martín Makler; co-advisor: Shirley Ho (Flatiron Institute). CAPES scholarship, with a CAPES-PDSE sandwich period at the Flatiron Institute.

### M.Sc. in Physics
Universidade Estadual de Londrina (UEL), Londrina, PR  
*Aug 2016 – Sep 2018*

- Dissertation: *Isotropy Tests Using Multipole Vectors on Small Scales*. Advisor: Thiago dos Santos Pereira. CAPES scholarship.

### Exchange Student, Applied Physics (Science without Borders)
California State University San Marcos (CSUSM), San Marcos, CA  
*Jul 2013 – May 2014*

### B.Sc. in Physics
Universidade Estadual de Londrina (UEL), Londrina, PR  
*Mar 2010 – Mar 2016*

- Senior thesis: *Exploring the Anisotropies of the Cosmic Microwave Background*. Advisor: Thiago dos Santos Pereira.

## Technical Skills

- **AI, LLMs & Machine Learning:** PyTorch, TensorFlow, Vision Transformers, CNNs, LLM Fine-Tuning (LoRA), Multi-Agent Systems, RAG, FAISS, LangChain, LlamaIndex, n8n, WSO2, Anthropic Claude API, OpenAI API, Google Gemini API, ONNX, OpenVINO, TensorRT, AI-Assisted Development (Claude Code, Codex, Antigravity, Kiro)
- **Data Engineering & Platforms:** Python, SQL, PostgreSQL/PostGIS, ETL/ELT Pipelines, Pandas, MLflow, DVC, MinIO, RustFS, STAC, Power BI
- **Backend, Frontend & Software Engineering:** FastAPI, Celery, REST APIs, TypeScript, React, Streamlit, C, Cython, Numba, R, Shell, pytest, Git (GitHub, GitLab)
- **Cloud, DevOps & Observability:** AWS (ECS, EKS, EC2, SageMaker, Bedrock), OCI, Azure, GCP, Kubernetes, Docker, Terraform, CI/CD (GitHub Actions), Distributed Tracing, Logging & Monitoring, Linux (CentOS/RHEL, Ubuntu), HPC (SLURM)
- **Geospatial & Scientific Computing:** Earth Observation (Sentinel-2, Landsat, Planet), Multispectral Imagery, Astronomical Surveys (Planck, HST, JWST, SDSS, HSC), Parallel Computing, Bayesian Inference, Monte Carlo, Statistical Testing
- **Ways of Working:** Agile (Scrum, Kanban), Jira, Confluence, Code Review, Technical Documentation, Mentoring

## Open Source & Projects

- **LaStBeRu / slcomp** — Database and web dashboard of 30,000+ strong lensing systems (tables, FITS cutouts, images). [cosmoobs.github.io/slcomp](https://cosmoobs.github.io/slcomp) (2022 – 2026)
- **polyMV** — Python/C library converting spherical harmonic coefficients into multipole and Fréchet vectors (ascl:2007.009). [github.com/oliveirara/polymv](https://github.com/oliveirara/polymv) (2017 – 2026)
- **trilogy** — Python 3 port and sole maintainer of Dan Coe's tool that converts astronomical FITS images into color images, published on PyPI (v1.1.1); referenced in the original project. [github.com/oliveirara/trilogy](https://github.com/oliveirara/trilogy) (2022 – 2026)
- **JWST Lenses** — Interactive multi-band gallery of JWST lensing systems (TypeScript), with a Python pipeline that queries MAST and builds white-balanced RGB composites with trilogy. [oliveirara.github.io/jwst-lenses](https://oliveirara.github.io/jwst-lenses) (2025)
- **Skin cancer detection from photographs (Programa Centelha ES, FAPES/FINEP)** — Technical co-founder in a four-person team; developed CNN prototypes (ResNet, EfficientNet) for skin lesion classification; the proposal was selected for funding in the state's innovation program. (2019 – 2020)

## Patents

- Novi Junior, S. L., Baum, F., Beltrame, T., et al. (17 inventors, incl. **Alves de Oliveira, R.**). “Method and system for estimating calorie sources of energy expenditure of a user during physical activities”. *Samsung Eletrônica da Amazônia*, PCT/BR2024/050454, filed 2024, published 2026 (pending). [WO2026073326A1](https://patents.google.com/patent/WO2026073326A1/en)

## Publications

- França, J. P. C., Makler, M., Nightingale, J., Beloto, I., Cypriano, E., **Alves de Oliveira, R.**, Gonçalves, T. S. “Constraints on modified gravity from follow-up observations of 20 strong lensing systems”. *Revista Mexicana de Astronomía y Astrofísica, Serie de Conferencias* 60, 211–212, 2026. [doi:10.22201/ia.14052059p.2026.60.183](https://doi.org/10.22201/ia.14052059p.2026.60.183)
- **Alves de Oliveira, R.**, França, J. P. C., Makler, M. “The Last Stand Before Rubin: a consolidated sample of strong lensing systems in wide-field surveys”. *arXiv preprint*, 2025. [arXiv:2509.09798](https://arxiv.org/abs/2509.09798)
- Jamieson, D., Li, Y., **Alves de Oliveira, R.**, Villaescusa-Navarro, F., Ho, S., Spergel, D. N. “Field-level neural network emulator for cosmological N-body simulations”. *The Astrophysical Journal* 952, 145, 2023. [doi:10.3847/1538-4357/acdb6c](https://doi.org/10.3847/1538-4357/acdb6c)
- Jamieson, D., Li, Y., He, S., Villaescusa-Navarro, F., Ho, S., **Alves de Oliveira, R.**, Spergel, D. N. “Simple lessons from complex learning: what a neural network model learns about cosmic structure formation”. *PNAS Nexus* 2, pgac250, 2023. [doi:10.1093/pnasnexus/pgac250](https://doi.org/10.1093/pnasnexus/pgac250)
- França, J. P. C., Makler, M., Beloto, I., Cypriano, E., **Alves de Oliveira, R.**, Gonçalves, T. S., Nightingale, J. “The Last Stand Before Rubin: semi-automated inverse modelling of galaxy-galaxy strong lensing systems”. *Proceedings of the IAU* 18 (S381), 31–34, 2022. [doi:10.1017/S1743921323004222](https://doi.org/10.1017/S1743921323004222)
- **Alves de Oliveira, R.**, Li, Y., Villaescusa-Navarro, F., Ho, S., Spergel, D. N. “Fast and Accurate Non-Linear Predictions of Universes with Deep Learning”. *NeurIPS 2020 Workshop on Machine Learning and the Physical Sciences*. [arXiv:2012.00240](https://arxiv.org/abs/2012.00240)
- **Alves de Oliveira, R.**, Pereira, T. S., Quartin, M. “CMB statistical isotropy confirmation at all scales using multipole vectors”. *Physics of the Dark Universe* 30, 100608, 2020. [doi:10.1016/j.dark.2020.100608](https://doi.org/10.1016/j.dark.2020.100608)
- **Alves de Oliveira, R.**, Pereira, T. S., Quartin, M. “polyMV: Multipolar coefficients converter”. *Astrophysics Source Code Library*, 2020. [ascl:2007.009](https://ascl.net/2007.009)
- **Alves de Oliveira, R.**, Pereira, T. S., Quartin, M. “MVs and FVs for Planck 2015 and 2018 temperature maps obtained by polyMV”. Dataset, *Zenodo*, 2020. [doi:10.5281/zenodo.3857932](https://doi.org/10.5281/zenodo.3857932)
- **Alves de Oliveira, R.** “Probing cosmology with an eye on Rubin: from strong lensing to the large scale structure of the universe”. Ph.D. thesis, UFES, 2024. [doi:10.5281/zenodo.25166081](https://doi.org/10.5281/zenodo.25166081)
- **Alves de Oliveira, R.** “Testes de isotropia utilizando vetores de multipolo em pequenas escalas”. M.Sc. dissertation (in Portuguese), UEL, 2018. [repositorio.uel.br/handle/123456789/16747](https://repositorio.uel.br/handle/123456789/16747)

## Selected Talks & Posters

- “LaStBeRu: Compilation Status, Current Use Cases, and Next Steps”, *IV Workshop on Lensing by Galaxies and Clusters (LeGaC)*, CBPF, Rio de Janeiro (2026)
- “From Astrophysics to Health & Wellness Technology” (invited talk, in Portuguese), *Física Além da Academia*, UFES, Vitória (2024)
- “The LaStBeRu Database”, *III LeGaC*, CBPF, Rio de Janeiro (2024)
- “The Last Stand Before LSST: a compilation of strong lensing systems in wide-field surveys”, *II LeGaC*, CBPF, Rio de Janeiro (2022)
- Workshop facilitator, *XI Friends of Friends Meeting*, Córdoba, Argentina (2022)
- “The Last Stand Before LSST: strong lensing systems with ground-based images from wide-field surveys” (oral), *CosmoBR 2020+1*, Guarapari, ES (2021)
- “Fast and Accurate Non-Linear Predictions of Universes with Deep Learning” (poster), *NeurIPS 2020 Workshop on ML and the Physical Sciences* (2020)
- “Predicting non-linear fields with different cosmologies with deep learning”, *II Physics Webinars* (2020)
- “Gravitational Lenses, Deep Learning and Large Scale Structure”, *COSMO Annual Meeting*, CBPF (2020)
- “Analytical Solutions for Einstein Rings and their Magnifications in Singular Isothermal Lens Models”, *I LeGaC*, CBPF (2019)
- “CMB statistical isotropy confirmation at all scales using multipole vectors” (poster), *Verão Quântico*, Anchieta, ES (2019)
- “Testing CMB Isotropy Using Multipole Vectors on Small Scales” (poster), *IV José Plínio Baptista School on Cosmology*, Pedra Azul, ES (2018)
- Earlier: “Exploring the Anisotropies of the CMB” (poster, XX Physics Week UEL, 2015); “Analytical Solutions of the Friedmann Equations” (poster, XXXV Congresso Paulo Leal Ferreira, IFT-UNESP, 2012); UEL Undergraduate Research Meetings (2012, 2015, 2016) (2012 – 2016)

## Teaching & Mentoring

- Informal mentoring of high-school and undergraduate research students, including lectures on gravitational lensing, Python, and Unix (2019 – 2024)
- Guest lecture on careers in physics and astrophysics, astronomy course for Biology students (2023)
- Teaching internship, *Introduction to Relativity*, UFES (2022)
- Guest lecture with hands-on notebooks on astronomical survey data, course *Big Data and Astroinformatics* ([github.com/oliveirara/astro-class](https://github.com/oliveirara/astro-class)) (2021)
- Teaching internship (undergraduate physics), UEL (2017)
- Short course: *Introduction to LaTeX, LyX and Mathematica* (invited), XXI Physics Week, UEL (2016)

## Awards, Grants & Fellowships

- CAPES Ph.D. Scholarship, UFES (2018 – 2022)
- Programa Centelha ES (FAPES/FINEP): startup proposal selected for funding (2020)
- CAPES-PDSE Sandwich Doctorate Fellowship, Flatiron Institute (New York) (2019 – 2020)
- CAPES M.Sc. Scholarship, UEL (2016 – 2018)
- Undergraduate research scholarship, UEL (2015 – 2016)
- “Semester at CSU San Marcos” certificate, American Culture and Language Institute, CSUSM (2014)
- Science without Borders full scholarship (CAPES) for one year of study in the US (2013 – 2014)
- “Outstanding Effort” award, American Culture and Language Institute, CSUSM (2013)
- Prêmio Nossa Gente de Londrina, *Jornal de Londrina* (2012)

## Service, Organization & Outreach

- HPC cluster administrator, research group (PPGCosmo), UFES (2019 – 2024)
- Student representative (one-year term), Graduate Program in Astrophysics, Cosmology and Gravitation (PPGCosmo), UFES (2021)
- Public talks: gravitational lensing at *O Universo no Parque* (Vitória, 2019); career talks on being an astrophysicist (2021); *Solar Telescopes* at Super STEM Saturday (San Marcos, CA, 2014) (2014 – 2021)
- Organizer: First Winter School of the Physics Graduate Program (2017) and Physics Department Seminar Series (2016), UEL; website maintenance for the graduate program and the theoretical physics group (2011 – 2018)
- Volunteer, Londrina Astronomy Study and Outreach Group (GEDAL) (2006 – 2018)
- Organizer: UEL Career Fair (*Feira das Profissões*) (2012 – 2017)
- Popular science article: “O Big Bang: sobre os erros e equívocos mais comuns”, *Revista AstroNova*, pp. 35–36 (2014)
- Member, Society of Physics Students, CSUSM (2013)
- Volunteer member, PET Física (MEC Tutorial Education Program), UEL (2012 – 2013)
- Astronomy guide (scholarship), Astronomical Observatory of the UEL Museum of Science and Technology: public lectures, short courses, and sky observations; organizer of *Série Cosmos* (13 weeks of screenings and talks, 2011) (2010 – 2012)

## Schools & Training

- Astro Hack Week 2020 (online); Deep Learning course, CBPF (2020) (2020)
- CODATA-RDA Research Data Science Summer School (ICTP, online, 2020; ICTP-SAIFR, São Paulo, 2017) (2017, 2020)
- Verão Quântico (2019); II South American Dark Matter Workshop; IV José Plínio Baptista School on Cosmology (2018) (2018 – 2019)
- School on Open Problems in Cosmology and IV CosmoSul, ICTP-SAIFR, São Paulo (2017)
- Summer schools: IFGW/Unicamp (2016), IFUSP (2012), CBPF (2012), Orbital Dynamics and Planetology (2011, 2012) (2011 – 2016)

## Languages & Certifications

- **Languages:** Portuguese (Native), English (Full Professional Proficiency), Spanish (Comprehension)
- **Certifications:** Data Science, Institute of Computing, Unicamp (100 h, 2022–2023)
