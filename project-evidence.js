'use strict';
/* Each source below was present in the corresponding public repository or ITU report.
   The explanations are editorial walk-throughs, not executions of the underlying models. */
const repositoryRoot='https://github.com/UtkarshGupta-22/';
const officialITU='https://www.itu.int/pub/T-AI4G-AI4GOOD-2026-3';
const projectEvidence={
 neurobin:{
  repo:repositoryRoot+'NeuroBin-AI-Powered-Smart-Waste-Segregation-System',
  ownership:'Team project · Project lead',
  contribution:'I led the NeuroBin team and owned the AI and deployment work. The wider team contributed to the project; the prototype and outcomes are collective achievements.',
  sourceNote:'Public repository documents the CNN, TensorFlow Lite export, Raspberry Pi approach, evaluation script and prototype tests. The 93.56% validation accuracy is a model result reported by the author, not independent field performance. The supplied pitch deck reports TRL 4, under 500 ms Raspberry Pi inference and 250,000+ images; no active pilot or commercial traction is claimed.',
  heading:'Explore recorded prototype tests',
  demoNote:'Watch the original prototype recordings supplied by the project lead. These are documented model outputs, not new predictions or instructions about local recycling rules.',
  samples:[
   {label:'Apple',title:'Biodegradable',description:'The documented prototype recognized the apple as biodegradable and opened the corresponding compartment.',mark:'B',video:'evidence/demos/apple.mp4',poster:'evidence/demos/apple.jpg'},
   {label:'Cardboard',title:'Biodegradable',description:'The documented prototype classified cardboard as biodegradable and opened the corresponding compartment.',mark:'B',video:'evidence/demos/cardboard.mp4',poster:'evidence/demos/cardboard.jpg'},
   {label:'Tetra pack',title:'Non-biodegradable',description:'The documented test classified the beverage tetra pack as non-biodegradable and opened the corresponding compartment.',mark:'N',video:'evidence/demos/tetrapack.mp4',poster:'evidence/demos/tetrapack.jpg'}
  ],
  links:[['Evaluation script','https://github.com/UtkarshGupta-22/NeuroBin-AI-Powered-Smart-Waste-Segregation-System/blob/main/model_evaluation.py'],['ITU report',officialITU]],
  extras:'<button type="button" class="button outline" data-photo-group="iconsdg">Prototype photograph</button>'
 },
 meetmind:{
  repo:repositoryRoot+'MeetMind',
  ownership:'Personal project · Primary contributor',
  contribution:'I own and primarily developed MeetMind as a personal project. The implementation covers the meeting transcription, retrieval and structured synthesis workflow.',
  sourceNote:'The public MeetMind repository documents the Whisper pipeline, retrieval-augmented Q&A, structured briefing and action extraction. No independent accuracy or latency benchmark is claimed.',
  heading:'Walk through the meeting workflow',
  demoNote:'Interactive explanation of the implementation documented in the repository; no meeting recording is uploaded or processed here.',
  samples:[
   {label:'Audio input',title:'Transcribe',description:'Whisper converts meeting audio into text. Long meetings can be split into manageable chunks.',mark:'01'},
   {label:'Context retrieval',title:'Ground the context',description:'Semantic chunks and embeddings are stored and retrieved so the language model can work with relevant meeting context.',mark:'02'},
   {label:'Structured output',title:'Extract decisions and actions',description:'The documented outputs include summary, decisions, risks, executive briefs and follow-up tasks. The code and README describe how these are generated.',mark:'03'}
  ],links:[]
 },
 ali:{
  repo:repositoryRoot+'Data-Analysis-Insights-UIDAI-Hackathon-2026',
  ownership:'Personal project · Primary contributor',
  contribution:'I own and primarily developed the Aadhaar Lifecycle Intelligence analysis, including the custom indices and risk-modeling workflow described in the public repository.',
  sourceNote:'Public repository contains the reproducible notebook and original chart files. The custom indices are research artifacts, not official UIDAI metrics or evidence of government deployment.',
  heading:'Explore the four custom risk indicators',
  demoNote:'Browse the indicators and open the actual chart from the analysis repository. No synthetic district rankings or unverified data are shown.',
  samples:[
   {label:'EGI',title:'Enrolment Gap Index',description:'An analytical indicator for exploring regional enrolment patterns.',mark:'EGI',link:'https://github.com/UtkarshGupta-22/Data-Analysis-Insights-UIDAI-Hackathon-2026/blob/main/EGI.png'},
   {label:'USI',title:'Update Stress Index',description:'An indicator for exploring pressure associated with demographic and biometric updates.',mark:'USI',link:'https://github.com/UtkarshGupta-22/Data-Analysis-Insights-UIDAI-Hackathon-2026/blob/main/USI.png'},
   {label:'BTP',title:'Biometric Transition Pressure',description:'A research indicator for interpreting biometric lifecycle update pressure.',mark:'BTP',link:'https://github.com/UtkarshGupta-22/Data-Analysis-Insights-UIDAI-Hackathon-2026/blob/main/BTP.png'},
   {label:'Risk score',title:'Composite Aadhaar Risk Score',description:'A custom composite risk measure combining analytical signals to identify areas for further examination.',mark:'RISK',link:'https://github.com/UtkarshGupta-22/Data-Analysis-Insights-UIDAI-Hackathon-2026/blob/main/Aadhaar_Risk_Score.png'}
  ],links:[]
 },
 taxi:{
  repo:repositoryRoot+'Taxi-Ride-Analytics-PowerBI-Dashboard',
  ownership:'Personal project · Primary contributor',
  contribution:'I own and primarily developed the Taxi Ride Analytics project, from preparing and modeling the booking data to designing DAX measures and the Power BI dashboard experience.',
  sourceNote:'The public repository documents 148,000+ bookings, six dashboard pages and 20+ KPIs, and includes the workbook and PBIX file. These are project-reported counts, not audited operating results.',
  heading:'Inspect the documented dashboard',
  demoNote:'Navigate the dashboard’s documented areas, then inspect the original Power BI project. These are page descriptions—not a live dashboard or fabricated values.',
  samples:[
   {label:'Overview',title:'Booking overview',description:'Explore booking activity, trip volumes and headline performance indicators in the original dashboard.',mark:'148K+'},
   {label:'Revenue',title:'Revenue analysis',description:'Compare revenue trends and vehicle-related performance with the dashboard’s actual DAX measures.',mark:'DAX'},
   {label:'Cancellations',title:'Cancellations',description:'Examine completed versus cancelled rides and their drivers.',mark:'KPI'},
   {label:'Service quality',title:'Service quality',description:'Inspect reporting on ride performance, customer ratings and operational quality.',mark:'BI'}
  ],
  links:[['Original Power BI file','https://github.com/UtkarshGupta-22/Taxi-Ride-Analytics-PowerBI-Dashboard/blob/main/Taxi_Ride_Analytics.pbix']]
 },
 cinematch:{
  repo:repositoryRoot+'CineMatch-AI',
  ownership:'Personal project · Primary contributor',
  contribution:'I own and primarily developed CineMatch, including the recommendation pipeline, backend API and interactive interface.',
  sourceNote:'The repository documents the TF-IDF and cosine-similarity recommendation method, FastAPI and Streamlit architecture. Hosted demo and API endpoints are listed by the author, but availability was not independently confirmed.',
  heading:'Explore the recommendation architecture',
  demoNote:'This is a step-by-step explanation of the documented system, not a live recommendation query. The repository lists a hosted frontend and API docs.',
  samples:[
   {label:'Metadata',title:'Prepare text features',description:'Normalize available movie metadata into a text representation suitable for vectorization.',mark:'TXT'},
   {label:'Similarity',title:'Rank related movies',description:'TF-IDF transforms the text features into vectors, then cosine similarity ranks related titles.',mark:'ML'},
   {label:'API + UI',title:'Deliver the results',description:'FastAPI provides results to the Streamlit interface; TMDB enriches displayed metadata.',mark:'API'}
  ],
  links:[['Hosted frontend (repository-listed)','https://movie-rec-kj6vaxp3m6pgwvvwzmqver.streamlit.app/'],['API docs (repository-listed)','https://movie-rec-e45h.onrender.com/docs']]
 },
 cybershield:{
  repo:repositoryRoot+'CyberShield-Indian-Fraud-Detection-System',
  ownership:'Personal project · Primary contributor',
  contribution:'I own and primarily developed the fraud detection system, model workflow, API and analyst-facing interface.',
  sourceNote:'Public repository and owner-supplied technical description. The ranking is owner-reported; organizer documentation and independent evaluation are not attached.',
  heading:'Explore the fraud detection pipeline',
  demoNote:'Architecture walk-through, not live transaction scoring or financial advice.',
  samples:[
   {label:'Data prep',title:'Prepare transaction features',description:'Scale and prepare the feature inputs, with an imbalanced-class training workflow.',mark:'ETL'},
   {label:'Model',title:'Score anomalous patterns',description:'Train supervised classifiers with Scikit-learn and XGBoost to flag potentially suspicious transactions.',mark:'ML'},
   {label:'API',title:'Expose inference',description:'Use Flask REST endpoints and a Streamlit analyst console for review, with Docker packaging.',mark:'API'}
  ],links:[]
 },
 classroom:{
  repo:repositoryRoot+'Smart-Classroom-System-for-Enhanced-Learning',
  ownership:'Personal project · Primary contributor',
  contribution:'I own and primarily developed the multimodel frame-processing prototype and model integrations.',
  sourceNote:'Public repository and owner-supplied technical description. No deployment, student data or verified effectiveness claims are presented.',
  heading:'Explore the three vision components',
  demoNote:'Conceptual walk-through only. No student footage, face identification, tracking or live camera functionality is included.',
  samples:[
   {label:'YOLOv8',title:'Object detection',description:'Identify configured object classes such as mobile phones in the prototype.',mark:'CV'},
   {label:'DeepFace',title:'Face-recognition component',description:'The original project includes an attendance recognition component. This site does not process biometric information.',mark:'FR'},
   {label:'MediaPipe',title:'Landmark estimation',description:'Estimate pose landmarks as a technical vision task, without inferring attention or intent.',mark:'POSE'}
  ],links:[]
 }
};
const sourceRecords={
 'AI for Good Innovate for Impact Interim Report 2026':{type:'Official publication',detail:'ITU publication page and original entry supplied. Use Case 10 is a report identifier; publication does not signify an award or endorsement.',url:officialITU,label:'Open ITU report',album:'itu',index:1},
 'VBYLD and NeuroBin in the press':{type:'Press clippings',detail:'Original newspaper clippings supplied by Utkarsh; the clipping documents the coverage, not additional third-party validation of model performance.',album:'press'},
 'India International Trade Fair (IITF)':{type:'Event photograph',detail:'Original event photograph supplied. It documents pitching participation.',album:'iitf'},
 'Srijan Tech Hackathon':{type:'Event photograph',detail:'Award and demonstration photographs supplied. The first-place outcome is owner-reported; the organizer result is not attached.',album:'iifm'},
 'Shark Tank Business Pitching':{type:'Owner-reported',detail:'First-place result is reported in Utkarsh’s professional record; an organizer result or certificate is not attached.'},
 'India Innovates 2026':{type:'Event photograph',detail:'Original venue photograph supplied. Category result and overall team count are owner-reported; Unstop result or certificate is not attached.',album:'india'},
 'EVOLOTHON 1.0':{type:'Event photograph',detail:'Photograph with trophy and certificate supplied. The category result is owner-reported; a readable certificate or organizer result is not attached.',album:'evolothon'},
 'Delhi Nxt':{type:'Event photographs',detail:'Presentation and delegation photographs supplied. These document the showcase, not a government endorsement or procurement.',album:'delhi'},
 'MyBharat Hack for Social Cause · VBYLD 2026':{type:'Event photographs',detail:'Exhibition and delegation photographs plus press clippings supplied. National finalist status and evaluation details are owner-reported; selection documentation is not attached.',album:'vbyld'},
 'Boeing BUILD 5.0':{type:'Event photograph',detail:'T-Hub group photograph supplied; finalist selection and participation count are owner-reported.',album:'boeing'},
 'ICONSDG 2025':{type:'Prototype photograph',detail:'Original prototype photograph supplied. The reward amount is owner-reported; award documentation is not attached.',album:'iconsdg'}
};
function getSourceRecord(h){return sourceRecords[h[2]]||{type:'Owner-reported',detail:'Recorded in Utkarsh’s professional portfolio. Individual credentials have not been independently inspected; see the LinkedIn profile for uploaded material.'}}
function sourceClass(r){return r.type==='Official publication'?'official':r.album?'artifact':'owner'}
function sourceActions(r){return (r.url?'<a class="source-link" href="'+r.url+'" target="_blank" rel="noopener">'+r.label+'</a>':'')+(r.album?'<button class="source-link" type="button" data-photo-group="'+r.album+'"'+(r.index!==undefined?' data-photo-index="'+r.index+'"':'')+'>View original material</button>':'')+(r.type!=='Official publication'?'<a class="source-link" href="https://www.linkedin.com/in/utkarsh-gupta-profile" target="_blank" rel="noopener">LinkedIn profile &amp; media</a>':'')}
