/* Essentially Dance — shared data (from essentiallydance.com.au: current class timetable + 2026 fee structure) */
window.ED = {
  trialUrl: 'https://app.classmanager.com/trials/essentially-dance?season_id=45',
  portalUrl: 'https://app.studiolabsoftware.com/familylogin/1b9bc9d5-1735-4b45-af3a-17c232638218',
  phone: '0407 832 725', email: 'admin@essentiallydance.com.au', address: '2/14 Morwell Avenue, Watsonia VIC 3087',
  levels: [
    { id: 'll', name: 'Little Leapers', ages: '2 – 3 yrs', min: 2, max: 3, school: 'Grown-up & me', img: '20f273', blurb: 'Themed “Grown Up & Me” classes where toddlers discover music, movement and imagination with a parent by their side.', weekly: '1 class a week', fee: null, note: 'Currently waitlist only' },
    { id: 'lnl', name: 'Leap ’N Learn', ages: '3 – 6 yrs', min: 3, max: 6, school: 'Preschool & Prep', img: '0a41ca', blurb: 'A joyful classical ballet foundation in three levels (3–4, 4–5, 5–6), with Tap & Jazz, Acro and Hip Hop to add on.', weekly: '45–60 min, once a week', fee: 185 },
    { id: 'jun', name: 'Junior', ages: 'Grades 1 – 3', min: 6, max: 9, school: 'Ages ~7–8', img: 'c17b06', blurb: 'Core ballet, lyrical and character twice a week, a formal assessment each August, and four pieces on stage at our annual production.', weekly: '60–75 min, twice a week', fee: 460 },
    { id: 'int', name: 'Intermediate', ages: 'Grades 4 – 6', min: 9, max: 12, school: 'Ages ~9–12', img: '1440d2', blurb: 'Deeper classical training twice weekly, with lyrical, contemporary, character, jazz, tap, acro and hip hop to build a well-rounded dancer.', weekly: '75–90 min, twice a week', fee: 480 },
    { id: 'sen', name: 'Senior', ages: 'Years 7 – 9', min: 12, max: 15, school: 'Ages ~13–15', img: 'd85a46', blurb: 'Strength, artistry and pointe (after a physiotherapy assessment) — plus lyrical, contemporary and theatrical styles.', weekly: '90 min, twice a week', fee: 510 },
    { id: 'adv', name: 'Advanced', ages: 'Years 10 – 12', min: 15, max: 18, school: 'Ages 16+', img: 'eaf3a9', blurb: 'Our most dedicated dancers — refined technique, pointe, Vaganova examinations and a structured Student Teacher & Leadership pathway.', weekly: '90 min, twice a week', fee: 510 }
  ],
  styles: [
    { n: 'Classical Ballet', img: '276d76', d: 'The heart of everything we teach — technique, posture and grace from age 3 to 18.' },
    { n: 'Lyrical', img: '32e03d', d: 'Expressive, flowing movement that tells a story through music.' },
    { n: 'Contemporary', img: '07fb78', d: 'Grounded, creative and modern — freedom with technique underneath.' },
    { n: 'Jazz', img: '244e85', d: 'Sharp, energetic and fun, with turns, kicks and leaps.' },
    { n: 'Tap', img: 'b81ca4', d: 'Rhythm, timing and musicality — with Glen Wood Tap examinations available.' },
    { n: 'Character', img: 'efcddc', d: 'Folk-inspired dances that build strength, style and personality.' },
    { n: 'Hip Hop', img: '1989d9', d: 'High-energy and very popular with both boys and girls.' },
    { n: 'Acro', img: '529bbe', d: 'Acrobatic Arts-certified tumbling, balance and flexibility.' },
    { n: 'Musical Theatre', img: 'b294f9', d: 'Singing, dancing and acting — with a performance every semester.' }
  ],
  // [level id, day, start, end, class]
  timetable: [
    ['lnl','Mon','1:30pm','2:15pm','Leap ’N Learn 3–4, 4–5 & 5–6'],
    ['lnl','Tue','4:15pm','5:15pm','Leap ’N Learn 5–6'],
    ['lnl','Fri','4:15pm','5:15pm','Acro (4–6 yrs)'],
    ['lnl','Fri','5:15pm','6:00pm','Hip Hop (4–6 yrs)'],
    ['lnl','Sat','9:30am','10:15am','Leap ’N Learn 3–4'],
    ['lnl','Sat','10:15am','11:00am','Tap & Jazz (4–6 yrs)'],
    ['lnl','Sat','11:15am','12:00pm','Leap ’N Learn 4–5'],
    ['lnl','Sat','12:15pm','1:15pm','Leap ’N Learn 5–6'],
    ['jun','Mon','4:15pm','5:30pm','Junior 1 & 2 — Ballet'],
    ['jun','Tue','5:15pm','6:30pm','Junior 3 — Ballet'],
    ['jun','Wed','4:30pm','5:30pm','Junior 1 & 2 — Ballet'],
    ['jun','Fri','4:15pm','5:15pm','Beginner Acro'],
    ['jun','Fri','5:15pm','6:00pm','Hip Hop (5–12 yrs)'],
    ['jun','Fri','6:15pm','7:15pm','Acro Level 2 & 3'],
    ['jun','Sat','12:45pm','2:00pm','Junior 3 — Ballet'],
    ['jun','Sat','2:00pm','3:15pm','Jazz & Tap'],
    ['int','Mon','4:15pm','5:30pm','Intermediate 2/3 — Ballet'],
    ['int','Mon','5:30pm','6:45pm','Intermediate 1 — Ballet'],
    ['int','Tue','4:15pm','5:30pm','Intermediate 2/3 — Ballet'],
    ['int','Fri','5:15pm','6:15pm','Acro Level 4 & 5'],
    ['int','Fri','5:15pm','6:00pm','Hip Hop (9–12 yrs)'],
    ['int','Sat','9:30am','10:45am','Intermediate 1 — Ballet'],
    ['int','Sat','10:45am','11:45am','Lyrical'],
    ['int','Sat','11:45am','12:45pm','Tap'],
    ['int','Sat','1:15pm','2:15pm','Jazz'],
    ['sen','Mon','5:30pm','6:30pm','Tap (Senior/Advanced)'],
    ['sen','Mon','6:45pm','7:45pm','Lyrical / Contemporary'],
    ['sen','Mon','7:45pm','8:45pm','Jazz (Senior/Advanced)'],
    ['sen','Tue','5:30pm','7:00pm','Senior 1 — Ballet'],
    ['sen','Tue','7:00pm','8:30pm','Senior 2/3 & Advanced — Ballet'],
    ['sen','Thu','4:15pm','5:45pm','Senior 1 — Ballet'],
    ['sen','Thu','5:45pm','6:30pm','Pointe'],
    ['sen','Thu','6:30pm','8:00pm','Senior 2/3 & Advanced — Ballet'],
    ['sen','Fri','6:15pm','7:15pm','Hip Hop 13+']
  ],
  fees: {
    ballet: [['Leap ’N Learn','45 min','1',185],['Leap ’N Learn','60 min','1',245],['Junior (inc. Lyrical)','60 & 75 min','2',460],['Intermediate 1','75 min','2',480],['Intermediate 2 & 3','75 & 90 min','2',490],['Senior & Advanced','90 min','2',510],['Pointe & Pre-pointe','45 min','1',125],['Private lesson','30 min','—',40]],
    theatrical: [['45 minutes',185],['60 minutes',245],['75 minutes',265]],
    unlimited: 1600, comp: 240
  },
  team: [
    { n: 'Bree Munnery', r: 'Director', img: 'bree', d: '20+ years of dance including 8 years of professional training; trained at Broadway Dance Center & Millennium Dance Complex (USA). Diploma in Elite Performance, Cert IV in Dance Teaching & Management.' },
    { n: 'Connor Bevis', r: 'Head of Ballet', d: 'RAD High Distinction in Advanced 1 & 2, VCASS alumnus and Victorian State Ballet dancer.' },
    { n: 'Mikayla Wisneske', r: 'Head of Theatrical', d: 'Diploma of Dance (Kelly Aykers Full Time); works with Stella Youth Dance Co. & Lionheart Dance Co.' },
    { n: 'Katie Little-Hales', r: 'Ballet & Lyrical', d: 'Advanced Diploma (Melbourne Conservatoire of Ballet); company artist with Victorian State Ballet.' },
    { n: 'Stephanie Little-Hales', r: 'Ballet & Pointe', d: 'RAD Advanced 2 and Advanced Diploma; company artist with Victorian State Ballet.' },
    { n: 'Jocelyn Wee', r: 'Ballet & Lyrical', d: 'Started at Essentially Dance aged 4 — RAD High Distinction, VCASS, invited to work with Singapore Ballet.' },
    { n: 'Kirralee Oliver', r: 'Hip Hop & Acrobatics', d: 'Cert IV in Dance Teaching & Management, Acrobatic Arts certified.' }
  ]
};
