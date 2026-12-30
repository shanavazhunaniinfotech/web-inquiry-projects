/* Book A Trainer, Design 2 public pages: page behaviour. Loads before ../../script.js, which adds the chat, basket, menu and pop-ups.
   Example content only. Nothing here is sent or stored. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sv = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var ROOT = window.BAT.app.replace(/app\/$/, ''), IMG = new URL('../img/', ROOT).href; // works from Home and from every page folder
  var IC = {
    x: sv('<path d="M6 6l12 12M18 6 6 18"/>'), arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'), check: sv('<path d="m5 12 5 5 9-10"/>'),
    pin: sv('<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'), cal: sv('<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'), screen: sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    left: sv('<path d="m15 18-6-6 6-6"/>'), right: sv('<path d="m9 18 6-6-6-6"/>'), down: sv('<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>'),
    share: sv('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
    mail: sv('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'), doc: sv('<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>'),
    shield: sv('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'), users: sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>'),
    star: sv('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'), link: sv('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'),
    heart: sv('<path d="M12 20s-8-4.600-8-10.300A4.400 4.400 0 0 1 12 7a4.400 4.400 0 0 1 8 2.700C20 15.400 12 20 12 20z"/>'), trio: sv('<circle cx="12" cy="8" r="3"/><path d="M6.500 19c0-3.300 2.400-5.200 5.500-5.200s5.500 1.900 5.500 5.200z"/><circle cx="4.800" cy="9.500" r="1.900"/><circle cx="19.200" cy="9.500" r="1.900"/><path d="M1.500 17c0-2 1-3.500 2.800-3.900M22.500 17c0-2-1-3.500-2.800-3.900"/>'), coins: sv('<ellipse cx="15" cy="6" rx="6" ry="2.500"/><path d="M9 6v4M21 6v9c0 1.400-2.400 2.500-5.500 2.500M21 10.500c0 1.400-2.400 2.500-5.500 2.500"/><ellipse cx="9" cy="12.500" rx="6" ry="2.500"/><path d="M3 12.500V18c0 1.400 2.700 2.500 6 2.500s6-1.100 6-2.500v-5.500M3 15.300c0 1.400 2.700 2.500 6 2.500s6-1.100 6-2.500"/>'), trainer: sv('<circle cx="12" cy="6.500" r="3.500"/><path d="M5 13.500h14l1.500 7.500h-17zM12 17v.500"/>'), org: sv('<path d="M7 21V4.500L15 3v18M15 9l5 1.500V21M4 21V11l3-1M2 21h20M10 8h2M10 12h2M10 16h2M17.500 14v0M17.500 17.500v0"/>'), learner: sv('<path d="M12 4 1.500 9 12 14l10.500-5z"/><path d="M6 11.500V16c1.600 1.700 3.600 2.500 6 2.500s4.400-.8 6-2.500v-4.500M21 10v6"/>'), mega: sv('<path d="M4 10v4l3 .500L8.500 20H11l-1-5 8 3.500v-13L8 10z"/><path d="M21 10.500v3"/>'), spark: sv('<path d="m10 4 1.800 5.200L17 11l-5.200 1.800L10 18l-1.800-5.200L3 11l5.200-1.800z"/><path d="M18.500 3v4M16.500 5h4M19 16v4M17 18h4"/>'), layers: sv('<path d="m12 3 9 4.500-9 4.500-9-4.500z"/><path d="m3 12 9 4.500 9-4.500M3 16.500 12 21l9-4.500"/>'), aid: sv('<rect x="3" y="7" width="18" height="13" rx="2.500"/><path d="M9 7V4.500h6V7M12 10.500v6M9 13.500h6"/>'), lift: sv('<circle cx="7" cy="6" r="2.200"/><path d="M7 9v5l4-1.500 3 1.500M3 19v-4.500M3 17h18v2M14 15.500h6"/>'), brain: sv('<path d="M11 5a3 3 0 0 0-5.500 1.200A3.200 3.200 0 0 0 4 12a3.300 3.300 0 0 0 2.500 5A3 3 0 0 0 11 18.500zM11 5a3 3 0 0 1 5.500 1.200A3.200 3.200 0 0 1 18.500 10"/><path d="M17 20s-3.500-2-3.500-4.400a1.900 1.900 0 0 1 3.500-.900 1.900 1.900 0 0 1 3.500.900C20.500 18 17 20 17 20z"/>'), chev: sv('<path d="m6 9 6 6 6-6"/>'),
    bell: sv('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2.500H4z"/><path d="M10 21h4"/>'), ribbon: sv('<circle cx="12" cy="9" r="6"/><path d="m8.500 14-1.500 7 5-2.500 5 2.500-1.500-7M12 6.500v5"/>'), board: sv('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v3M8 21l4-2 4 2M7.500 8.500h9M7.500 12h5"/>'), target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'), pound: sv('<path d="M17 7.500A4.500 4.500 0 0 0 8.500 9c0 2.500 1 3.500 1 6 0 2-1 3.500-2.500 4.500h10.500M6.500 13H14"/>'), folder: sv('<path d="M3 19V6a1.500 1.500 0 0 1 1.500-1.500H9l2.500 3h8A1.500 1.500 0 0 1 21 9v10a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 19z"/>'), gift: sv('<rect x="3" y="8" width="18" height="4.500" rx="1"/><path d="M5 12.500V21h14v-8.500M12 8v13M12 8S10.500 3 7.800 3a2.400 2.400 0 0 0-2.400 2.500C5.400 8 9 8 12 8zM12 8s1.500-5 4.200-5a2.400 2.400 0 0 1 2.400 2.500C18.600 8 15 8 12 8z"/>'), scales: sv('<path d="M12 3v18M7 21h10M5 6.500 12 5l7 1.500M5 6.500 2 14h6zM19 6.500 16 14h6zM2 14a3 3 0 0 0 6 0M16 14a3 3 0 0 0 6 0"/>'), chart: sv('<path d="M4 20V11M9.300 20V5M14.700 20v-6M20 20V8"/>'), plug: sv('<path d="M9 3v5M15 3v5M6 8h12v3.500a6 6 0 0 1-12 0zM12 17.500V21"/>'), map: sv('<path d="M9 4 3 6.500v14L9 18l6 2.500 6-2.500V4l-6 2.500zM9 4v14M15 6.500v14"/>'),
    info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>')
  };
  var CREDIT = 20;
  var gbp = function (n) { return '£' + Number(n).toLocaleString('en-GB'); };
  var cr = function (n) { return n + (n === 1 ? ' credit' : ' credits'); };
  var hrsTxt = function (h) { return h + (h === 1 ? ' hour' : ' hours'); };
  var URLP = new URLSearchParams(location.search);

  /* ---------- example sessions (same order and ids as ../../script.js, so the basket works) ---------- */
  var RAW = [
    ['Safeguarding Adults, Level 2', 'Adult care', 'At venue', 'Leeds', 16, 4, 6, 3, '7551617', 'Safeguarding'],
    ['Paediatric First Aid', 'Early years', 'At venue', 'Manchester', 19, 6, 5, 4, '8613088', 'First aid'],
    ['Moving and Handling People', 'Adult care', 'At venue', 'Birmingham', 21, 4, 8, 3, 'carers-assisting', 'Moving and handling'],
    ['Therapeutic Parenting', 'Children’s homes', 'Virtual', 'Online', 22, 2, 12, 2, '3769981', 'Attachment and parenting'],
    ['Emergency First Aid at Work', 'Health & safety', 'At venue', 'Bristol', 23, 6, 7, 4, 'cpr-workshop', 'First aid'],
    ['Autism Awareness', 'Education', 'Virtual', 'Online', 24, 2, 15, 1, '5212345', 'SEND and autism'],
    ['Medication Awareness', 'Adult care', 'Virtual', 'Online', 26, 2, 14, 2, '7551646', 'Medication'],
    ['Designated Safeguarding Lead', 'Education', 'At venue', 'London', 28, 6, 4, 5, '8199166', 'Safeguarding'],
    ['Restorative Practice', 'Children’s homes', 'At venue', 'Sheffield', 29, 4, 9, 3, '7743259', 'Behaviour support'],
    ['Fire Safety Awareness', 'Health & safety', 'Online', 'Online', 30, 1, 20, 1, '8761334', 'Health and safety'],
    ['Dementia Care in Practice', 'Adult care', 'At venue', 'Newcastle', 31, 4, 6, 3, '3768131', 'Dementia'],
    ['Early Speech and Language', 'Early years', 'Virtual', 'Online', 33, 2, 11, 2, '8613100', 'Child development'],
    ['Behaviour Support in Class', 'Education', 'At venue', 'Nottingham', 34, 4, 8, 3, '5212336', 'Behaviour support'],
    ['Child Exploitation Awareness', 'Children’s homes', 'Virtual', 'Online', 35, 2, 16, 2, '4260325', 'Safeguarding'],
    ['Infection Prevention and Control', 'Adult care', 'Virtual', 'Online', 36, 2, 18, 1, '6129507', 'Infection control'],
    ['Basic Life Support', 'Health & safety', 'At venue', 'Liverpool', 37, 2, 10, 2, 'cpr-practice', 'First aid'],
    ['Safer Sleep and Welfare', 'Early years', 'Online', 'Online', 38, 1, 13, 1, '8613320', 'Child development'],
    ['Mental Health First Response', 'Education', 'At venue', 'Cardiff', 40, 6, 5, 4, '8199562', 'Mental health'],
    ['Managing Difficult Conversations', 'Children’s homes', 'At venue', 'Leeds', 41, 4, 7, 3, '7490850', 'Behaviour support'],
    ['Risk Assessment Essentials', 'Health & safety', 'Online', 'Online', 42, 2, 17, 2, '7868982', 'Health and safety'],
    ['End of Life Care', 'Adult care', 'At venue', 'Glasgow', 43, 4, 6, 3, '37894674', 'End of life care'],
    ['Outdoor Learning for Under Fives', 'Early years', 'At venue', 'York', 44, 4, 9, 3, '8613316', 'Child development'],
    ['Supporting Learners with SEND', 'Education', 'Virtual', 'Online', 45, 2, 12, 2, 'trainer-class', 'SEND and autism'],
    ['Manual Handling of Loads', 'Health & safety', 'At venue', 'Derby', 47, 2, 10, 2, '7868971', 'Moving and handling'],
    // finished and cancelled examples (not bookable, so not in the basket list)
    ['Safeguarding Adults, Level 2', 'Adult care', 'At venue', 'Leeds', -12, 4, 0, 3, '7551617', 'Safeguarding', 'done'],
    ['Emergency First Aid at Work', 'Health & safety', 'At venue', 'Bristol', -19, 6, 0, 4, 'cpr-workshop', 'First aid', 'done'],
    ['Autism Awareness', 'Education', 'Virtual', 'Online', -26, 2, 0, 1, '5212345', 'SEND and autism', 'done'],
    ['Dementia Care in Practice', 'Adult care', 'At venue', 'Newcastle', -33, 4, 0, 3, '3768131', 'Dementia', 'done'],
    ['Mental Health First Response', 'Education', 'At venue', 'Cardiff', -40, 6, 0, 4, '8199562', 'Mental health', 'done'],
    ['Medication Awareness', 'Adult care', 'Virtual', 'Online', -6, 2, 0, 2, '7551646', 'Medication', 'off'],
    ['Basic Life Support', 'Health & safety', 'At venue', 'Liverpool', 9, 2, 0, 2, 'cpr-practice', 'First aid', 'off']
  ];
  var TR = [
    { n: 'Maya', vs: ['Adult care', 'Social work'], lang: ['Polish'], img: '31043311', town: 'Leeds', head: 'Nurse and safeguarding trainer', yrs: 14, org: 1, sectors: ['Adult care', 'Health & safety'], subj: ['Safeguarding', 'Medication', 'Dementia', 'Infection control', 'End of life care', 'Moving and handling'], quals: ['Registered Nurse (Adult)', 'Level 4 Certificate in Education and Training', 'Safeguarding Adults Lead, Level 5'], bio: 'A nurse who worked in care homes and hospital wards before moving into training. Now trains care teams for an organisation and runs open sessions in Leeds and Birmingham. The sessions use real situations from care work, so people leave knowing what to do on their next shift.' },
    { n: 'Marcus', vs: ['Adult care', 'Early years', 'Childminders', 'Education'], lang: ['French'], img: '12311567', town: 'Bristol', head: 'First aid and health and safety trainer', yrs: 11, sectors: ['Health & safety', 'Early years'], subj: ['First aid', 'Health and safety', 'Moving and handling'], quals: ['Qualsafe approved first aid trainer', 'NEBOSH National General Certificate', 'Level 3 Award in Education and Training'], bio: 'A former paramedic who runs first aid, life support and health and safety sessions for nurseries, schools and care providers in Bristol and online.' },
    { n: 'Elena', vs: ['Education', 'Early years', 'Children’s services'], lang: ['Spanish', 'Italian'], img: '27086761', town: 'London', head: 'SEND and education trainer', yrs: 9, sectors: ['Education', 'Early years'], subj: ['SEND and autism', 'Safeguarding', 'Mental health', 'Child development', 'Behaviour support'], quals: ['Qualified Teacher Status (QTS)', 'National Award for SEN Coordination', 'Mental Health First Aid instructor'], bio: 'A former primary school SENCO who helps teaching assistants, teachers and nursery staff support children with special educational needs, autism and anxiety, in plain and practical steps. Sessions run in London and online.' },
    { n: 'Daniel', vs: ['Children’s homes', 'Foster care', 'Leaving care'], lang: ['British Sign Language (BSL)'], img: '29995649', town: 'Sheffield', head: 'Children’s homes and behaviour support trainer', yrs: 12, sectors: ['Children’s homes', 'Education'], subj: ['Behaviour support', 'Attachment and parenting', 'Safeguarding'], quals: ['Level 5 Diploma in Leadership for Residential Childcare', 'Accredited restorative practice trainer', 'Level 3 Award in Education and Training'], bio: 'A former children’s home manager who trains residential and fostering teams in restorative practice, attachment and how to keep calm when things get difficult, in Sheffield and online.' },
    { n: 'Gary', vs: ['Adult care', 'Education', 'Children’s homes', 'Childminders'], lang: ['Welsh'], img: '5212361', town: 'Derby', head: 'Health and safety trainer', yrs: 18, sectors: ['Health & safety', 'Adult care'], subj: ['Health and safety', 'Moving and handling', 'First aid'], quals: ['NEBOSH National General Certificate', 'Level 3 Award in Education and Training', 'Fire safety instructor'], bio: 'A former site safety manager who runs fire safety, risk assessment and manual handling sessions in Derby and online, with real workplace examples and no jargon.' },
    { n: 'Carol', vs: ['Early years', 'Childminders', 'Children’s services'], lang: ['German'], img: '13804492', town: 'York', head: 'Early years and child development trainer', yrs: 21, sectors: ['Early years'], subj: ['Child development', 'Safeguarding', 'First aid'], quals: ['Early Years Professional Status', 'Paediatric first aid instructor', 'Level 4 Certificate in Education and Training'], bio: 'A former nursery manager who helps early years teams and childminders with speech and language, safer sleep and learning outdoors, in York and online.' },
    { n: 'Robyn', vs: ['Education', 'Children’s services', 'Leaving care'], lang: ['Welsh', 'British Sign Language (BSL)'], img: '5212317', town: 'Cardiff', head: 'Mental health and behaviour trainer', yrs: 10, sectors: ['Education', 'Children’s homes'], subj: ['Mental health', 'Behaviour support', 'SEND and autism'], quals: ['Mental Health First Aid instructor', 'Qualified Teacher Status (QTS)'], bio: 'A teacher and mental health lead who trains school teams to notice early signs, start a supportive conversation and calm things down, in Cardiff, Nottingham and online.' },
    { n: 'Leo', vs: ['Early years', 'Childminders', 'Education', 'Adult care'], lang: ['Mandarin', 'Cantonese'], img: '6326377', town: 'Manchester', head: 'First aid trainer', yrs: 8, sectors: ['Health & safety', 'Early years'], subj: ['First aid', 'Health and safety', 'Medication'], quals: ['Qualsafe approved first aid trainer', 'Level 3 Award in Education and Training'], bio: 'A first aid instructor who keeps sessions hands-on, with lots of time to practise. Works with nurseries, schools and care teams in Manchester and Liverpool.' },
    { n: 'Howard', vs: ['Children’s services', 'Social work', 'Children’s homes', 'Foster care', 'Leaving care'], lang: ['French'], img: '7092613', town: 'Leeds', head: 'Safeguarding and leadership trainer', yrs: 24, sectors: ['Children’s homes', 'Education'], subj: ['Safeguarding', 'Behaviour support', 'Mental health'], quals: ['Social Work England registration', 'Practice Educator Award', 'Level 4 Certificate in Education and Training'], bio: 'A former children’s services manager who trains leaders and frontline teams on exploitation, difficult conversations and safe decisions, in Leeds and online.' },
    { n: 'Helen', vs: ['Adult care', 'Social work'], lang: ['British Sign Language (BSL)'], img: '8761514', town: 'Newcastle', head: 'Dementia and end of life care trainer', yrs: 16, org: 1, sectors: ['Adult care'], subj: ['Dementia', 'End of life care', 'Medication', 'Safeguarding'], quals: ['Registered Nurse (Adult)', 'Dementia Care Mapping practitioner', 'Level 3 Award in Education and Training'], bio: 'A nurse who specialises in dementia and palliative care. Sessions in Newcastle and Glasgow focus on dignity, comfort and talking with families.' },
    { n: 'Nadia', vs: ['Adult care', 'Children’s homes'], lang: ['Urdu', 'Punjabi'], img: '8463168', town: 'Birmingham', head: 'Medication and infection control trainer', yrs: 9, org: 1, sectors: ['Adult care'], subj: ['Medication', 'Infection control', 'Safeguarding', 'Moving and handling'], quals: ['Registered Pharmacy Technician', 'Infection prevention and control lead', 'Level 3 Award in Education and Training'], bio: 'Works with care homes and home care teams on safe medication, records and infection control, in Birmingham and online.' },
    { n: 'Zara', vs: ['Foster care', 'Children’s homes', 'Leaving care', 'Children’s services'], lang: ['Somali', 'Arabic'], img: '3769021', town: 'Bristol', head: 'Therapeutic parenting and fostering trainer', yrs: 7, sectors: ['Children’s homes'], subj: ['Attachment and parenting', 'Behaviour support', 'Mental health'], quals: ['Level 5 Diploma in Therapeutic Childcare', 'Trauma-informed practice trainer'], bio: 'Trains foster carers, residential teams and personal advisers in attachment, trauma and everyday routines that help children feel safe, online and in Bristol.' }
  ];
  var BIG = ['7551617', '8613088', '8613316', '7490850', 'carers-assisting', 'cpr-workshop', '8199166', 'cpr-practice', '8199562']; // photos that also have a large size
  var ORG = { n: 'Example organisation', town: 'Leeds' };
  var VENUE = { Leeds: 'Park Row Training Rooms, 14 Park Row, Leeds LS1 5HD', Manchester: 'Northern Quarter Learning Hub, 22 Dale Street, Manchester M1 1EZ', Birmingham: 'Digbeth Community Centre, 3 High Street, Birmingham B12 0LD', Bristol: 'Harbourside Training Centre, 8 Canons Road, Bristol BS1 5UH', London: 'Southbank Learning Rooms, 40 Stamford Street, London SE1 9LN', Sheffield: 'Kelham Island Studios, 5 Alma Street, Sheffield S3 8SA', Newcastle: 'Quayside Training Rooms, 18 Broad Chare, Newcastle NE1 3DQ', Nottingham: 'Lace Market Rooms, 9 Stoney Street, Nottingham NG1 1LG', Liverpool: 'Baltic Triangle Hub, 12 Jamaica Street, Liverpool L1 0AF', Cardiff: 'Bay Learning Centre, 6 Bute Place, Cardiff CF10 5AL', Glasgow: 'Merchant City Training Rooms, 30 Albion Street, Glasgow G1 1LH', York: 'Riverside Rooms, 2 Skeldergate, York YO1 6DH', Derby: 'Cathedral Quarter Centre, 11 Sadler Gate, Derby DE1 3NL' };
  var trainerFor = function (sec, subj) { return sec === 'Adult care' ? 0 : sec === 'Health & safety' ? 1 : sec === 'Education' ? 2 : sec === 'Children’s homes' ? 3 : subj === 'First aid' ? 1 : 2; };
  // who runs each upcoming example session (finished ones keep the first four trainers)
  var BY = [0, 7, 0, 11, 1, 2, 10, 2, 3, 4, 9, 5, 6, 8, 10, 7, 5, 6, 8, 4, 9, 5, 2, 4];
  // the nine sectors Vocational Training Hub works in, used by Define sector and the Trainers page
  var VSEC = ['Adult care', 'Early years', 'Childminders', 'Education', 'Foster care', 'Children’s homes', 'Leaving care', 'Children’s services', 'Social work'];
  var VMAP = { 'Adult care': ['Adult care', 'Social work'], 'Early years': ['Early years', 'Childminders'], 'Education': ['Education', 'Children’s services'], 'Children’s homes': ['Children’s homes', 'Foster care', 'Leaving care', 'Children’s services', 'Social work'], 'Health & safety': ['Adult care', 'Early years', 'Childminders', 'Education', 'Children’s homes'] };
  // languages: the first six show straight away, the rest scroll. [name, flag]
  var LANGS = [['English', 'gb'], ['British Sign Language (BSL)', 'gb'], ['Welsh', 'cy'], ['Polish', 'h fff dc143c'], ['French', 'v 0055a4 fff ef4135'], ['Urdu', 'pk'], ['Albanian', 'h e41e20'], ['Amharic', 'h 078930 fcdd09 da121a'], ['Arabic', 'h 006c35'], ['Bengali', 'h 006a4e|o f42a41'], ['Bulgarian', 'h fff 00966e d62612'], ['Cantonese', 'h de2910|o fff'], ['Croatian', 'h f00 fff 171796'], ['Czech', 'h fff d7141a|t 11457e'], ['Danish', 'h c8102e|x fff'], ['Dari', 'v 000 d32011 007a36'], ['Dutch', 'h ae1c28 fff 21468b'], ['Farsi', 'h 239f40 fff da0000'], ['Finnish', 'h fff|x 003580'], ['German', 'h 000 d00 ffce00'], ['Greek', 'h 0d5eaf fff 0d5eaf fff 0d5eaf'], ['Gujarati', 'in'], ['Hebrew', 'h fff 0038b8 fff fff 0038b8 fff'], ['Hindi', 'in'], ['Hungarian', 'h cd2a3e fff 436f4d'], ['Igbo', 'v 008751 fff 008751'], ['Irish', 'v 169b62 fff ff883e'], ['Italian', 'v 009246 fff ce2b37'], ['Japanese', 'h fff|o bc002d'], ['Korean', 'h fff|o cd2e3a'], ['Kurdish', 'h ed2024 fff 278e43|o febd11'], ['Latvian', 'h 9e3039 9e3039 fff 9e3039 9e3039'], ['Lithuanian', 'h fdb913 006a44 c1272d'], ['Malayalam', 'in'], ['Mandarin', 'h de2910|s ffde00'], ['Nepali', 'h dc143c|o fff'], ['Norwegian', 'h ba0c2f|x fff'], ['Pashto', 'v 000 d32011 007a36'], ['Portuguese', 'v 060 f00 f00|o ff0'], ['Punjabi', 'in'], ['Romanian', 'v 002b7f fcd116 ce1126'], ['Russian', 'h fff 0039a6 d52b1e'], ['Slovak', 'h fff 0b4ea2 ee1c25'], ['Somali', 'h 4189dd|s fff'], ['Spanish', 'h aa151b f1bf00 f1bf00 aa151b'], ['Swahili', 'h 000 b00 060'], ['Swedish', 'h 006aa7|x fecc00'], ['Tagalog', 'h 0038a8 ce1126|t fff'], ['Tamil', 'in'], ['Telugu', 'in'], ['Thai', 'h a51931 fff 2d2a4a 2d2a4a fff a51931'], ['Turkish', 'h e30a17|s fff'], ['Twi', 'h ce1126 fcd116 006b3f|s 000'], ['Ukrainian', 'h 0057b7 ffd700'], ['Vietnamese', 'h da251d|s ff0'], ['Yoruba', 'v 008751 fff 008751']];
  function flag(c) {
    var F = { gb: 'h 012169|k', cy: 'h fff 00ab39|d', pk: 'v fff 01411c 01411c 01411c|m', 'in': 'h f93 fff 138808|r 000080' };
    var p = (F[c] || c).split('|'), a = p[0].split(' '), v = a.shift() === 'v', n = 24 / a.length, h = a.map(function (x, i) { return '<path fill="#' + x + '" d="' + (v ? 'M' + i * n + ' 0h' + (n + .1) + 'v24h-' + (n + .1) : 'M0 ' + i * n + 'h24v' + (n + .1) + 'H0') + 'z"/>'; }).join(''), e = (p[1] || '').split(' '), f = ' fill="#' + e[1] + '"';
    h += { o: '<circle cx="12" cy="12" r="5"' + f + '/>', t: '<path d="M0 0l12 12L0 24z"' + f + '/>', x: '<path d="M7 0h4v10h13v4H11v10H7V14H0v-4h7z"' + f + '/>', s: '<path d="m12 5.500 1.700 4.700h5l-4 3 1.500 4.800-4.200-2.900L7.800 18l1.500-4.800-4-3h5z"' + f + '/>', r: '<circle cx="12" cy="12" r="3" fill="none" stroke="#' + e[1] + '"/>', k: '<path d="M0 0l24 24M24 0 0 24" stroke="#fff" stroke-width="5"/><path d="M0 0l24 24M24 0 0 24" stroke="#c8102e" stroke-width="1.800"/><path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="7.500"/><path d="M12 0v24M0 12h24" stroke="#c8102e" stroke-width="4.200"/>', d: '<path d="M4 15.500c1-3 3-4 5-4l-1-3 3 1.500 1-3 2.500 3 4-1.500-1.500 3 3 1-3 1.500 1.500 3-3.500-1-1 3-2-3-3 2.500.5-3z" fill="#c8102e"/>', m: '<circle cx="14" cy="12" r="5" fill="#fff"/><circle cx="15.800" cy="10.800" r="4.300" fill="#01411c"/><circle cx="17" cy="9.500" r="1.200" fill="#fff"/>' }[e[0]] || '';
    return '<svg class="flg" viewBox="0 0 24 24" aria-hidden="true">' + h + '</svg>';
  }
  var S = RAW.map(function (a, i) {
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + a[4]); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + (a[4] < 0 ? -1 : 1));
    var tr = i < BY.length ? BY[i] : trainerFor(a[1], a[9]), h = a[5], st = h >= 6 ? [9, 0] : h === 4 ? [9, 30] : h === 2 ? (i % 2 ? [10, 0] : [13, 30]) : [14, 0];
    return { id: i, t: a[0], sec: a[1], fmt: a[2], town: a[3], d: d, date: d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/London' }), long: d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' }), hrs: h, left: a[6], c: a[7], img: IMG + a[8] + '-m.jpg', big: IMG + a[8] + (BIG.indexOf(a[8]) > -1 ? '-l.jpg' : '-m.jpg'), subj: a[9], status: a[10] || 'up', tr: tr, kind: TR[tr].org ? 'Organisation trainer' : 'Freelance trainer', prov: TR[tr].org ? ORG.n : TR[tr].n, book: i % 4 === 3 ? 'Group booking' : 'Open places', st: st, blend: i % 3 === 1 ? 'Yes' : 'No',
      vs: VMAP[a[1]], acc: (a[2] !== 'At venue' ? ['Captions', 'Screen reader support', 'Reduced motion'] : ['Step-free venue', 'Hearing loop']).concat(i % 2 ? ['Text-to-speech'] : ['Easy Read materials'], i % 3 ? [] : ['Distraction-free mode']), lang: ['English', LANGS[1 + i % 5][0], LANGS[6 + i % 24][0], LANGS[30 + i % 24][0]].concat(a[3] === 'Cardiff' ? ['Welsh'] : []).filter(function (x, n, l) { return l.indexOf(x) === n; }) };
  });
  var UP = S.filter(function (s) { return s.status === 'up'; });
  var SECTORS = ['Adult care', 'Children’s homes', 'Early years', 'Education', 'Health & safety'];
  var t12 = function (h, m) { return (h % 12 || 12) + (m ? ':' + (m < 10 ? '0' : '') + m : '') + (h < 12 ? 'am' : 'pm'); };
  var startTxt = function (s) { return t12(s.st[0], s.st[1]); };
  var endHM = function (s) { var e = s.st[0] * 60 + s.st[1] + s.hrs * 60 + (s.hrs >= 6 ? 30 : 0); return [Math.floor(e / 60), e % 60]; };
  var timeTxt = function (s) { if (s.fmt === 'Online') return 'learn at your own pace'; var e = endHM(s); return startTxt(s) + ' to ' + t12(e[0], e[1]); };
  var place = function (s) { return s.fmt !== 'At venue' ? s.fmt : s.town; };
  // online courses are self-paced: no date, no time
  var ANY = 'Start any time';
  S.forEach(function (s) { if (s.fmt === 'Online') s.date = s.long = ANY; });
  var url = function (s) { return ROOT + 'session/?id=' + s.id; };

  /* ---------- small pop-ups and messages ---------- */
  var tst, ov, last;
  function toast(t) { if (!tst) { tst = document.createElement('div'); tst.className = 'b-toast'; tst.setAttribute('role', 'status'); document.body.appendChild(tst); } tst.textContent = t; tst.classList.add('on'); clearTimeout(tst.t); tst.t = setTimeout(function () { tst.classList.remove('on'); }, 2600); }
  function pop(title, body) {
    close(); last = document.activeElement;
    ov = document.createElement('div'); ov.className = 'b-ov pg-ov';
    ov.innerHTML = '<div class="b-modal" role="dialog" aria-modal="true" aria-labelledby="pg-mt"><div class="b-mh"><h3 id="pg-mt">' + title + '</h3><button type="button" class="b-x" data-pgclose aria-label="Close">' + IC.x + '</button></div><div class="b-mb">' + body + '</div></div>';
    document.body.appendChild(ov); document.documentElement.classList.add('b-lock');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) close(); });
    setTimeout(function () { var x = $('.b-x', ov); if (x) x.focus({ preventScroll: true }); }, 30);
    return ov;
  }
  function close() { if (!ov) return; ov.remove(); ov = null; if (!$('.b-ov:not(.pg-ov)') && ($('.b-bk') || {}).hidden !== false) document.documentElement.classList.remove('b-lock'); if (last && last.focus) last.focus({ preventScroll: true }); }
  document.addEventListener('keydown', function (e) {
    if (!ov) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); }
    if (e.key === 'Tab') { var f = $$('button,a[href],input,select,textarea', ov).filter(function (x) { return x.offsetParent; }); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
  }, true);
  // Booking, checkout and disputes need an account, so they open the account pages.
  function next(what) {
    pop('Log in to carry on', '<p class="nx-i">' + IC.info + '<span><b>' + esc(what) + ' needs an account.</b> It is free to create one.</span></p><div class="b-row"><button type="button" class="b-btn" data-acc="#/welcome">Create an account</button><button type="button" class="b-btn ghost" data-acc="#/welcome/in">Log in</button><button type="button" class="b-btn ghost" data-pgclose>Back to the page</button></div>');
  }
  function share(title, link) {
    link = link || location.href;
    if (navigator.share) { navigator.share({ title: title, url: link }).catch(function () {}); return; }
    var done = function () { toast('Link copied'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, function () { pop('Share this page', '<label class="b-form"><span>Copy this link</span><input value="' + esc(link) + '" readonly onfocus="this.select()"></label>'); });
    else pop('Share this page', '<label class="b-form"><span>Copy this link</span><input value="' + esc(link) + '" readonly onfocus="this.select()"></label>');
  }
  function save(name, text, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); toast('Downloaded ' + name);
  }

  /* ---------- calendar files and links ---------- */
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var stamp = function (d, hm) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(hm[0]) + pad(hm[1]) + '00'; };
  var iso = function (d, hm) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(hm[0]) + ':' + pad(hm[1]) + ':00'; };
  var where = function (s) { return s.fmt === 'Online' ? 'Online course (access link sent after booking)' : s.fmt !== 'At venue' ? 'Online (joining link sent after booking)' : VENUE[s.town]; };
  var abs = function (s) { return new URL(url(s), location.href).href; };
  function vevent(s) { return ['BEGIN:VEVENT', 'UID:bat-example-' + s.id + '@bookatrainer.example', 'DTSTAMP:' + stamp(new Date(), [9, 0]), 'DTSTART;TZID=Europe/London:' + stamp(s.d, s.st), 'DTEND;TZID=Europe/London:' + stamp(s.d, endHM(s)), 'SUMMARY:' + s.t + ' (example)', 'LOCATION:' + where(s).replace(/,/g, '\\,'), 'DESCRIPTION:Example Book A Trainer session. ' + abs(s), 'END:VEVENT'].join('\r\n'); }
  function ics(list) { return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Book A Trainer//Prototype//EN', 'CALSCALE:GREGORIAN'].concat(list.map(vevent)).concat(['END:VCALENDAR']).join('\r\n'); }
  function gcal(s) { return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(s.t + ' (example)') + '&dates=' + stamp(s.d, s.st) + '/' + stamp(s.d, endHM(s)) + '&ctz=Europe/London&location=' + encodeURIComponent(where(s)) + '&details=' + encodeURIComponent('Example Book A Trainer session. ' + abs(s)); }
  function ocal(s, host) { return 'https://' + host + '/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=' + encodeURIComponent(s.t + ' (example)') + '&startdt=' + encodeURIComponent(iso(s.d, s.st)) + '&enddt=' + encodeURIComponent(iso(s.d, endHM(s))) + '&location=' + encodeURIComponent(where(s)) + '&body=' + encodeURIComponent('Example Book A Trainer session. ' + abs(s)); }
  function calPop(s) {
    var f = 'book-a-trainer-' + s.t.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.ics';
    var b = pop('Add to your calendar', '<p class="b-sub">' + esc(s.t) + ' · ' + esc(s.long) + ', ' + timeTxt(s) + '</p><div class="cal-o"><a class="b-btn ghost" href="' + esc(gcal(s)) + '" target="_blank" rel="noopener">Google Calendar</a><a class="b-btn ghost" href="' + esc(ocal(s, 'outlook.office.com')) + '" target="_blank" rel="noopener">Outlook and Microsoft 365</a><a class="b-btn ghost" href="' + esc(ocal(s, 'outlook.live.com')) + '" target="_blank" rel="noopener">Outlook.com</a><button type="button" class="b-btn ghost" data-ics>Apple Calendar</button><button type="button" class="b-btn ghost" data-ics>Samsung Calendar</button><button type="button" class="b-btn ghost" data-ics>Download .ics file</button></div><p class="b-sm">Apple and Samsung calendars open the .ics file. Once you’ve booked, your dashboard calendar keeps every session in sync.</p>');
    $$('[data-ics]', b).forEach(function (x) { x.addEventListener('click', function () { save(f, ics([s]), 'text/calendar;charset=utf-8'); }); });
  }

  /* ---------- what each session covers, and saved sessions ---------- */
  var COVERS = {
    'Safeguarding': ['Recognise abuse & neglect', 'Respond and report concerns', 'Roles & responsibilities', 'UK legislation & guidance'], 'First aid': ['Check the scene & call for help', 'CPR and using a defibrillator', 'Bleeding, burns & injuries', 'Incident response & recording'],
    'Moving and handling': ['Safe moving & handling techniques', 'Risk assessment & care planning', 'Equipment and safe use', 'Legal, health & safety responsibilities'], 'Attachment and parenting': ['Building positive relationships', 'Trauma-informed approaches', 'Behaviour and emotional regulation', 'Practical strategies & real scenarios'],
    'SEND and autism': ['Understand different needs', 'Communication & sensory support', 'Adapting everyday routines', 'Working with families'], 'Medication': ['Safe storage & administration', 'Recording and MAR charts', 'Errors and near misses', 'Your role and its limits'],
    'Behaviour support': ['Understand what drives behaviour', 'Calm and restorative conversations', 'De-escalation in practice', 'Reflect, record and repair'], 'Health and safety': ['Spot hazards at work', 'Assess and reduce the risk', 'What to do in an emergency', 'Legal duties made simple'],
    'Dementia': ['How dementia affects people', 'Communicating with confidence', 'Person-centred daily care', 'Supporting families'], 'Child development': ['Key stages from birth to five', 'Play, language & learning', 'Safe and caring routines', 'When to ask for extra help'],
    'Infection control': ['How infection spreads', 'Hand hygiene and PPE', 'Cleaning and waste', 'Managing an outbreak'], 'Mental health': ['Notice the early signs', 'Start a supportive conversation', 'Respond to someone in crisis', 'Where to find further help'],
    'End of life care': ['Planning ahead with the person', 'Comfort, dignity & choice', 'Talking with families', 'Looking after yourself'], '': ['Key ideas in plain words', 'Practice with real examples', 'Roles & responsibilities', 'A simple plan to use at work']
  };
  var CICON = { 'Safeguarding': 'shield', 'First aid': 'aid', 'Moving and handling': 'lift', 'Attachment and parenting': 'brain', 'Mental health': 'brain', 'Behaviour support': 'brain', 'Dementia': 'brain', 'Medication': 'aid', 'Infection control': 'shield', 'Health and safety': 'shield', 'SEND and autism': 'trio', 'Child development': 'trio', 'End of life care': 'heart' };
  function covers(s) { return s.t === 'Paediatric First Aid' ? ['CPR (infant & child)', 'Choking, bleeding & injuries', 'Common childhood emergencies', 'Incident response & recording'] : COVERS[s.subj] || COVERS['']; }
  var BOOKL = { 'Open places': 'Open session', 'Group booking': 'Group session' };
  var saved = function () { var v = window.BAT.store.prefs().saved; return Array.isArray(v) ? v : []; };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-save]'); if (!b) return; var id = +b.dataset.save, l = saved(), on = l.indexOf(id) < 0;
    window.BAT.store.prefs({ saved: on ? l.concat(id) : l.filter(function (x) { return x !== id; }) });
    $$('[data-save="' + id + '"]').forEach(function (x) { x.setAttribute('aria-pressed', on); }); toast(on ? 'Saved. Find it under Advanced search' : 'Removed from your saved sessions'); document.dispatchEvent(new Event('bat:saved'));
  });

  // favourite trainers (Trainers page and profiles)
  var savedT = function () { var v = window.BAT.store.prefs().savedT; return Array.isArray(v) ? v : []; };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-savet]'); if (!b) return; var id = +b.dataset.savet, l = savedT(), on = l.indexOf(id) < 0;
    window.BAT.store.prefs({ savedT: on ? l.concat(id) : l.filter(function (x) { return x !== id; }) });
    $$('[data-savet="' + id + '"]').forEach(function (x) { x.setAttribute('aria-pressed', on); }); toast(TR[id].n + (on ? ' is in your favourites' : ' is no longer in your favourites')); document.dispatchEvent(new Event('bat:savedt'));
  });

  /* ---------- cards and paged lists ---------- */
  function meta(s) { return '<ul><li>' + IC.cal + esc(s.date) + '</li><li>' + (s.fmt !== 'At venue' ? IC.screen : IC.pin) + esc(place(s)) + '</li><li>' + IC.clock + hrsTxt(s.hrs) + '</li></ul>'; }
  function card(s) {
    var foot = s.status === 'up' ? '<p><b>' + cr(s.c) + '</b><small>' + gbp(s.c * CREDIT) + ' a place · ' + (s.fmt === 'Online' ? 'self-paced' : s.left + ' left') + '</small></p><span class="ses-a"><button type="button" class="b-btn sm ghost" data-request="' + esc(s.t) + '" aria-label="Request a trainer for ' + esc(s.t) + '">' + IC.trio + '<span>Request trainer</span></button><button type="button" class="b-btn sm" data-add="' + s.id + '" aria-label="Book a place on ' + esc(s.t) + '">Book</button></span>'
      : '<p><b>' + (s.status === 'done' ? 'Finished' : 'Cancelled') + '</b><small>' + (s.status === 'done' ? 'Certificates issued' : 'Places refunded in credits') + '</small></p><a class="b-btn sm ghost" href="' + url(s) + '">View</a>';
    return '<article data-href="' + url(s) + '" class="ses' + (s.status === 'up' ? '' : ' past') + '"><a class="ses-p" href="' + url(s) + '" tabindex="-1" aria-hidden="true"><img src="' + s.img + '" alt="" loading="lazy" width="640" height="427"><span class="fm">' + (s.status === 'off' ? 'Cancelled' : s.status === 'done' ? 'Finished' : (s.fmt !== 'At venue' ? IC.screen : IC.pin) + esc(s.fmt)) + '</span></a><div class="ses-b"><div class="sc-r"><small class="sc">' + esc(s.sec) + '</small>' + (s.status === 'up' ? '<button type="button" class="sv" data-save="' + s.id + '" aria-pressed="' + (saved().indexOf(s.id) > -1) + '" aria-label="Save ' + esc(s.t) + '">' + IC.heart + '</button>' : '') + '</div><h3><a href="' + url(s) + '" data-go="' + url(s) + '">' + esc(s.t) + '</a></h3>' + meta(s) + '<div class="cov"><b>Covers</b><ul>' + covers(s).map(function (x) { return '<li>' + IC.check + esc(x) + '</li>'; }).join('') + '</ul><i>' + IC[CICON[s.subj] || 'shield'] + '</i><button type="button" class="cov-b" data-outc="' + s.id + '" aria-label="View Outcomes for ' + esc(s.t) + '">View Outcomes ' + IC.right + '</button></div><div class="ses-f">' + foot + '</div></div></article>';
  }
  // Virtual and Online have no place, so Location greys out
  function noTown(f) { var e = f.elements.town, v = f.elements.fmt.value, o = v === 'Virtual' || v === 'Online'; e.disabled = o; if (o) e.value = ''; e.options[0].textContent = o ? 'Not needed' : 'Any UK city'; e.parentNode.classList.toggle('off', o); }
  function pager(host, label, per, render, after) {
    var P = { page: 0, items: [] }, box = $('.sl', host) || $('[data-items]', host), pg = $('.b-pg', host);
    P.draw = function (keep) {
      var n = typeof per === 'function' ? per() : per, all = P.items, pages = Math.max(1, Math.ceil(all.length / n)); if (!keep) P.page = 0; P.page = Math.min(P.page, pages - 1);
      var part = all.slice(P.page * n, P.page * n + n); box.innerHTML = render(part, all);
      $('p', pg).textContent = all.length ? 'Showing ' + (part.length === 1 ? (P.page * n + 1) : (P.page * n + 1) + '–' + (P.page * n + part.length)) + ' of ' + all.length + ' ' + (all.length === 1 ? label.replace(/s$/, '') : label) : '';
      var h = ''; if (all.length > n) { h = '<button type="button" data-p="' + (P.page - 1) + '"' + (P.page ? '' : ' disabled') + '>Prev</button>'; for (var i = 0; i < pages; i++) h += '<button type="button" data-p="' + i + '" class="n' + (i === P.page ? ' on' : '') + '" aria-label="Page ' + (i + 1) + '"' + (i === P.page ? ' aria-current="page"' : '') + '>' + (i + 1) + '</button>'; h += '<span class="pof" aria-hidden="true">Page ' + (P.page + 1) + ' of ' + pages + '</span>'; h += '<button type="button" data-p="' + (P.page + 1) + '"' + (P.page < pages - 1 ? '' : ' disabled') + '>Next</button>'; }
      $('nav', pg).innerHTML = h; pg.hidden = !all.length; if (after) after(part);
    };
    pg.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b || b.disabled) return; P.page = +b.dataset.p; P.draw(true); var r = host.getBoundingClientRect(); if (r.top < 80) window.scrollTo({ top: r.top + scrollY - 100, behavior: 'smooth' }); });
    return P;
  }
  // [data-cards="up|trainer:0|org|sector:Adult care|ids:1,2"] small session lists with pagination
  function cardList(h) {
    var k = h.dataset.cards, id = +URLP.get('id') || 0, items;
    if (k === 'up') items = UP;
    else if (k === 'trainer') items = UP.filter(function (s) { return s.tr === (TR[id] ? id : 0); });
    else if (k === 'org') items = UP.filter(function (s) { return s.prov === ORG.n; });
    else if (k.indexOf('ids:') === 0) items = k.slice(4).split(',').map(function (i) { return S[+i]; });
    else items = UP.filter(function (s) { return s.sec === k; });
    if (h.dataset.not) items = items.filter(function (s) { return s.id !== +h.dataset.not; });
    var P = pager(h, h.dataset.label || 'example sessions', +h.dataset.per || 3, function (part) { return part.map(card).join(''); });
    P.items = items; P.draw();
  }

  /* ---------- Find training (the same filters and cards are used on Home) ---------- */
  var SECG = { edu: ['Education', 'Early years'], care: ['Adult care', 'Health & safety'], cla: ['Children’s homes'] };
  function finder(h) {
    var f = $('form', h), box = $('.sl', h), cal = $('.cal', h), sortS = $('[name=sort]', h), st = 'up', view = 'list', ids = null, month = null;
    var per = 'home' in h.dataset && matchMedia('(max-width:640px)').matches ? 3 : 9, chipB = $('[data-chips]', h);
    var P = pager(h, 'example sessions', per, function (part) { return part.length ? part.map(card).join('') : ''; }, function () {});
    $$('[data-langs]', h).forEach(function (p) { p.innerHTML = LANGS.map(function (l) { return '<label class="cb"><input type="checkbox" name="lang" value="' + l[0] + '">' + flag(l[1]) + '<span>' + l[0] + '</span></label>'; }).join(''); });
    $$('[data-vs]', h).forEach(function (p) { p.innerHTML = VSEC.map(function (l) { return '<label><input type="checkbox" class="vh" name="vs" value="' + l + '"><span>' + IC.check + l + '</span></label>'; }).join(''); });
    $$('[data-trs]', h).forEach(function (p) { p.innerHTML += TR.map(function (t, i) { return '<option value="' + i + '">' + t.n + '</option>'; }).join(''); });
    function val(n) { return f.elements[n] ? f.elements[n].value : ''; }
    function checked(n) { return $$('[name="' + n + '"]:checked', f).map(function (x) { return x.value; }); }
    function match(s, skipStatus) {
      var q = val('q').trim().toLowerCase(), when = val('when'), from = val('from'), to = val('to'), now = new Date(); now.setHours(0, 0, 0, 0); if (s.fmt === 'Online' && when !== 'past') when = '';
      if (!skipStatus && s.status !== st) return false;
      if (ids && ids.indexOf(s.id) < 0) return false;
      if (q && (s.t + ' ' + s.sec + ' ' + s.subj + ' ' + s.town + ' ' + s.fmt + ' ' + TR[s.tr].n + ' ' + s.prov).toLowerCase().indexOf(q) < 0) return false;
      var sc = val('sec'); if (sc && (VSEC.indexOf(sc) > -1 ? s.vs.indexOf(sc) : (SECG[sc] || [sc]).indexOf(s.sec)) < 0) return false;
      if (val('fmt') && s.fmt !== val('fmt')) return false; if (val('book') && s.book !== val('book')) return false; if (val('blend') && s.blend !== val('blend')) return false;
      if (checked('acc').some(function (x) { return s.acc.indexOf(x) < 0; })) return false; var lg = checked('lang'); if (lg.length && !lg.some(function (x) { return s.lang.indexOf(x) > -1; })) return false;
      var vs = checked('vs'); if (vs.length && !vs.some(function (x) { return s.vs.indexOf(x) > -1; })) return false;
      if (checked('saved').length && saved().indexOf(s.id) < 0) return false;
      if (val('subj') && s.subj !== val('subj')) return false;
      if (val('town') && s.town !== val('town')) return false;
      if (val('tr') && s.tr !== +val('tr')) return false;
      var kd = checked('kind');
      if (kd.length && kd.indexOf(s.kind) < 0) return false;
      var day = new Date(s.d); day.setHours(0, 0, 0, 0);
      if (/^\d+$/.test(when)) { var lim = new Date(now); lim.setDate(lim.getDate() + +when); if (day < now || day > lim) return false; }
      if (when === 'past' && (day >= now || s.fmt === 'Online')) return false;
      if (when === 'day' && from && iso(day, [0, 0]).slice(0, 10) !== from) return false;
      if (when === 'range') { var k = iso(day, [0, 0]).slice(0, 10); if (from && k < from) return false; if (to && k > to) return false; }
      return true;
    }
    function list() {
      var l = S.filter(function (s) { return match(s); }), o = sortS.value;
      l.sort(function (a, b) { return o === 'late' ? b.d - a.d : o === 'az' ? a.t.localeCompare(b.t) || a.d - b.d : a.d - b.d; });
      return l;
    }
    // every filter in use shows as a small tag that can be removed on its own
    function count() {
      var t = []; ['sec', 'town', 'fmt', 'book', 'blend', 'q', 'subj', 'when', 'tr'].forEach(function (k) { if (!val(k)) return; var el = f.elements[k]; t.push([k, '', k === 'blend' ? 'Blended learning: ' + val(k) : el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : '“' + val(k) + '”']); });
      ['vs', 'acc', 'lang', 'kind', 'saved'].forEach(function (k) { checked(k).forEach(function (v) { t.push([k, v, v === '1' ? 'Saved' : v]); }); });
      chipB.innerHTML = t.map(function (x) { return '<button type="button" data-chip="' + x[0] + '" data-v="' + esc(x[1]) + '" aria-label="Remove ' + esc(x[2]) + '">' + IC.x + esc(x[2]) + '</button>'; }).join('');
      $$('.fclr', h).forEach(function (b) { b.hidden = !t.length && !ids; });
      $$('[data-dd]', h).forEach(function (d) { var n = $$('input:checked', d).length, m = $('[data-ddn]', d); m.textContent = n ? n + ' chosen' : m.dataset.dft; });
      $('[data-only-note]', h).hidden = !ids;
    }
    function draw(keep) {
      noTown(f); var l = list(); P.items = l; count();
      $$('[data-st]', h).forEach(function (b) { var k = b.dataset.st, c = S.filter(function (s) { return s.status === k && match(s, true); }).length; $('em', b).textContent = c; b.classList.toggle('on', k === st); b.setAttribute('aria-pressed', k === st); });
      var none = $('.sl-none', h); none.hidden = !!l.length;
      if (view === 'cal') { box.hidden = true; $('.b-pg', h).hidden = true; cal.hidden = false; drawCal(l); $('[data-rcount]', h).textContent = l.length ? l.length + (l.length === 1 ? ' example session' : ' example sessions') + ' match' : ''; }
      else { cal.hidden = true; box.hidden = !l.length; P.draw(keep); $('[data-rcount]', h).textContent = ''; }
      $('[data-icsall]', h).disabled = !l.length; $('.fr-e', h).hidden = !l.length || 'off' in $('.fr-e', h).dataset;
      // say why nothing matches when it's the dates
      var w = val('when'), hint = '', fr = val('from'), to = val('to'), today = iso(new Date(), [0, 0]).slice(0, 10);
      if (w === 'range' && fr && to && to < fr) hint = 'The end date is before the start date. Change one of them.';
      else if (w === 'past' && st === 'up') hint = 'Upcoming sessions can’t be in the past. Look at Completed or Cancelled.';
      else if (st === 'up' && (w === 'day' || w === 'range') && (to || fr) && (to || fr) < today) hint = 'That date has passed. Look at Completed or Cancelled.';
      var hp = $('[data-hint]', h); hp.textContent = hint; hp.hidden = !hint;
      syncURL();
    }
    // keep every filter in the address, so Back, reload and shared links show the same list
    function syncURL() {
      var q = new URLSearchParams();
      ['q', 'sec', 'subj', 'town', 'tr', 'when', 'fmt', 'book', 'blend'].forEach(function (k) { if (val(k)) q.set(k, val(k)); });
      if (val('when') === 'day' || val('when') === 'range') { if (val('from')) q.set('from', val('from')); if (val('when') === 'range' && val('to')) q.set('to', val('to')); }
      ['kind', 'vs', 'acc', 'lang', 'saved'].forEach(function (k) { var c = checked(k); if (c.length) q.set(k, c.join('|')); });
      if (st !== 'up') q.set('st', st); if (sortS.value !== 'soon') q.set('sort', sortS.value); if (view !== 'list') q.set('view', view); if (ids) q.set('ids', ids.join(','));
      var nu = location.pathname + (q.toString() ? '?' + q.toString() : '') + location.hash;
      if (nu !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', nu);
    }
    function drawCal(l) {
      if (!month) { var first = l[0] ? l[0].d : new Date(); month = new Date(first.getFullYear(), first.getMonth(), 1); }
      var y = month.getFullYear(), m = month.getMonth(), start = new Date(y, m, 1), off = (start.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), today = new Date();
      var byDay = {}; l.forEach(function (s) { if (s.fmt !== 'Online' && s.d.getFullYear() === y && s.d.getMonth() === m) (byDay[s.d.getDate()] = byDay[s.d.getDate()] || []).push(s); });
      var inMonth = Object.keys(byDay).length;
      var g = '<div class="cal-h"><button type="button" data-mon="-1" aria-label="Previous month">' + IC.left + '</button><h3 aria-live="polite">' + start.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) + '</h3><button type="button" data-mon="1" aria-label="Next month">' + IC.right + '</button></div>';
      g += '<div class="cal-g" role="grid"><div class="cal-w" role="row">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(function (d) { return '<span role="columnheader">' + d + '</span>'; }).join('') + '</div><div class="cal-d">';
      for (var i = 0; i < off; i++) g += '<div class="cal-c x" aria-hidden="true"></div>';
      for (var d = 1; d <= days; d++) { var ss = byDay[d] || [], isT = today.getFullYear() === y && today.getMonth() === m && today.getDate() === d; g += '<div class="cal-c' + (ss.length ? ' has' : ' none') + (isT ? ' today' : '') + '"><b>' + d + '<i> ' + new Date(y, m, d).toLocaleDateString('en-GB', { weekday: 'long' }) + '</i></b>' + ss.map(function (s) { return '<a href="' + url(s) + '"><small>' + startTxt(s) + '</small>' + esc(s.t) + '</a>'; }).join('') + '</div>'; }
      g += '</div></div>' + (inMonth ? '' : '<p class="cal-e">No matching example sessions this month. Use the arrows to look at other months.</p>');
      cal.innerHTML = g;
    }
    // read the address: every filter, the status tab, sort and view (see syncURL)
    function fromURL() {
      var U = new URLSearchParams(location.search); f.reset();
      ['q', 'sec', 'subj', 'town', 'tr', 'when', 'from', 'to', 'fmt', 'book', 'blend'].forEach(function (k) { var v = U.get(k), el = f.elements[k]; if (v == null || !el) return; if (k === 'sec' && v === 'Health & safety') el.add(new Option(v, v)); /* linked from other pages, not one of the nine */ el.value = v; if (el.tagName === 'SELECT' && el.value !== v) el.value = ''; });
      ['kind', 'vs', 'acc', 'lang', 'saved'].forEach(function (k) { var v = U.get(k); if (v) { var on = v.split('|'); $$('[name="' + k + '"]', f).forEach(function (x) { x.checked = on.indexOf(x.value) > -1; }); } });
      st = ['up', 'done', 'off'].indexOf(U.get('st')) > -1 ? U.get('st') : 'up';
      sortS.value = ['soon', 'late', 'az'].indexOf(U.get('sort')) > -1 ? U.get('sort') : 'soon';
      view = U.get('view') === 'cal' ? 'cal' : 'list'; $$('[data-view]', h).forEach(function (x) { x.classList.toggle('on', x.dataset.view === view); x.setAttribute('aria-pressed', x.dataset.view === view); });
      ids = U.get('ids') ? U.get('ids').split(',').map(Number).filter(function (n) { return n >= 0 && n < UP.length; }) : null; if (ids && !ids.length) ids = null;
    }
    fromURL();
    window.addEventListener('pageshow', function (e) { if (e.persisted) { fromURL(); rng(); month = null; draw(true); } });
    function rng() { var w = val('when'); $('[data-range]', h).hidden = !(w === 'day' || w === 'range'); $('[data-to]', h).hidden = w !== 'range'; $('[data-from-l]', h).textContent = w === 'day' ? 'Date' : 'From'; }
    f.addEventListener('input', function (e) { if (e.target.name === 'when') rng(); month = null; draw(); });
    f.addEventListener('change', function (e) { if (e.target.name === 'when') { rng(); if (e.target.value === 'past' && st === 'up') { st = 'done'; toast('Showing completed sessions'); } else if (e.target.value !== 'past' && e.target.value && st !== 'up') st = 'up'; } month = null; draw(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); dds(); var n = list().length; toast(n ? n + (n === 1 ? ' session found' : ' sessions found') : 'No sessions match that'); var r = ($('.sl', h).hidden ? $('.sl-none', h) : $('.sl', h)).getBoundingClientRect(); if (r.top > innerHeight * .5 || r.top < 0) window.scrollTo({ top: r.top + scrollY - 110, behavior: 'smooth' }); });
    function dds(keep) { $$('[data-dd]', h).forEach(function (d) { if (d === keep) return; $('.fdd-p', d).hidden = true; $('[data-ddb]', d).setAttribute('aria-expanded', 'false'); }); }
    function adv(on) { $('.fadv', h).hidden = !on; $('[data-adv]', h).setAttribute('aria-expanded', on); }
    document.addEventListener('click', function (e) { dds(e.target.closest('[data-dd]')); });
    h.addEventListener('keydown', function (e) { var d = e.key === 'Escape' && e.target.closest('[data-dd]'); if (d) { dds(); $('[data-ddb]', d).focus(); } });
    document.addEventListener('bat:saved', function () { if (checked('saved').length) draw(true); });
    // the sector cards on Home
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-secg]'); if (!b) return; f.reset(); ids = null; rng(); f.elements.sec.value = b.dataset.secg; draw(); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    if (['q', 'subj', 'when', 'tr'].some(val) || checked('kind').length || checked('vs').length || checked('saved').length) adv(true);
    sortS.addEventListener('change', function () { draw(); });
    h.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.st) { st = b.dataset.st; month = null; draw(); }
      if (b.dataset.view) { view = b.dataset.view; $$('[data-view]', h).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); draw(); }
      if (b.dataset.mon) { month = new Date(month.getFullYear(), month.getMonth() + +b.dataset.mon, 1); drawCal(list()); $('[data-mon="' + b.dataset.mon + '"]', h).focus(); }
      if ('clearall' in b.dataset) { f.reset(); ids = null; st = 'up'; rng(); month = null; draw(); toast('Filters cleared'); }
      if ('allids' in b.dataset) { ids = null; draw(); }
      if ('adv' in b.dataset) adv($('.fadv', h).hidden);
      if ('ddb' in b.dataset) { var dp = $('.fdd-p', b.parentNode); dp.hidden = !dp.hidden; b.setAttribute('aria-expanded', !dp.hidden); }
      if (b.dataset.chip) { var ck = b.dataset.chip; if (b.dataset.v) $$('[name="' + ck + '"]', f).forEach(function (x) { if (x.value === b.dataset.v) x.checked = false; }); else f.elements[ck].value = ''; rng(); month = null; draw(); var nx = $('[data-chip]', h) || $('[data-adv]', h); nx.focus(); }
      if ('icsall' in b.dataset) save('book-a-trainer-sessions.ics', ics(list()), 'text/calendar;charset=utf-8');
    });
    // the AI finder's "See in the full list" button filters this list
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-only]'); if (!b) return; e.stopPropagation(); e.preventDefault(); f.reset(); rng(); st = 'up'; ids = b.dataset.only.split(',').map(Number); view = 'list'; $$('[data-view]', h).forEach(function (x) { x.classList.toggle('on', x.dataset.view === 'list'); }); draw(); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, true);
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { if (view === 'list') P.draw(true); }, 200); });
    rng(); draw();
  }

  /* ---------- FAQs (the same answers the AI Training Assistant uses) ---------- */
  var TIC = { start: 'info', credits: 'coins', orgs: 'trio', trainers: 'trainer', learners: 'learner', safety: 'shield' };
  var chev = sv('<path d="m6 9 6 6 6-6"/>');
  function faqItem(x, open) { return '<details' + (open ? ' open' : '') + '><summary>' + esc(x[1]) + '<i>' + chev + '</i></summary><div class="fq-a"><span class="it">' + IC[TIC[x[4]]] + '</span><p>' + esc(x[2]) + '</p></div></details>'; }

  /* ---------- session page ---------- */
  var OUTC = {
    'Safeguarding': ['Recognise the signs that someone may be at risk of harm or abuse', 'Know who to tell, how quickly, and what to write down', 'Understand the law and your local procedures in plain words', 'Practise what to say when someone tells you something worrying', 'Know how to look after yourself after a difficult disclosure'],
    'First aid': ['Check the scene is safe and call for help the right way', 'Give CPR and use a defibrillator with confidence', 'Help someone who is choking, bleeding or in shock', 'Treat burns, sprains and common injuries', 'Record what happened and what you did'],
    'Moving and handling': ['Plan a move with a quick risk check', 'Use slide sheets, hoists and frames safely', 'Protect your back with good posture and teamwork', 'Keep the person you support involved and comfortable', 'Know when to stop and ask for help'],
    'default': ['Explain the key ideas in plain words', 'Spot common situations in your own setting', 'Practise with real examples and short role plays', 'Know what to record and who to tell', 'Leave with a simple plan to use at work']
  };
  var outc = function (s) { return OUTC[s.subj] || OUTC['default']; };
  function breakdown(s) {
    var rows = [['Welcome and what we’ll cover', 15], ['Key ideas and the law, in plain words', 35], ['Real examples from your sector', 40], [s.fmt === 'Online' ? 'Practice activities' : 'Practice in small groups', 45], ['Questions, short check and next steps', 25]];
    if (s.hrs >= 4) rows.splice(3, 0, ['Break', 15]); if (s.hrs >= 6) rows.splice(5, 0, ['Lunch', 30], ['Case studies and practice', 90]);
    var tot = rows.reduce(function (n, r) { return n + r[1]; }, 0), k = s.hrs * 60 / tot, t = s.st[0] * 60 + s.st[1];
    return rows.map(function (r) { var a = t; t += Math.round(r[1] * k / 5) * 5; return '<li><b>' + (s.fmt === 'Online' ? Math.round(r[1] * k / 5) * 5 + ' mins' : t12(Math.floor(a / 60), a % 60)) + '</b><span>' + r[0] + '</span></li>'; }).join('');
  }
  function notFound(h, what, back, backTxt) {
    document.title = what + ' not found | Book A Trainer';
    var c = $('[data-crumb] [aria-current]'); if (c) c.textContent = what + ' not found';
    h.innerHTML = '<section class="phd np nf"><div class="wrap"><p class="nf-c" aria-hidden="true">404</p><h1>We can’t find that ' + what.toLowerCase() + '</h1><p class="ld">The link may be wrong, or the ' + what.toLowerCase() + ' may have been removed.</p><div class="b-row"><a class="b-btn" href="' + back + '">' + backTxt + ' ' + IC.arrow + '</a><a class="b-btn ghost" href="../">Go to the home page</a><button type="button" class="b-btn ghost" data-chat>Ask in the chat</button></div></div></section>';
  }
  function validId(list) { var v = URLP.get('id'); return v !== null && /^\d+$/.test(v) && list[+v] ? +v : -1; }
  function sessionPage(h) {
    if (validId(S) < 0) return notFound(h, 'Session', ROOT + 'find-training/', 'Find training');
    var s = S[+URLP.get('id')], T = TR[s.tr], up = s.status === 'up', ago = function (n) { var d = new Date(); d.setDate(d.getDate() - n); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
    document.title = s.t + ' | Book A Trainer';
    var crumb = $('[data-crumb]'); if (crumb) crumb.innerHTML = '<a href="../">Home</a><span aria-hidden="true">/</span><a href="../find-training/">Find training</a><span aria-hidden="true">/</span><a href="../find-training/?sec=' + encodeURIComponent(s.sec) + '">' + esc(s.sec) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(s.t) + '</span>';
    var status = up ? '' : '<p class="st-b">' + IC.info + (s.status === 'done' ? 'This example session has finished. Certificates have been issued to everyone who attended.' : 'This example session was cancelled by the provider. Everyone booked got their credits back.') + '</p>';
    var venue = s.fmt !== 'At venue' ? (s.fmt === 'Online') ? '<p><b>Online course</b> The access link is sent by email as soon as you book, and appears on your dashboard.</p><p class="b-sm">Learn on a phone, tablet or laptop, and stop and start whenever you like.</p>' : '<p><b>Online</b> The joining link is sent by email 24 hours before the session, and appears on your dashboard once you’ve booked.</p><p class="b-sm">Join from a laptop or tablet with a camera and microphone.</p>'
      : '<p><b>' + esc(VENUE[s.town].split(',')[0]) + '</b> ' + esc(VENUE[s.town].split(',').slice(1).join(',').trim()) + '</p><a class="b-btn ghost sm" href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(VENUE[s.town]) + '" target="_blank" rel="noopener">' + IC.pin + 'Open in Google Maps</a><p class="b-sm">Example address for this prototype.</p>';
    var files = [['Course outline', 'outline'], ['Pre-course reading', 'reading'], [s.fmt !== 'At venue' ? 'How to join online' : 'Venue and parking', 'venue']];
    h.innerHTML =
      '<section class="sp-h"><div class="wrap two"><div><p class="b-tag">Example session · ' + esc(s.sec) + '</p><h1>' + esc(s.t) + '</h1>' + status +
      '<ul class="sp-m"><li>' + IC.cal + '<span><b>' + esc(s.long) + '</b><small>' + timeTxt(s).replace(/^l/, 'L') + '</small></span></li><li>' + (s.fmt !== 'At venue' ? IC.screen : IC.pin) + '<span><b>' + (s.fmt !== 'At venue' ? s.fmt : 'At venue, ' + esc(s.town)) + '</b><small>' + (s.fmt === 'Online' ? 'Self-paced online course' : s.fmt !== 'At venue' ? 'Live online session' : esc(VENUE[s.town].split(',')[0])) + '</small></span></li><li>' + IC.clock + '<span><b>' + hrsTxt(s.hrs) + '</b><small>' + BOOKL[s.book] + (s.blend === 'Yes' ? ', blended learning' : '') + '</small></span></li></ul>' +
      '<p class="sp-by">Provided by <a href="' + (T.org ? '../organisation/' : '../trainer/?id=' + s.tr) + '">' + esc(s.prov) + '</a> · Trainer <a href="' + ROOT + 'trainer/?id=' + s.tr + '">' + esc(T.n) + '</a></p>' +
      '<div class="b-row"><button type="button" class="b-btn" ' + (up ? 'data-add="' + s.id + '">Book a place ' + IC.arrow : 'data-similar>Find similar sessions ' + IC.arrow) + '</button><button type="button" class="b-btn ghost" data-sshare>' + IC.share + 'Share</button>' + (up && s.fmt !== 'Online' ? '<button type="button" class="b-btn ghost" data-scal>' + IC.cal + 'Add to calendar</button>' : '') + '</div></div>' +
      '<div class="tall"><img src="' + s.big + '" alt="Photo for ' + esc(s.t) + '" width="1600" height="1067"></div></div></section>' +
      '<section class="t0"><div class="wrap sp-g"><div class="sp-c">' +
      '<div class="tb" data-tabs><div class="tb-b sp-t" role="group" aria-label="Session information"><button type="button" data-tab="d">Session details</button><button type="button" data-tab="f">Downloads</button><button type="button" data-tab="l">Information for learners</button><button type="button" data-tab="b">Course breakdown</button></div>' +
      '<div class="pn" data-panel="d"><h2 class="h3">About this session</h2><p>' + esc(s.t) + ' is a practical ' + s.hrs + '-hour ' + (s.fmt === 'Online' ? 'online course' : 'session') + ' for people working in ' + esc(s.sec.toLowerCase()) + '. ' + (s.fmt === 'Online' ? 'It' : 'The trainer') + ' uses real situations from ' + esc(s.sec.toLowerCase()) + ' settings, so everyone leaves knowing what to do at work. Written by the provider, checked by AI for plain English.</p>' +
      '<h3>Learning outcomes</h3><ol class="lo">' + outc(s).map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol>' +
      '<h3>Course information</h3><dl class="dl"><div><dt>Subject</dt><dd>' + esc(s.subj) + '</dd></div><div><dt>Sector</dt><dd>' + esc(s.sec) + '</dd></div><div><dt>Level</dt><dd>' + (s.c >= 4 ? 'Level 3' : 'Level 2') + '</dd></div><div><dt>Length</dt><dd>' + hrsTxt(s.hrs) + '</dd></div><div><dt>Format</dt><dd>' + BOOKL[s.book] + '</dd></div><div><dt>Blended learning</dt><dd>' + s.blend + '</dd></div><div><dt>Accessibility</dt><dd>' + esc(s.acc.join(', ')) + '</dd></div><div><dt>Languages</dt><dd>' + esc(s.lang.join(', ')) + '</dd></div><div><dt>Trainer</dt><dd>' + esc(s.kind) + '</dd></div><div><dt>Certificate</dt><dd>' + (s.fmt === 'Online' ? 'Issued when you finish the course' : 'Issued when the register is signed off') + '</dd></div><div><dt>Renewal</dt><dd>Recommended every ' + (s.subj === 'First aid' ? '3 years' : 'year') + '</dd></div></dl>' +
      '<h3>' + (s.fmt !== 'At venue' ? (s.fmt === 'Online' ? 'Course access' : 'Joining link') : 'Venue') + '</h3><div class="ven">' + venue + '</div>' +
      '<h3>Special instructions</h3><p>' + (s.subj === 'First aid' || s.subj === 'Moving and handling' ? 'Wear comfortable clothes you can kneel and move in. Tell the trainer before the day about any injury or health condition.' : s.fmt === 'Online' ? 'You can stop at any point and carry on later. There is a short quiz at the end.' : s.fmt !== 'At venue' ? 'Please join 5 minutes early to test your sound. Keep your camera on if you can, as there is group work.' : 'Please arrive 10 minutes early and bring photo ID. Tea and coffee are provided.') + '</p></div>' +
      '<div class="pn" data-panel="f"><h2 class="h3">Downloads</h2><p class="b-sub">Sample files for this prototype. On the live site the provider adds their own.</p><ul class="dlf">' + files.map(function (x) { return '<li>' + IC.doc + '<span><b>' + x[0] + '</b><small>Text file · sample</small></span><button type="button" class="b-btn ghost sm" data-file="' + x[1] + '">' + IC.down + 'Download</button></li>'; }).join('') + '</ul></div>' +
      '<div class="pn" data-panel="l"><h2 class="h3">Information for learners</h2><ul class="ck lc"><li>' + IC.check + '<span><b>Before the day</b><small>Read the pre-course notes in Downloads. It takes about 15 minutes.</small></span></li><li>' + IC.check + '<span><b>What to bring</b><small>' + (s.fmt !== 'At venue' ? 'A laptop or tablet with a camera, and a quiet space.' : 'Photo ID, a pen, and any glasses you need for reading.') + '</small></span></li><li>' + IC.check + '<span><b>Access needs</b><small>Tell us in the chat and we’ll pass it to the trainer. ' + (s.fmt !== 'At venue' ? (s.fmt === 'Online' ? 'Captions are included.' : 'Live captions are on for every online session.') : 'The venue has step-free access and an accessible toilet.') + '</small></span></li><li>' + IC.check + '<span><b>Your certificate</b><small>' + (s.fmt === 'Online' ? 'Issued automatically when you finish the course.' : 'Issued automatically when the trainer signs off the register.') + ' It has a renewal date and a code employers can check.</small></span></li><li>' + IC.check + '<span><b>Can’t make it?</b><small>Change or cancel from your dashboard. Cancelling 7 days or more before gives your credits back.</small></span></li><li>' + IC.check + '<span><b>Running late</b><small>Message the trainer from your dashboard on the day.</small></span></li></ul></div>' +
      '<div class="pn" data-panel="b"><h2 class="h3">Course breakdown</h2><p class="b-sub">' + esc(s.long) + ', ' + timeTxt(s) + '</p><ol class="tt">' + breakdown(s) + '</ol></div></div>' +
      '<div class="sp-x"><h2>Your trainer and provider</h2><div class="who"><a class="tp" href="' + ROOT + 'trainer/?id=' + s.tr + '"><img src="' + IMG + '' + T.img + '-m.jpg" alt="' + esc(T.n) + '" width="700" height="1050" loading="lazy"><span><b>' + esc(T.n) + '</b><small>' + esc(T.head) + ' · ' + T.yrs + ' years’ experience</small><em>' + IC.shield + 'ID, DBS and 3 references checked</em></span></a>' +
      '<div class="tp pv"><span><small>Provided by</small><b>' + esc(s.prov) + '</b><small>' + (T.org ? 'Care homes and home care in ' + ORG.town : 'Freelance trainer · ' + esc(T.town)) + '</small></span><a class="b-btn ghost sm" href="' + (T.org ? '../organisation/' : '../trainer/?id=' + s.tr) + '">View profile</a></div></div></div>' +
      '<div class="sp-x"><h2>Questions about this session</h2><div class="ac">' + [['Is lunch provided?', s.hrs >= 6 ? 'There’s a 30-minute lunch break. Tea and coffee are provided; please bring your own lunch.' : 'This session is short enough that there’s no lunch break. Tea and coffee are provided at venues.'], ['Will I get a certificate?', 'Yes. When the trainer signs off the register, your certificate is issued automatically, with a renewal date and its own code.'], ['Can my whole team come?', s.book === 'Group booking' ? 'Yes. This is a group booking, so you can book places for your whole team in one go.' : 'Yes, as long as there are places left. For a session just for your team, request a trainer.'], ['What if I need to cancel?', 'Cancel from your dashboard. If you cancel 7 days or more before the session, your credits go back to your balance.']].map(function (x) { return '<details><summary>' + x[0] + '<i>' + chev + '</i></summary><p>' + x[1] + '</p></details>'; }).join('') + '</div></div>' +
      '<div class="sp-x"><h2>Session updates</h2><ol class="log">' + (up ? [[30, 'Session listed by ' + s.prov], [21, s.fmt !== 'At venue' ? 'Joining details set up' : 'Venue confirmed'], [14, 'Learning outcomes updated'], [6, '2 places booked'], [2, 'Downloads added']] : s.status === 'done' ? [[50, 'Session listed by ' + s.prov], [-1, 'Register signed off by ' + T.n], [-1, 'Certificates issued']] : [[40, 'Session listed by ' + s.prov], [3, 'Session cancelled by the provider'], [3, 'Credits returned to everyone booked']]).map(function (x) { return '<li><time>' + (x[0] < 0 ? s.d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ago(x[0])) + '</time><span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ol><p class="b-sm">Example activity. On the live site this log updates as things change.</p></div>' +
      '<div class="sp-x dsp" id="dispute"><h2>If something goes wrong</h2><ol class="steps"><li><b>Both parties sign off</b><span>We only release payment once the trainer and buyer both confirm they’re fully satisfied.</span></li><li><b>Raise a dispute at any time</b><span>Say what happened and discuss it directly with the other party.</span></li><li><b>Ask us to review</b><span>Either party can pass it to Book A Trainer at any time. Our team makes a fair decision.</span></li></ol><button type="button" class="b-btn ghost" data-next="Raising a dispute">Raise a dispute</button></div>' +
      '</div><aside class="bkc"><p class="bkc-p"><b>' + cr(s.c) + '</b> <small>' + gbp(s.c * CREDIT) + ' a place</small></p>' + (up ? '<p class="bkc-l">' + IC.users + (s.fmt === 'Online' ? 'Start any time' : s.left + ' places left') + (s.book === 'Group booking' ? ' · group booking' : '') + '</p><button type="button" class="b-btn" data-add="' + s.id + '">Book a place ' + IC.arrow + '</button><button type="button" class="b-btn ghost" data-info="gift">Gift a place</button>' : '<p class="bkc-l">' + (s.status === 'done' ? 'This session has finished.' : 'This session was cancelled.') + '</p><button type="button" class="b-btn" data-similar>Find similar sessions</button>') +
      '<button type="button" class="b-btn ghost" data-chat="Find training">Ask a question</button><div class="bkc-s"><b>Share</b><button type="button" data-sshare>' + IC.share + 'Share session</button><a href="mailto:?subject=' + encodeURIComponent(s.t + ' on Book A Trainer') + '&amp;body=' + encodeURIComponent('I thought this might be useful: ' + s.t + ', ' + s.long + '. ' + abs(s)) + '">' + IC.mail + 'Share by email</a>' + (up && s.fmt !== 'Online' ? '<button type="button" data-scal>' + IC.cal + 'Add to calendar</button>' : '') + '</div><p class="b-sm">1 credit = £20. Prices exclude VAT. Example session.</p></aside></div></section>' +
      '<section class="t0"><div class="wrap" data-cards="' + esc(s.sec) + '" data-not="' + s.id + '" data-per="4" data-label="sessions in ' + esc(s.sec.toLowerCase()) + '"><h2>More in ' + esc(s.sec.toLowerCase()) + '</h2><div class="sl sl4"></div><div class="b-pg"><p></p><nav aria-label="More sessions pages"></nav></div></div></section>';
    h.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if ('sshare' in b.dataset) share(s.t + ' on Book A Trainer');
      if ('scal' in b.dataset) calPop(s);
      if ('similar' in b.dataset) location.href = ROOT + 'find-training/?sec=' + encodeURIComponent(s.sec);
      if (b.dataset.file) { var k = b.dataset.file, n = { outline: 'Course outline', reading: 'Pre-course reading', venue: s.fmt !== 'At venue' ? 'How to join online' : 'Venue and parking' }[k]; save(s.t.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + k + '.txt', n + ' (SAMPLE)\r\n' + s.t + '\r\n' + s.long + ', ' + timeTxt(s) + '\r\n\r\n' + (k === 'outline' ? 'Learning outcomes:\r\n' + outc(s).map(function (o, i) { return (i + 1) + '. ' + o; }).join('\r\n') : k === 'reading' ? 'Please read your organisation’s policy on ' + s.subj.toLowerCase() + ' before the session, and think of one situation from work you would like to talk about.' : where(s) + '\r\n' + (s.fmt !== 'At venue' ? 'The joining link is sent 24 hours before.' : 'Parking: pay and display nearby. Nearest station: city centre.')) + '\r\n\r\nExample file from the Book A Trainer prototype.\r\n'); }
    });
  }

  /* ---------- trainer and organisation profiles ---------- */
  function trainerPage(h) {
    if (validId(TR) < 0) return notFound(h, 'Trainer', '../trainers/', 'See our trainers');
    var id = +URLP.get('id'), T = TR[id], n = UP.filter(function (s) { return s.tr === id; }).length;
    document.title = T.n + ', trainer | Book A Trainer';
    var crumb = $('[data-crumb]'); if (crumb) crumb.innerHTML = '<a href="../">Home</a><span aria-hidden="true">/</span><a href="../trainers/">Trainers</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(T.n) + '</span>';
    h.innerHTML = '<section class="pf-h"><div class="wrap pf"><div class="pf-i"><img src="' + IMG + '' + T.img + (T.img === '8463168' ? '-m' : '-l') + '.jpg" alt="' + esc(T.n) + '" width="1100" height="1650"></div><div><p class="b-tag">Example trainer profile</p><h1>' + esc(T.n) + '</h1><p class="ld">' + esc(T.head) + ' · ' + esc(T.town) + ' and online</p><ul class="pf-s"><li><b>' + T.yrs + '</b><small>years training</small></li><li><b>' + n + '</b><small>open sessions</small></li><li><b>' + (T.org ? 'Organisation' : 'Freelance') + '</b><small>' + (T.org ? 'trainer at ' + ORG.n : 'trainer') + '</small></li></ul><div class="b-row"><button type="button" class="b-btn" data-next="Booking ' + esc(T.n) + '">Book ' + esc(T.n) + ' ' + IC.arrow + '</button><button type="button" class="b-btn ghost" data-next="Discussing your requirements with ' + esc(T.n) + '">Discuss Requirements</button><button type="button" class="b-btn ghost" data-savet="' + id + '" aria-pressed="' + (savedT().indexOf(id) > -1) + '">' + IC.heart + 'Favourite</button><button type="button" class="b-btn ghost" data-pshare>' + IC.share + 'Share profile</button></div></div></div></section>' +
      '<section class="t0"><div class="wrap two pf-b"><div><h2>About this trainer</h2><p class="ld">' + esc(T.bio) + '</p><h3>Subjects</h3><p class="chips">' + T.subj.map(function (x) { return '<a href="../find-training/?subj=' + encodeURIComponent(x) + '">' + esc(x) + '</a>'; }).join('') + '</p><h3>Sectors</h3><p class="chips">' + T.vs.map(function (x) { return '<a href="../find-training/?vs=' + encodeURIComponent(x) + '">' + esc(x) + '</a>'; }).join('') + '</p><h3>Qualifications</h3><ul class="ql">' + T.quals.map(function (x) { return '<li>' + IC.check + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card ckd"><h3>Checked by Book A Trainer</h3><ul class="ck one">' + [['Identity (KYC)', 'Photo ID checked'], ['Terms accepted', 'Agreed to the trainer terms and code of conduct'], ['DBS', 'Enhanced check, renewed every year'], ['Three references', 'From people they’ve trained or worked for'], ['Right to work', 'Checked when they joined'], ['Insurance', 'Public and professional liability'], ['Qualifications', 'Certificates seen by our team']].map(function (x) { return '<li>' + IC.shield + '<span><b>' + x[0] + '</b><small>' + x[1] + '</small></span></li>'; }).join('') + '</ul><p class="b-sm">Example checks for this prototype. Referee names are never shown in public.</p></div></div></section>' +
      '<section class="t0"><div class="wrap" data-cards="trainer" data-per="4" data-label="sessions with this trainer"><h2>Open sessions with this trainer</h2><div class="sl sl4"></div><div class="b-pg"><p></p><nav aria-label="Session pages"></nav></div></div></section>' +
      '<section class="t0"><div class="wrap"><div class="sec-h"><div><h2>Other trainers</h2></div><a class="b-btn ghost" href="../trainers/">View all trainers ' + IC.arrow + '</a></div><div class="oth">' + TR.map(function (x, i) { return i === id || (i - id + TR.length) % TR.length > 3 ? '' : '<a class="tp" href="' + ROOT + 'trainer/?id=' + i + '"><img src="' + IMG + '' + x.img + '-m.jpg" alt="" width="700" height="1050" loading="lazy"><span><b>' + esc(x.n) + '</b><small>' + esc(x.head) + '</small><em>' + IC.shield + 'Checked trainer</em></span></a>'; }).join('') + '</div></div></section>';
    h.addEventListener('click', function (e) { if (e.target.closest('[data-pshare]')) share(T.n + ' on Book A Trainer'); });
  }
  function orgPage(h) {
    h.addEventListener('click', function (e) { if (e.target.closest('[data-pshare]')) share(ORG.n + ' on Book A Trainer'); });
  }

  /* ---------- legal pages, contact, cookies ---------- */
  function docPage(h) {
    var doc = $('.doc-b', h), title = $('h1').textContent.trim();
    document.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if ('ddown' in b.dataset) save('book-a-trainer-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-sample.txt', title + ' (SAMPLE TEXT, not legal advice)\r\nBook A Trainer prototype\r\n\r\n' + doc.innerText.replace(/\n{3,}/g, '\n\n').replace(/\n/g, '\r\n') + '\r\n');
      if ('dprint' in b.dataset) { toast('Opening the print view'); setTimeout(function () { window.print(); }, 300); }
      if ('dshare' in b.dataset) share(title + ' | Book A Trainer');
    });
  }
  function cookiePop() {
    var store = window.BAT && window.BAT.store, ck = (store && store.prefs().ck) || {};
    var b = pop('Cookie settings', '<p class="b-sub">Choose which cookies we can use. Your choice is saved in this browser for 6 months.</p><div class="ckset"><label><input type="checkbox" checked disabled><span><b>Strictly necessary</b><small>Keep you signed in and your basket working. Always on.</small></span></label><label><input type="checkbox" name="an"' + (ck.an ? ' checked' : '') + '><span><b>Analytics</b><small>Help us see which pages people use, so we can improve them.</small></span></label><label><input type="checkbox" name="pr"' + (ck.pr ? ' checked' : '') + '><span><b>Preferences</b><small>Remember your language for your next visit (cookie bat_prefs). When this is off, your language is kept for this visit only.</small></span></label></div><div class="b-row"><button type="button" class="b-btn" data-cksave>Save my choices</button><button type="button" class="b-btn ghost" data-ckno>Necessary only</button></div>');
    b.addEventListener('click', function (e) { var x = e.target.closest('[data-cksave],[data-ckno]'); if (!x) return; var all = 'ckno' in x.dataset ? false : null, an = $('[name=an]', b), pr = $('[name=pr]', b); var v = { an: all === false ? false : an.checked, pr: all === false ? false : pr.checked }; if (store) store.prefs({ ck: v }); if (window.BAT && window.BAT.keepLang) window.BAT.keepLang(); close(); toast('Cookie choices saved'); });
  }
  function hours(h) {
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()), wd = '', hr = 0;
    p.forEach(function (x) { if (x.type === 'weekday') wd = x.value; if (x.type === 'hour') hr = +x.value; });
    var open = ['Sat', 'Sun'].indexOf(wd) < 0 && hr >= 9 && hr < 17;
    h.innerHTML = '<i class="' + (open ? 'on' : '') + '"></i><span><b>' + (open ? 'We’re open now.' : 'We’re closed right now.') + '</b> Monday to Friday, 9am to 5pm UK time. ' + (open ? 'Start a live chat and we’ll help.' : 'Leave a message in the chat and we’ll reply when we open.') + '</span>';
  }

  /* ---------- plans: the credit calculator ---------- */
  function calc(h) {
    var i = $('input', h);
    function d() { var n = Math.max(1, Math.min(500, Math.round(+i.value) || 1)); $('[data-ctot]', h).textContent = gbp(n * CREDIT); var pl = Math.floor(n / 3); $('[data-cnote]', h).textContent = pl ? 'That’s about ' + pl + (pl === 1 ? ' place' : ' places') + ' at 3 credits each.' : 'Enough for a short 1-credit session.'; return n; }
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (!b) return; i.value = Math.max(1, Math.min(500, d() + +b.dataset.q)); d(); });
    i.addEventListener('input', d); i.addEventListener('blur', function () { i.value = d(); }); d();
  }
  function trList(h) { h.innerHTML = TR.map(function (x, i) { return i > 3 ? '' : '<a class="tp" href="' + ROOT + 'trainer/?id=' + i + '"><img src="' + IMG + '' + x.img + '-m.jpg" alt="" width="700" height="1050" loading="lazy"><span><b>' + esc(x.n) + '</b><small>' + esc(x.head) + '</small><em>' + IC.shield + 'View full profile</em></span></a>'; }).join(''); }

  /* ---------- clicks: steps that need an account, and links to the full list from other pages ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pgclose],[data-acc],[data-next],[data-checkout],[data-goto],[data-browse],[data-only],[data-chat]');
    if (!b) return;
    if ('pgclose' in b.dataset) { e.preventDefault(); close(); return; }
    if ('acc' in b.dataset) { e.preventDefault(); location.href = BAT.app + b.dataset.acc; return; }
    if ('chat' in b.dataset) { if (ov && ov.contains(b)) close(); return; }
    var hasList = !!document.getElementById('sessions');
    if ('next' in b.dataset || 'checkout' in b.dataset) {
      e.preventDefault(); e.stopPropagation();
      var bk = $('.b-bk'); if (bk && !bk.hidden && 'checkout' in b.dataset) { /* keep the basket open behind the message */ }
      next(b.dataset.next || ('checkout' in b.dataset ? 'Booking checkout' : 'This step'));
      return;
    }
    if (!hasList && ('browse' in b.dataset || b.dataset.goto === '#sessions')) { e.preventDefault(); e.stopPropagation(); location.href = ROOT + 'find-training/'; return; }
    if (!hasList && 'only' in b.dataset) { e.preventDefault(); e.stopPropagation(); location.href = ROOT + 'find-training/?ids=' + encodeURIComponent(b.dataset.only); }
  }, true);

  /* ---------- shared with sections.js ---------- */
  window.BAT.pg = { noTown: noTown, $: $, $$: $$, esc: esc, IC: IC, IMG: IMG, UP: UP, cr: cr, gbp: gbp, hrsTxt: hrsTxt, covers: covers, faq: faqItem, S: S, TR: TR, ORG: ORG, VSEC: VSEC, LANGS: LANGS, savedT: savedT, pager: pager, share: share, toast: toast, outc: outc, breakdown: breakdown, timeTxt: timeTxt, venue: VENUE, book: BOOKL };

  /* ---------- start: runs before script.js, so its tabs, pop-ups and forms see this content ---------- */
  $$('[data-sp]').forEach(sessionPage);
  $$('[data-tp]').forEach(trainerPage);
  $$('[data-op]').forEach(orgPage);
  $$('[data-find]').forEach(finder);
  $$('[data-cards]').forEach(cardList);
  $$('[data-doc]').forEach(docPage);
  $$('[data-hours]').forEach(hours);
  $$('[data-calc]').forEach(calc);
  $$('[data-trlist]').forEach(trList);
  $$('[data-cookies]').forEach(function (b) { b.addEventListener('click', cookiePop); });
  $$('[data-share]').forEach(function (b) { b.addEventListener('click', function () { share(document.title); }); });
  // the basket (script.js) lists the self-paced courses as Virtual with a date, so correct those lines
  var ONL = S.filter(function (s) { return s.fmt === 'Online'; }).map(function (s) { return s.t; });
  function fixB() { $$('.bk-i b, .bk-u b').forEach(function (b) { var m = b.nextElementSibling; if (!m || m.tagName !== 'SMALL' || ONL.indexOf(b.textContent) < 0) return; var a = m.textContent, n = a.replace(/^(.* · )?Virtual · /, function (x, d) { return (d ? ANY + ' · ' : '') + 'Online · '; }); if (n !== a) m.textContent = n; }); }
  // a remove button on every basket line. script.js already reads data-id and data-q, so this takes all its places out
  var BIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>';
  function rmB() { $$('.bk-i').forEach(function (l) { if ($('.bk-rm', l)) return; var q = $('[data-q]', l), g = $('.bk-g', l); if (!q || !g) return; g.insertAdjacentHTML('afterend', '<button type="button" class="bk-rm" data-id="' + q.dataset.id + '" data-q="-999" aria-label="Remove ' + esc($('b', l).textContent) + ' from the basket">' + BIN + 'Remove</button>'); }); }
  // some browser add-ons change the links on cards that are added later, so the card itself also opens its page
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var c = e.target.closest('article[data-href]'), a = e.target.closest('a'); if (!c || (a && a.getAttribute('href')) || e.target.closest('button,input,label,select') || String(getSelection())) return;
    if (a || e.target.closest('h3,.trc-v,.trc-p,.ses-p,[data-go]')) location.href = c.dataset.href;
  });
  // ?open=basket (also request, gift, refer, access): the sign-up pages link here
  window.addEventListener('load', function () {
    var k = { basket: '[data-basket]', request: '.ft [data-request]', gift: '.ft [data-info=gift]', refer: '.ft [data-info=refer]', access: '.ft [data-info=access]' }[URLP.get('open')], b = k && $(k); if (!b) return;
    history.replaceState(history.state, '', location.pathname + location.hash); setTimeout(function () { b.click(); }, 50);
  });
  new MutationObserver(rmB).observe(document.body, { childList: true, subtree: true });
  // questions open and close smoothly, on every page that has them
  document.addEventListener('click', function (e) {
    var s = e.target.closest('summary'), d = s && s.parentNode; if (!d || d.tagName !== 'DETAILS' || !d.closest('.ac') || !d.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    e.preventDefault();
    var from = d.offsetHeight, shut = d.open && !d.classList.contains('cls'), a = d._an; if (a) a.cancel();
    d.classList.toggle('cls', shut); if (!shut) d.open = true;
    var to = shut ? s.offsetHeight + d.offsetHeight - d.clientHeight : d.offsetHeight;
    d.style.overflow = 'hidden'; a = d._an = d.animate({ height: [from + 'px', to + 'px'] }, { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    a.onfinish = function () { if (shut) d.open = false; d.classList.remove('cls'); d.style.overflow = ''; d._an = null; this.cancel(); };
  });
  new MutationObserver(fixB).observe(document.body, { childList: true, subtree: true });
})();
