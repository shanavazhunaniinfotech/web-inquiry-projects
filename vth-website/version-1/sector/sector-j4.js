/* J4 (Neil 20 Dec): sector hero "<Sector> training specialists" (VW2) and the 4 steps (VW3), per sector.
   Adult care = Neil's design wording, word for word. The other 8 sectors follow the same pattern with sector wording.
   Photos: adult care = Neil's design photos. The other sectors keep their own repo photos until Neil approves the new set. */
(function () {
  'use strict';
  var slug = window.VTH_CUR || 'adult-care';
  var H = '../../img/hub/' + slug + '/', J = '../img/j4/' + slug + '/';
  var D = {
    'adult-care': {
      t: 'Adult care training', reg: 'CQC',
      p1: 'We provide mandatory and specialist training for teams working in care homes, home care and supported living.',
      p2: 'From safeguarding adults to dementia care and the safe handling of medicines, our courses focus on decisions staff make every day.',
      cta: 'Explore adult care courses',
      s1t: 'Tell us about your care role', s1: 'Do you work in a care home, in supported living or in people\u2019s own homes? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from safeguarding adults to dementia care.', free: 'All 16 Care Certificates Free',
      s3t: 'Learn around your shifts', own: 1
    },
    'early-years': {
      t: 'Early years training', reg: 'Ofsted',
      p1: 'We provide mandatory and specialist training for teams working in nurseries, pre-schools and early years settings.',
      p2: 'From safeguarding and paediatric first aid to child development and the EYFS, our courses focus on decisions staff make every day.',
      cta: 'Explore early years courses',
      s1t: 'Tell us about your early years role', s1: 'Do you work in a nursery, a pre-school or an early years setting? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from paediatric first aid to the EYFS.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around your rota'
    },
    'childminders': {
      t: 'Childminder training', reg: 'Ofsted',
      p1: 'We provide mandatory and specialist training for childminders and the assistants who work with them.',
      p2: 'From safeguarding and paediatric first aid to food hygiene and the EYFS, our courses focus on decisions childminders make every day.',
      cta: 'Explore childminder courses',
      s1t: 'Tell us about your setting', s1: 'Do you childmind on your own, with an assistant or as part of an agency? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your setting, from safeguarding to food hygiene.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around your day'
    },
    'education': {
      t: 'Education training', reg: 'Ofsted',
      p1: 'We provide mandatory and specialist training for teachers, teaching assistants and support staff in schools and colleges.',
      p2: 'From safeguarding and SEND to behaviour support and online safety, our courses focus on decisions staff make every day.',
      cta: 'Explore education courses',
      s1t: 'Tell us about your school role', s1: 'Do you teach, support learning or work behind the scenes in a school or college? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from safeguarding to SEND.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around your timetable'
    },
    'foster-care': {
      t: 'Foster care training', reg: 'Ofsted',
      p1: 'We provide mandatory and specialist training for foster carers, supervising social workers and fostering teams.',
      p2: 'From safeguarding and attachment to managing behaviour and life story work, our courses focus on decisions carers make every day.',
      cta: 'Explore foster care courses',
      s1t: 'Tell us about your fostering role', s1: 'Are you a foster carer, a supervising social worker or part of a fostering team? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from safeguarding to attachment and trauma.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around family life'
    },
    'childrens-home': {
      t: 'Children\u2019s home training', reg: 'Ofsted',
      p1: 'We provide mandatory and specialist training for residential care workers, team leaders and managers in children\u2019s homes.',
      p2: 'From safeguarding and de-escalation to trauma-informed care and the Children\u2019s Homes Regulations, our courses focus on decisions staff make every day.',
      cta: 'Explore children\u2019s home courses',
      s1t: 'Tell us about your residential role', s1: 'Do you work as a residential care worker, a team leader or a manager? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from safeguarding to de-escalation.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around your shifts'
    },
    'leaving-care': {
      t: 'Leaving care training', reg: 'Ofsted',
      p1: 'We provide mandatory and specialist training for personal advisers, support workers and the teams who help care leavers.',
      p2: 'From safeguarding and exploitation to housing, money and independent living, our courses focus on decisions staff make every day.',
      cta: 'Explore leaving care courses',
      s1t: 'Tell us about your support role', s1: 'Are you a personal adviser, a support worker or in supported accommodation? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from safeguarding to independent living.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around your caseload'
    },
    'children-services': {
      t: 'Children\u2019s services training', reg: 'Ofsted',
      p1: 'We provide mandatory and specialist training for professionals supporting children and families across children\u2019s services.',
      p2: 'From safeguarding and early help to working with families and other agencies, our courses focus on decisions staff make every day.',
      cta: 'Explore children\u2019s services courses',
      s1t: 'Tell us about your role', s1: 'Do you work in early help, family support or a children\u2019s centre? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from safeguarding to early help.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around your caseload'
    },
    'social-work': {
      t: 'Social work training', reg: 'Social Work England',
      p1: 'We provide mandatory and specialist training for children\u2019s social workers, practice leaders and their teams.',
      p2: 'From safeguarding and assessment to court skills and direct work with children, our courses focus on decisions social workers make every day.',
      cta: 'Explore social work courses',
      s1t: 'Tell us about your social work role', s1: 'Are you a newly qualified social worker, an experienced practitioner or a practice leader? Tell us what you do and which skills you\u2019d like to build.',
      s2: 'Pick the courses you need for your role, from safeguarding to court skills.', free: 'Core Mandatory Subjects Free',
      s3t: 'Learn around your caseload'
    }
  };
  var d = D[slug] || D['adult-care'];
  var $ = function (id) { return document.getElementById(id); };
  var txt = function (id, v) { var e = $(id); if (e) e.textContent = v; };
  var img = function (id, v) { var e = $(id); if (e) e.src = v; };

  /* VW2 hero */
  txt('j4T', d.t); txt('j4P1', d.p1); txt('j4P2', d.p2); txt('j4Reg', d.reg);
  var cta = $('j4Cta'); if (cta) { cta.firstChild.nodeValue = d.cta + ' '; cta.href = '../training/?s=' + slug + '#catalogue'; }
  img('j4Hero', d.own ? J + 'hero.jpg' : H + 'slide1.jpg');

  /* VW3 steps */
  txt('j4S1t', d.s1t); txt('j4S1', d.s1); txt('j4S2', d.s2); txt('j4Free', d.free); txt('j4S3t', d.s3t);
  ['1', '2', '3', '4'].forEach(function (n) { img('j4Ph' + n, d.own ? J + 'step' + n + '.jpg' : H + 'mission' + n + '.jpg'); });
})();
