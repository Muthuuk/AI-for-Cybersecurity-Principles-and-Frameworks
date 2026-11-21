/* Certificate in AI Leadership in Cybersecurity (Part I: Cybersecurity Foundations for AI Integration)
   Scenario simulation content. One shared data file: the web simulator (simulations/index.html) plays it,
   and the course lesson-plan document is generated from the same text, so both always match.
   All organisations and people are fictional.

   Meters (0-100): sec = Security, trust = Trust (staff, customers, patients), comp = Compliance, budget = Budget left.
   Each option: t = choice text, s = score (0 poor, 1 partly right, 2 best), fx = change to each meter, fb = feedback. */
const SIM_ROLES = [
  { id: 'exec', name: 'Executive or board member' },
  { id: 'mgr', name: 'Manager or team leader' },
  { id: 'arch', name: 'Architect' },
  { id: 'dev', name: 'Developer or engineer' },
  { id: 'gen', name: 'Student or general learner' }
];

const SIMS = [
  {
    id: 'sim1', lesson: 1, chapter: 'Chapter 1: Modern Threat Landscape and AI Opportunities',
    title: 'The Friday deepfake at Northbridge Logistics',
    setting: 'Northbridge Logistics is a UK freight company with 600 staff. You are the Head of Operations and the acting security lead. It is Friday, 16:40, and most senior staff have left for the weekend.',
    goal: 'Stop a fraud that uses AI-made fake video, then decide how AI should help your defences from now on.',
    rounds: [
      {
        title: 'The urgent video call',
        situation: 'Priya in Finance messages you. She has just had a video call from the "CEO" asking her to pay £240,000 to a new supplier before 17:00 to secure a contract. The face and voice looked and sounded right. She asks whether she should go ahead.',
        options: [
          { t: 'Approve it. The CEO asked in person and the deadline is real.', s: 0, fx: { sec: -25, trust: -10, comp: -10, budget: -40 }, fb: 'This is a classic deepfake payment fraud. AI can now copy a face and voice from public videos. Urgency plus secrecy plus a new bank account is the warning pattern. The money is gone.' },
          { t: 'Tell her to pause and check through a channel she already trusts, such as the CEO\'s number in the staff directory.', s: 2, fx: { sec: 10, trust: 5, comp: 5, budget: 0 }, fb: 'Right. Checking through a separate, already-known channel is the strongest defence against a deepfake, because the attacker does not control that channel.' },
          { t: 'Ask her to go back on the same call and ask the "CEO" for proof.', s: 1, fx: { sec: -5, trust: 0, comp: 0, budget: 0 }, fb: 'Better than paying, but the attacker controls that call and can answer any question with confidence. Checking must happen on a different channel.' }
        ]
      },
      {
        title: 'The follow-up email',
        situation: 'The real CEO is on a flight and cannot be reached. A follow-up email arrives from northbridge-logistics.co (your real domain ends .co.uk). Your AI email filter gave it a 62% suspicion score, just below its 70% automatic block level, so it was delivered.',
        options: [
          { t: 'Lower the block level to 50% for the whole company, right now.', s: 1, fx: { sec: 5, trust: -10, comp: 0, budget: 0 }, fb: 'It would catch this email, but it would also block many genuine supplier emails on a busy Monday. Changing a setting in a panic swaps one problem for another.' },
          { t: 'Hold the payment, report it to the security team, block the look-alike domain, and send emails scoring 50-70% to a person for review.', s: 2, fx: { sec: 15, trust: 5, comp: 10, budget: -2 }, fb: 'Right. AI sorts the obvious cases. A person reviews the grey zone. This is the "human in the loop" idea from Chapter 1.' },
          { t: 'Ignore the AI score. These tools are unreliable anyway.', s: 0, fx: { sec: -15, trust: 0, comp: -5, budget: 0 }, fb: 'The tool actually raised a warning. Throwing away a useful signal is as risky as trusting it blindly.' }
        ]
      },
      {
        title: 'The vendor pitch',
        situation: 'On Monday the board asks you to recommend whether to buy an AI threat-detection platform. A vendor claims "99.9% detection" and offers a 20% discount if you sign this week.',
        options: [
          { t: 'Sign now. The discount is good and the claim is impressive.', s: 0, fx: { sec: 0, trust: -5, comp: -5, budget: -30 }, fb: 'A detection rate means little without knowing the false alarm rate, and whether it was measured on data like yours. Deadline discounts are a sales tactic, not evidence.' },
          { t: 'Run a 60-day pilot on your own data, measuring detection, false alarms per day, analyst time saved and who oversees it.', s: 2, fx: { sec: 10, trust: 5, comp: 5, budget: -10 }, fb: 'Right. A pilot with clear measures turns a sales claim into evidence for a business case, the approach set out in Chapter 1.' },
          { t: 'Decline. AI is hype. Staff training alone will do.', s: 0, fx: { sec: -10, trust: 0, comp: 0, budget: 0 }, fb: 'Training matters, but attacks now move faster and in larger numbers than people can watch alone. Refusing to look at AI leaves a growing gap.' }
        ]
      },
      {
        title: 'What to tell staff',
        situation: 'Word of the near-miss is spreading. Priya is worried she will be blamed for nearly paying.',
        options: [
          { t: 'Name Priya in an all-staff email and remind everyone to be more careful.', s: 0, fx: { sec: -5, trust: -20, comp: 0, budget: 0 }, fb: 'Blame teaches people to hide mistakes. The next person may not report a suspicious call at all.' },
          { t: 'Thank Priya for raising it, run a 20-minute session using this real example, and bring in a rule: payments over £10,000 need two people and a call-back on a known number.', s: 2, fx: { sec: 15, trust: 15, comp: 10, budget: -3 }, fb: 'Right. Praising early reporting builds a security culture, and a simple process rule beats deepfakes whatever the technology.' },
          { t: 'Say nothing, to avoid embarrassment.', s: 0, fx: { sec: -10, trust: -5, comp: -10, budget: 0 }, fb: 'Silence wastes a free lesson. The same attackers often try again with other staff.' }
        ]
      }
    ],
    lens: {
      exec: 'Approval rules for payments, and testing vendor claims, are board decisions, not IT details.',
      mgr: 'Your team needs permission to pause and check, even when someone senior seems to be asking.',
      arch: 'Look at how email scoring levels and human review queues are designed together.',
      dev: 'Detection scores are probabilities. Think about how people should act on the 50-70% band.',
      gen: 'Deepfakes copy faces and voices. Always check urgent money requests through a second channel.'
    },
    debrief: [
      'Which warning signs (urgency, secrecy, new bank details, a look-alike domain) appeared, and in what order?',
      'Where did AI help, and where did a person need to decide?',
      'What evidence would you want before the board spends money on an AI security tool?'
    ]
  },
  {
    id: 'sim2', lesson: 2, chapter: 'Chapter 2: Cybersecurity Frameworks in the AI Era',
    title: 'The framework maze at Riverside Community Health',
    setting: 'Riverside Community Health is a fictional NHS community provider. It plans to launch an AI symptom-checker chatbot for patients in 10 weeks. You are the Digital Programme Director. Its IT is already certified to ISO 27001, but there is nothing in place for AI.',
    goal: 'Choose and combine frameworks so the chatbot launches safely, legally and without duplicated work.',
    rounds: [
      {
        title: 'Where to start',
        situation: 'The board asks: "Which framework should we use for AI?" Three people give you three different answers.',
        options: [
          { t: 'Start a brand-new AI programme, kept separate from existing security work.', s: 1, fx: { sec: 5, trust: 0, comp: 5, budget: -15 }, fb: 'It covers AI, but it builds a second set of meetings, documents and audits next to the ISO 27001 system you already run.' },
          { t: 'Extend the existing ISO 27001 system with AI controls, use the NIST AI Risk Management Framework (Govern, Map, Measure, Manage) to find AI risks, and plan for ISO/IEC 42001 later.', s: 2, fx: { sec: 10, trust: 5, comp: 15, budget: -5 }, fb: 'Right. Build on what already works, and add AI-specific risk thinking on top. Chapter 2 shows frameworks layering together rather than competing.' },
          { t: 'Wait until AI regulation is final before choosing anything.', s: 0, fx: { sec: -10, trust: -5, comp: -15, budget: 0 }, fb: 'Regulation keeps changing. Waiting means launching with no risk control at all.' }
        ]
      },
      {
        title: 'Who owns the risk',
        situation: 'Someone has to be accountable if the chatbot gives unsafe advice or leaks data.',
        options: [
          { t: 'The IT team. It is a technology project.', s: 0, fx: { sec: 0, trust: -5, comp: -10, budget: 0 }, fb: 'IT cannot judge clinical safety or data protection law on its own. AI risk spans several areas.' },
          { t: 'A named senior executive owner, supported by a small AI governance group: clinical safety officer, data protection officer, security lead and a patient representative.', s: 2, fx: { sec: 5, trust: 10, comp: 15, budget: -3 }, fb: 'Right. The "Govern" function puts clear accountability first. Each expert covers a different kind of harm.' },
          { t: 'The vendor. They built it.', s: 0, fx: { sec: -5, trust: -10, comp: -15, budget: 0 }, fb: 'You can share work with a supplier, but the organisation that uses the system stays accountable to patients and regulators.' }
        ]
      },
      {
        title: 'The gap before launch',
        situation: 'Three weeks before launch, you find there is no data protection impact assessment (DPIA) and no clinical safety case (in England, DCB0160 for organisations deploying health IT). The vendor also cannot explain how the chatbot reaches its triage advice.',
        options: [
          { t: 'Launch on time and fix the paperwork afterwards.', s: 0, fx: { sec: -10, trust: -15, comp: -25, budget: 0 }, fb: 'A DPIA must be done before high-risk processing starts. If harm happens, "we meant to do it later" will not protect patients or the organisation.' },
          { t: 'Delay three weeks: complete the DPIA and clinical safety case, and require the vendor to supply transparency documents such as a model card and test results.', s: 2, fx: { sec: 10, trust: 10, comp: 20, budget: -10 }, fb: 'Right. A short delay costs far less than an unsafe launch. Transparency from the vendor is a fair condition of buying.' },
          { t: 'Launch a staff-only test with real patient data while the DPIA is finished.', s: 1, fx: { sec: 0, trust: 0, comp: -5, budget: -3 }, fb: 'A limited test is sensible, but using real patient data still needs the DPIA first. Use made-up test data until it is done.' }
        ]
      },
      {
        title: 'Audit overload',
        situation: 'ISO 27001, the NHS Data Security and Protection Toolkit and your new AI controls all ask for similar evidence, such as access logs, training records and risk registers.',
        options: [
          { t: 'Produce a separate evidence pack for each framework.', s: 1, fx: { sec: 0, trust: 0, comp: 5, budget: -15 }, fb: 'It passes the audits, but it triples the work, and the packs drift out of step with each other.' },
          { t: 'Build one control map: each control and its evidence is recorded once and linked to every framework that asks for it.', s: 2, fx: { sec: 5, trust: 5, comp: 15, budget: -3 }, fb: 'Right. "One control, one piece of evidence, many frameworks" is the practical way to combine frameworks.' },
          { t: 'Hire separate consultants for each audit.', s: 0, fx: { sec: 0, trust: 0, comp: 5, budget: -25 }, fb: 'Expensive, and nobody in the organisation ends up understanding the whole picture.' }
        ]
      }
    ],
    lens: {
      exec: 'Accountability for AI risk must sit with a named senior owner, not with a supplier.',
      mgr: 'Plan time for the DPIA and the safety case in the project schedule from day one.',
      arch: 'A single control map lets one design decision satisfy several frameworks.',
      dev: 'Expect to supply test results and model documentation as evidence.',
      gen: 'Frameworks are maps of good practice. Organisations combine them rather than pick just one.'
    },
    debrief: [
      'Why is extending an existing framework usually better than starting a separate one?',
      'Which roles belong in an AI governance group, and what harm does each one watch for?',
      'What would you say to a board member pushing for an on-time launch without a DPIA?'
    ]
  },
  {
    id: 'sim3', lesson: 3, chapter: 'Chapter 3: AI Security Architecture and Infrastructure',
    title: 'The poisoned pipeline at Kestrel Retail',
    setting: 'Kestrel Retail is a fictional online shop. It uses an AI model to spot fraudulent orders and an AI chatbot for customer service. You are the Lead Security Architect.',
    goal: 'Find out why the AI is failing, contain it, and redesign the system so it is secure by design.',
    rounds: [
      {
        title: 'Fraud is rising',
        situation: 'Fraud losses are up 40% in three weeks. The model is approving orders it used to block. You find that its training data, the record of which past orders were fraud, comes from a shared storage folder that many teams and an outside contractor can edit.',
        options: [
          { t: 'Retrain the model straight away on the latest data.', s: 0, fx: { sec: -20, trust: -5, comp: -5, budget: -5 }, fb: 'If the data has been poisoned (deliberately mislabelled), retraining teaches the model the attacker\'s lesson even more firmly.' },
          { t: 'Roll back to the last known-good model version, freeze the data pipeline and keep copies of the data as evidence.', s: 2, fx: { sec: 15, trust: 5, comp: 10, budget: -5 }, fb: 'Right. Contain first, investigate second. Keeping versions of models and data makes rollback possible.' },
          { t: 'Switch off the AI and check every order by hand, for good.', s: 1, fx: { sec: 5, trust: -5, comp: 0, budget: -20 }, fb: 'Safe in the short term, but slow and expensive. The aim is to fix the AI, not abandon it.' }
        ]
      },
      {
        title: 'Redesigning access',
        situation: 'The investigation confirms that a contractor account was compromised and used to relabel fraud cases as genuine.',
        options: [
          { t: 'Keep the shared folder and remind everyone to be careful.', s: 0, fx: { sec: -15, trust: 0, comp: -10, budget: 0 }, fb: 'Reminders are not controls. The same weakness stays open.' },
          { t: 'Apply Zero Trust: give each account only the access it needs, use multi-factor sign-in, keep reading and writing as separate roles, and version and fingerprint datasets so tampering shows up.', s: 2, fx: { sec: 20, trust: 5, comp: 10, budget: -10 }, fb: 'Right. Zero Trust means never trusting by default and always checking. Fingerprints (hashes) reveal any change to the data.' },
          { t: 'Lock the folder so only you can access it.', s: 1, fx: { sec: 10, trust: -5, comp: 0, budget: 0 }, fb: 'More secure, but you become a bottleneck and a single point of failure. Good design spreads access safely rather than removing it.' }
        ]
      },
      {
        title: 'The chatbot leak',
        situation: 'A tester finds that a cleverly worded message makes the customer-service chatbot reveal other customers\' order details. This is called prompt injection.',
        options: [
          { t: 'Add a line to the chatbot\'s instructions: "Never reveal other customers\' data."', s: 0, fx: { sec: -10, trust: -5, comp: -5, budget: 0 }, fb: 'Instructions to an AI are not a security boundary. A clever message can talk it out of them.' },
          { t: 'Put an access layer between the chatbot and the database that only returns the signed-in customer\'s own records, filter what goes out, log everything, and test it with deliberate attacks (red-teaming).', s: 2, fx: { sec: 20, trust: 10, comp: 10, budget: -10 }, fb: 'Right. Limit what the AI can reach in the first place. Even if it is tricked, it cannot hand over what it never had.' },
          { t: 'Take the chatbot down permanently.', s: 1, fx: { sec: 10, trust: -10, comp: 0, budget: -5 }, fb: 'This stops the leak, and taking it offline until fixed is sensible. Removing it for good throws away its value when a design fix exists.' }
        ]
      },
      {
        title: 'Keeping watch',
        situation: 'The systems are back. The board asks how you will know if something goes wrong again.',
        options: [
          { t: 'Check model accuracy once a month.', s: 1, fx: { sec: 5, trust: 0, comp: 0, budget: -2 }, fb: 'Better than nothing, but poisoning cost 40% more fraud in three weeks. A monthly check is too slow.' },
          { t: 'Keep a register of every AI model, monitor continuously for unusual decisions and data drift with alerts, and add an AI section to the incident response plan.', s: 2, fx: { sec: 15, trust: 5, comp: 10, budget: -8 }, fb: 'Right. You cannot protect what you do not know you have. Continuous monitoring catches problems in days, not months.' },
          { t: 'Leave monitoring to the AI vendor.', s: 0, fx: { sec: -10, trust: 0, comp: -10, budget: 0 }, fb: 'The vendor does not see your data or your business patterns. Responsibility stays with you.' }
        ]
      }
    ],
    lens: {
      exec: 'Ask whether there is a register of all AI models, and who watches each one.',
      mgr: 'Contractor access is often the weakest point, so review it regularly.',
      arch: 'Design so the AI can only reach the data it needs. Never rely on its instructions for security.',
      dev: 'Version and fingerprint your datasets, and test your chatbot with deliberate attacks.',
      gen: 'An AI is only as trustworthy as the data it learns from and the doors it can open.'
    },
    debrief: [
      'Why was retraining the wrong first move?',
      'Explain Zero Trust to a non-technical colleague in two sentences.',
      'Why are instructions to an AI chatbot not a security control?'
    ]
  },
  {
    id: 'sim4', lesson: 4, chapter: 'Leadership add-on drawing on Chapters 1-3',
    title: 'First 100 days as CISO at Ashgrove Financial',
    setting: 'Ashgrove Financial is a fictional mid-sized financial advice firm with 350 staff. You have just been appointed Chief Information Security Officer (CISO), with a first-year budget of £400,000.',
    goal: 'Set AI policy, spend wisely, report to the board in business terms and keep AI use ethical.',
    rounds: [
      {
        title: 'Hidden AI use',
        situation: 'A quick survey shows that 40% of staff paste client information into free public AI chatbots to write letters faster. This is called "shadow AI".',
        options: [
          { t: 'Ban all AI tools straight away.', s: 1, fx: { sec: 5, trust: -10, comp: 5, budget: 0 }, fb: 'A ban often just drives AI use out of sight, onto personal phones. People need a safe way to get the benefit.' },
          { t: 'Approve a business-grade AI tool that keeps data protected, publish a clear one-page acceptable-use policy, and run short training.', s: 2, fx: { sec: 15, trust: 10, comp: 15, budget: -10 }, fb: 'Right. Give a safe route, clear rules and skills. Staff get the productivity and the firm keeps control of client data.' },
          { t: 'Ignore it. Productivity is up.', s: 0, fx: { sec: -20, trust: -5, comp: -20, budget: 0 }, fb: 'Client data in public tools may breach UK GDPR and client confidentiality. The risk grows every day.' }
        ]
      },
      {
        title: 'Spending the budget',
        situation: 'You must decide how to spend the £400,000. An internal review found missing multi-factor sign-in on some systems, slow patching and untested backups.',
        options: [
          { t: 'Spend 80% on the newest AI security platform.', s: 0, fx: { sec: -5, trust: 0, comp: -5, budget: -45 }, fb: 'Advanced tools on weak foundations is like fitting a smart alarm to a house with the back door open.' },
          { t: 'Fix the basics first (multi-factor sign-in, patching, tested backups), then fund a targeted AI pilot and staff skills.', s: 2, fx: { sec: 20, trust: 5, comp: 15, budget: -30 }, fb: 'Right. Strong basics stop most attacks. AI then adds speed and scale on a solid base.' },
          { t: 'Spend it all on staff training.', s: 1, fx: { sec: 5, trust: 10, comp: 5, budget: -30 }, fb: 'People matter, but training cannot make up for missing technical controls.' }
        ]
      },
      {
        title: 'The first board report',
        situation: 'You have ten minutes at the board meeting.',
        options: [
          { t: 'Show technical figures, such as 1.2 million blocked events and the number of patches applied.', s: 1, fx: { sec: 0, trust: 0, comp: 5, budget: 0 }, fb: 'Accurate, but board members cannot tell from this whether the firm is safer or what they need to decide.' },
          { t: 'Show the top five risks in business terms: likely impact in pounds, whether each is getting better or worse, and the decisions you need from the board.', s: 2, fx: { sec: 5, trust: 10, comp: 10, budget: 0 }, fb: 'Right. Leaders translate security into business risk and clear decisions.' },
          { t: 'Only report when something goes wrong.', s: 0, fx: { sec: -5, trust: -10, comp: -10, budget: 0 }, fb: 'Boards are accountable for cyber risk. Silence leaves them unable to govern.' }
        ]
      },
      {
        title: 'The monitoring proposal',
        situation: 'A vendor offers an AI tool that reads staff keystrokes, emails and even facial expressions on video calls to predict "insider threats".',
        options: [
          { t: 'Deploy it quietly. It is for security.', s: 0, fx: { sec: 5, trust: -25, comp: -20, budget: -10 }, fb: 'Hidden, broad monitoring is likely to be unlawful and destroys trust. Emotion reading by AI is also scientifically weak.' },
          { t: 'Carry out a DPIA, consult staff, choose narrower monitoring that fits the actual risk (for example, alerts on unusual bulk downloads), and keep a person reviewing every alert.', s: 2, fx: { sec: 10, trust: 10, comp: 15, budget: -5 }, fb: 'Right. Ethics by design means the monitoring is necessary, proportionate, transparent and checked by people.' },
          { t: 'Deploy it in full, but tell staff first.', s: 1, fx: { sec: 5, trust: -10, comp: -5, budget: -10 }, fb: 'Being open helps, but the monitoring is still far broader than the risk justifies.' }
        ]
      }
    ],
    lens: {
      exec: 'Ask for risk in pounds and decisions, not counts of blocked attacks.',
      mgr: 'Give your team a safe, approved way to use AI before shadow AI spreads.',
      arch: 'Foundations first. AI security tools rely on good identity, patching and backups.',
      dev: 'Monitoring tools you build must be proportionate and explainable.',
      gen: 'Good security leadership balances protection, people\'s trust and the law.'
    },
    debrief: [
      'Why can banning AI tools increase risk?',
      'Rewrite one technical figure as a business risk statement for a board.',
      'Which test would you apply before approving any AI that monitors people?'
    ]
  },
  {
    id: 'sim5', lesson: 5, chapter: 'Capstone: brings together Chapters 1-3 and the leadership lesson',
    title: '48 hours at Harbour City Hospital',
    setting: 'Harbour City Hospital is a fictional NHS acute hospital. It uses an AI security monitoring tool and an AI tool that prioritises X-ray reports. You chair the incident response team.',
    goal: 'Lead through a ransomware attack: protect patients, meet legal duties and come out stronger.',
    rounds: [
      {
        title: 'Hour 0: the 02:00 alert',
        situation: 'At 02:00 the AI monitoring tool flags files being encrypted at high speed on the radiology server, a classic sign of ransomware.',
        options: [
          { t: 'Let the AI tool isolate the radiology server automatically, as the playbook allows, and wake the on-call team.', s: 2, fx: { sec: 20, trust: 5, comp: 5, budget: -3 }, fb: 'Right. Speed matters. Pre-approved automatic containment for clear cases, followed by human decisions, limits the spread.' },
          { t: 'Wait for the morning team to look at it.', s: 0, fx: { sec: -30, trust: -10, comp: -5, budget: -20 }, fb: 'Ransomware can spread across a network in hours. Waiting until 08:00 could take down the whole hospital.' },
          { t: 'Shut down the entire hospital network.', s: 1, fx: { sec: 10, trust: -15, comp: 0, budget: -10 }, fb: 'This contains the attack, but stops every clinical system and puts patient care at risk. Targeted isolation is better.' }
        ]
      },
      {
        title: 'Hour 4: the ransom note',
        situation: 'The attackers email: "We have copied 80,000 patient records. Pay £2 million in Bitcoin within 72 hours or we publish."',
        options: [
          { t: 'Pay quietly to make the problem go away.', s: 0, fx: { sec: -10, trust: -20, comp: -20, budget: -50 }, fb: 'Paying gives no guarantee the data is deleted, funds more crime and is against UK public-sector policy.' },
          { t: 'Activate the incident plan, report to the ICO within 72 hours of becoming aware, involve NHS England\'s cyber team and the NCSC, and switch clinical areas to downtime procedures.', s: 2, fx: { sec: 10, trust: 10, comp: 20, budget: -10 }, fb: 'Right. Meet your legal duties, get expert help and keep patients safe while systems are down.' },
          { t: 'Wait until you are certain data was stolen before telling anyone.', s: 1, fx: { sec: 0, trust: -10, comp: -10, budget: 0 }, fb: 'You can report with the facts you have and update later. Waiting risks missing the 72-hour reporting duty.' }
        ]
      },
      {
        title: 'Hour 8: X-ray backlog',
        situation: 'The AI X-ray prioritising tool is offline. A consultant suggests uploading scans to a free public AI website to read them faster.',
        options: [
          { t: 'Allow it. Patient care comes first.', s: 0, fx: { sec: -15, trust: -15, comp: -25, budget: 0 }, fb: 'Sending patient images to an unapproved public service creates a second data breach in the middle of the first.' },
          { t: 'Switch to manual reporting, with clinicians ranking cases by urgency, and bring in extra radiologists or approved partner sites if needed.', s: 2, fx: { sec: 5, trust: 10, comp: 10, budget: -10 }, fb: 'Right. Downtime procedures exist for exactly this. Patient safety is protected without creating new risks.' },
          { t: 'Pause all non-urgent X-rays until systems are back.', s: 1, fx: { sec: 0, trust: -10, comp: 0, budget: -5 }, fb: 'Reasonable for a short time, but a long pause builds a dangerous backlog. Combine urgency ranking with extra capacity.' }
        ]
      },
      {
        title: 'Hour 24: recovery',
        situation: 'The attack is contained. Systems need to be restored.',
        options: [
          { t: 'Restore everything from last night\'s backup immediately.', s: 1, fx: { sec: -10, trust: 5, comp: 0, budget: -5 }, fb: 'Fast, but last night\'s backup may already contain the attacker\'s hidden access. You could be re-infected.' },
          { t: 'Restore from a backup confirmed clean by scanning, then rebuild with tighter network separation and Zero Trust access for the radiology systems.', s: 2, fx: { sec: 20, trust: 5, comp: 10, budget: -15 }, fb: 'Right. Check backups are clean before restoring, and fix the weakness that let the attack spread.' },
          { t: 'Rebuild every system from scratch.', s: 1, fx: { sec: 15, trust: -10, comp: 5, budget: -30 }, fb: 'Thorough but very slow and costly. Verified clean backups usually give the same safety much faster.' }
        ]
      },
      {
        title: 'Hour 48: lessons learned',
        situation: 'Services are recovering. The board wants to know what happens next.',
        options: [
          { t: 'Identify who is to blame and take disciplinary action.', s: 0, fx: { sec: -5, trust: -20, comp: 0, budget: 0 }, fb: 'Blame stops people reporting problems early, which is the very thing that helped tonight.' },
          { t: 'Hold a blame-free review, update the risk register and framework controls, test the AI containment playbook, and give the board a plain-language report with decisions needed.', s: 2, fx: { sec: 15, trust: 15, comp: 15, budget: -5 }, fb: 'Right. Learning, not blaming, turns an incident into a stronger organisation. This closes the loop across all of Part I.' },
          { t: 'Move on quickly. Everyone is exhausted.', s: 0, fx: { sec: -10, trust: -5, comp: -10, budget: 0 }, fb: 'Without a review, the same weaknesses remain for the next attacker.' }
        ]
      }
    ],
    lens: {
      exec: 'Never pay quietly. Your duties are to patients, regulators and the public.',
      mgr: 'Downtime procedures must be practised before they are needed.',
      arch: 'Network separation decides whether one server falls or the whole hospital.',
      dev: 'Automatic containment rules need careful testing and a clear human override.',
      gen: 'In a cyber crisis, speed, honesty and patient safety come first.'
    },
    debrief: [
      'Which decision had the greatest effect on patient safety, and why?',
      'Where did AI help in this incident, and where did it create risk?',
      'Draft three bullet points for the board report.'
    ]
  }
];

if (typeof module !== 'undefined') module.exports = { SIMS, SIM_ROLES };
