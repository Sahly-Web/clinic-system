/* ==========================================================
   سهلي كلينك — سيستم إدارة عيادة (نسخة تجريبية)
   ========================================================== */
(function () {
  'use strict';
  var KEY = 'sahly_clinic_v2';
  var SES = 'sahly_clinic_session';
  var CUR = 'ج.م';
  var STATUS = { booked: 'محجوز', arrived: 'وصل', in: 'في الكشف', done: 'خلص', cancelled: 'ملغي' };
  var STBADGE = { booked: 'mute', arrived: 'warn', in: '', done: '', cancelled: 'danger' };
  var db = null, user = null, view = 'dash', curPatient = null;

  function uid(p) { return (p || 'x') + Math.random().toString(36).slice(2, 8); }
  function money(n) { return Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' ' + CUR; }
  function num(n) { return Number(n || 0).toLocaleString('en-US'); }
  function dayKey(d) { var x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  function todayKey() { return dayKey(new Date()); }
  var MON = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function fmtDate(iso) { var d = new Date(iso); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
  function fmtDay(iso) { var d = new Date(iso); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; }
  function age(birth) { if (!birth) return '—'; var d = new Date(birth); var a = Math.floor((Date.now() - d.getTime()) / 31557600000); return a + ' سنة'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function sum(a, f) { return a.reduce(function (x, y) { return x + (f ? f(y) : y); }, 0); }
  function toast(msg, kind) {
    var t = document.createElement('div'); t.className = 'toast ' + (kind || 'ok'); t.textContent = msg;
    $('#toastRoot').appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transition = '.25s'; }, 2200);
    setTimeout(function () { t.remove(); }, 2600);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('مش قادر أحفظ', 'err'); } }
  function load() { try { var r = localStorage.getItem(KEY); if (r) { var d = JSON.parse(r); if (d && d.patients && d.appointments) return d; } } catch (e) {} return null; }

  /* ---------- بيانات تجريبية ---------- */
  function seed() {
    var docs = [
      { id: 'd1', name: 'د. أحمد فتحي', spec: 'أسنان', phone: '01001112233', days: 'السبت — الخميس', hours: '4 م — 10 م' },
      { id: 'd2', name: 'د. منى شاكر', spec: 'جلدية', phone: '01112223344', days: 'الأحد — الأربعاء', hours: '2 م — 8 م' },
      { id: 'd3', name: 'د. كريم عبد الله', spec: 'أطفال', phone: '01223334455', days: 'السبت — الجمعة', hours: '10 ص — 4 م' }
    ];
    var srv = [
      { id: 's1', name: 'كشف جديد', price: 300, dur: 20 },
      { id: 's2', name: 'إعادة كشف', price: 150, dur: 15 },
      { id: 's3', name: 'حشو أسنان', price: 700, dur: 45 },
      { id: 's4', name: 'تنظيف وتلميع', price: 500, dur: 30 },
      { id: 's5', name: 'خلع سن', price: 450, dur: 30 },
      { id: 's6', name: 'جلسة جلدية', price: 600, dur: 40 },
      { id: 's7', name: 'متابعة أطفال', price: 200, dur: 20 },
      { id: 's8', name: 'تخطيط علاج', price: 250, dur: 25 }
    ];
    var names = [
      ['محمد سيد أحمد', '01012345678', 'male', '1990-04-12', 'سيدي بشر — الإسكندرية', 'حساسية من البنسلين'],
      ['سارة إبراهيم', '01198765432', 'female', '1996-09-03', 'المعمورة — الإسكندرية', ''],
      ['يوسف الشريف', '01276543210', 'male', '1985-01-25', 'العجمي — الإسكندرية', 'ضغط مرتفع'],
      ['نورهان عادل', '01555123456', 'female', '2001-11-30', 'المنتزه — الإسكندرية', ''],
      ['كريم مصطفى', '01099887766', 'male', '2015-06-18', 'سموحة — الإسكندرية', 'ربو شعبي'],
      ['هدى السيد', '01233445566', 'female', '1978-03-08', 'العصافرة — الإسكندرية', 'سكر نوع 2'],
      ['أحمد جمال', '01122334455', 'male', '1999-12-02', 'محرم بك — الإسكندرية', ''],
      ['مريم حسن', '01066778899', 'female', '1993-07-21', 'الرمل — الإسكندرية', 'حساسية موسمية'],
      ['عمر خالد', '01577889900', 'male', '2019-02-14', 'سيدي جابر — الإسكندرية', ''],
      ['فاطمة عبد الرحمن', '01188990011', 'female', '1988-10-05', 'الشاطبي — الإسكندرية', ''],
      ['زياد طارق', '01044556677', 'male', '2004-05-09', 'المندرة — الإسكندرية', ''],
      ['لمياء فؤاد', '01299001122', 'female', '1969-08-27', 'العطارين — الإسكندرية', 'حساسية من الأسبرين']
    ];
    var d = {
      clinic: 'عيادة النور التخصصية',
      users: [
        { u: 'admin', p: 'admin123', role: 'admin', name: 'مدير النظام' },
        { u: 'reception', p: '1234', role: 'reception', name: 'ياسمين — الاستقبال' },
        { u: 'dr.ahmed', p: '1234', role: 'doctor', name: 'د. أحمد فتحي', doctorId: 'd1' }
      ],
      doctors: docs, services: srv, patients: [], appointments: [], visits: [], invoices: [],
      counters: { patient: 1001, invoice: 1, visit: 1 }
    };
    names.forEach(function (n, i) {
      var created = new Date(); created.setDate(created.getDate() - (120 - i * 7));
      d.patients.push({
        id: 'pt' + (i + 1), no: 'P-' + (d.counters.patient++), name: n[0], phone: n[1], gender: n[2],
        birth: n[3], address: n[4], allergies: n[5], notes: '', createdAt: created.toISOString()
      });
    });
    var complaints = ['ألم في الضرس السفلي', 'حساسية وتنميل في اليد', 'حرارة وسعال', 'تسوس في سن أمامي', 'حكة جلدية متكررة', 'متابعة بعد حشو', 'صداع وتعب عام', 'التهاب في اللثة'];
    var diags = ['تسوس عميق يحتاج حشو', 'التهاب جلدي تحسسي', 'نزلة برد فيروسية', 'تسوس سطحي', 'أكزيما جلدية', 'التئام طبيعي', 'إجهاد عام', 'التهاب لثة بسيط'];
    var treats = ['حشو كومبوزيت + مسكن', 'كريم موضعي مرتين يوميًا', 'خافض حرارة ومضاد حيوي', 'تنظيف وحشو تجميلي', 'مرطب طبي + مضاد هيستامين', 'متابعة بعد أسبوعين', 'فيتامينات وراحة', 'تنظيف عميق للثة'];
    // زيارات سابقة على آخر 30 يوم
    for (var v = 0; v < 14; v++) {
      var vd = new Date(); vd.setDate(vd.getDate() - (28 - v * 2)); vd.setHours(16 + (v % 5), (v * 13) % 60, 0, 0);
      var pt = d.patients[v % d.patients.length];
      var doc = docs[v % docs.length];
      var s = srv[v % srv.length];
      var vis = {
        id: uid('v'), no: 'V-' + (d.counters.visit++), patientId: pt.id, doctorId: doc.id, appointmentId: null,
        date: vd.toISOString(), complaint: complaints[v % complaints.length], diagnosis: diags[v % diags.length],
        treatment: treats[v % treats.length], rx: v % 3 === 0 ? [{ med: 'أوجمنتين 1 جم', dose: 'قرص كل 12 ساعة', dur: '7 أيام' }, { med: 'باراسيتامول 500', dose: 'قرص عند اللزوم', dur: '5 أيام' }] : [{ med: 'باراسيتامول 500', dose: 'قرص عند اللزوم', dur: '3 أيام' }],
        fee: s.price, paid: true, serviceId: s.id, nextVisit: null
      };
      d.visits.push(vis);
      d.invoices.push({ id: uid('i'), no: 'INV-' + (d.counters.invoice++), patientId: pt.id, visitId: vis.id, date: vis.date, total: s.price, paid: true, pay: (v % 5 === 0 ? 'card' : (v % 7 === 0 ? 'wallet' : 'cash')) });
      d.appointments.push({ id: uid('ap'), patientId: pt.id, doctorId: doc.id, serviceId: s.id, date: vd.toISOString(), time: String(16 + (v % 5)) + ':' + String((v * 13) % 60).padStart(2, '0'), status: 'done', notes: '', visitId: vis.id });
    }
    // مواعيد النهاردة
    var todayTimes = ['16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'];
    var sts = ['done', 'done', 'in', 'arrived', 'booked', 'booked', 'booked'];
    var todayAppts = [];
    todayTimes.forEach(function (t, i) {
      var pt = d.patients[(i + 3) % d.patients.length];
      var ap = {
        id: uid('ap'), patientId: pt.id, doctorId: docs[i % 2].id, serviceId: srv[i % srv.length].id,
        date: new Date().toISOString(), time: t, status: sts[i], notes: '', visitId: null
      };
      d.appointments.push(ap); todayAppts.push(ap);
    });
    // مواعيد الأيام الجاية (عشان التقويم والتذكير يبان فيهم شغل)
    for (var dd = 1; dd <= 4; dd++) {
      var dayD = new Date(); dayD.setDate(dayD.getDate() + dd); dayD.setHours(12, 0, 0, 0);
      ['16:00', '17:00', '18:30'].forEach(function (t2, i2) {
        var ix2 = (dd * 3 + i2) % d.patients.length; if (ix2 < 2) ix2 += 2;
        var pt2 = d.patients[ix2];
        d.appointments.push({
          id: uid('ap'), patientId: pt2.id, doctorId: docs[(dd + i2) % docs.length].id,
          serviceId: srv[(dd + i2) % srv.length].id, date: dayD.toISOString(), time: t2,
          status: 'booked', notes: '', visitId: null
        });
      });
    }
    // كشفين خلصوا النهاردة عشان الأرقام تبان
    todayAppts.slice(0, 2).forEach(function (ap, i) {
      var svc = d.services.filter(function (x) { return x.id === ap.serviceId; })[0] || srv[0];
      var vis = {
        id: uid('v'), no: 'V-' + (d.counters.visit++), patientId: ap.patientId, doctorId: ap.doctorId,
        appointmentId: ap.id, date: (function () { var dd2 = new Date(); var hm = String(ap.time || '16:30').split(':'); dd2.setHours(Number(hm[0]) || 16, Number(hm[1]) || 30, 0, 0); return dd2.toISOString(); })(),
        complaint: i === 0 ? 'ألم في الضرس السفلي من يومين' : 'حكة جلدية في الذراع',
        diagnosis: i === 0 ? 'تسوس متوسط في الضرس الثاني' : 'التهاب جلدي تحسسي',
        treatment: i === 0 ? 'حشو كومبوزيت + مسكن' : 'كريم موضعي + مضاد هيستامين',
        rx: [{ med: i === 0 ? 'بروفين 400' : 'زيرتك 10', dose: 'قرص كل 12 ساعة', dur: '5 أيام' }],
        fee: svc.price, paid: true, serviceId: svc.id, nextVisit: null
      };
      d.visits.push(vis);
      d.invoices.push({ id: uid('i'), no: 'INV-' + (d.counters.invoice++), patientId: ap.patientId, visitId: vis.id, date: vis.date, total: svc.price, paid: true });
      ap.visitId = vis.id;
    });
    // مواعيد الأيام الجاية
    for (var f = 1; f <= 5; f++) {
      var fd = new Date(); fd.setDate(fd.getDate() + f);
      d.appointments.push({
        id: uid('ap'), patientId: d.patients[(f * 2) % d.patients.length].id, doctorId: docs[f % docs.length].id,
        serviceId: srv[f % srv.length].id, date: fd.toISOString(), time: ['16:00', '17:00', '18:00'][f % 3], status: 'booked', notes: '', visitId: null
      });
    }
    // زيارات قديمة (عشان إعادة استدعاء المرضى يبان فيها شغل)
    [0, 1].forEach(function (pi, i3) {
      var od = new Date(); od.setDate(od.getDate() - (i3 === 0 ? 135 : 205)); od.setHours(17, 0, 0, 0);
      var op = d.patients[pi];
      var odoc = docs[i3 % docs.length];
      var osrv = srv[(i3 + 2) % srv.length];
      var ovis = {
        id: uid('v'), no: 'V-' + (d.counters.visit++), patientId: op.id, doctorId: odoc.id, appointmentId: null,
        date: od.toISOString(), complaint: 'متابعة دورية', diagnosis: i3 === 0 ? 'تسوس سطحي في سن أمامي' : 'جفاف جلدي',
        treatment: i3 === 0 ? 'تنظيف وتلميع' : 'مرطب طبي', rx: [], fee: osrv.price, paid: true, serviceId: osrv.id, nextVisit: null
      };
      d.visits.push(ovis);
      d.invoices.push({ id: uid('i'), no: 'INV-' + (d.counters.invoice++), patientId: op.id, visitId: ovis.id, date: ovis.date, total: osrv.price, paid: true, pay: 'cash' });
    });
    return d;
  }

  /* ---------- أدوات مساعدة ---------- */
  function pat(id) { return db.patients.filter(function (p) { return p.id === id; })[0] || { name: '—', no: '—' }; }
  function doc(id) { return db.doctors.filter(function (d) { return d.id === id; })[0] || { name: '—' }; }
  function srv(id) { return db.services.filter(function (s) { return s.id === id; })[0] || { name: '—', price: 0 }; }
  function apptsOf(day) { return db.appointments.filter(function (a) { return dayKey(a.date) === day; }); }
  function myAppts(list) { return user.role === 'doctor' ? list.filter(function (a) { return a.doctorId === user.doctorId; }) : list; }
  function visitsOf(pid) { return db.visits.filter(function (v) { return v.patientId === pid; }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); }); }

  /* ---------- مودال ---------- */
  function modal(o) {
    closeModal();
    var ov = document.createElement('div'); ov.className = 'ov';
    ov.innerHTML = '<div class="dlg ' + (o.wide ? 'wide' : '') + '" role="dialog" aria-modal="true">' +
      '<div class="dlg-h"><b>' + esc(o.title) + '</b><button type="button" data-close aria-label="إغلاق">✕</button></div>' +
      '<div class="dlg-b">' + o.body + '</div>' + (o.footer ? '<div class="dlg-f">' + o.footer + '</div>' : '') + '</div>';
    $('#modalRoot').appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.hasAttribute('data-close')) closeModal(); });
    document.addEventListener('keydown', escClose);
    if (o.onOpen) o.onOpen(ov);
    return ov;
  }
  function escClose(e) { if (e.key === 'Escape') closeModal(); }
  function closeModal() { $('#modalRoot').innerHTML = ''; document.removeEventListener('keydown', escClose); }
  function pageHead(t, s, acts) { return '<div class="page-h"><div class="ttl"><h1>' + t + '</h1><p>' + s + '</p></div><div class="acts">' + (acts || '') + '</div></div>'; }
  function kpi(label, val, sub, hl) { return '<div class="kpi' + (hl ? ' hl' : '') + '"><span>' + label + '</span><b>' + val + '</b><small>' + sub + '</small></div>'; }

  /* ===================== الدخول ===================== */
  var NAV = {
    admin: [['dash', 'لوحة اليوم'], ['calendar', 'تقويم المواعيد'], ['appointments', 'المواعيد'], ['patients', 'المرضى'], ['invoices', 'الفواتير'], ['reminders', 'تذكير المرضى'], ['dayclose', 'تقفيل اليوم'], ['staff', 'الأطباء والخدمات'], ['reports', 'التقارير']],
    reception: [['dash', 'لوحة اليوم'], ['calendar', 'تقويم المواعيد'], ['appointments', 'المواعيد'], ['patients', 'المرضى'], ['invoices', 'الفواتير'], ['reminders', 'تذكير المرضى'], ['dayclose', 'تقفيل اليوم']],
    doctor: [['dash', 'لوحة اليوم'], ['calendar', 'تقويمي'], ['appointments', 'مواعيدي'], ['patients', 'المرضى'], ['reminders', 'تذكير المرضى'], ['reports', 'تقاريري']]
  };
  var ICONS = {
    dash: '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 8h6V4h-6z"/>',
    appointments: '<path d="M4 6h16v14H4z"/><path d="M8 3v5M16 3v5M4 11h16"/>',
    patients: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 11a3 3 0 100-6"/><path d="M17.5 14.2c2 .6 3.5 2.3 3.5 4.8"/>',
    invoices: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
    staff: '<circle cx="12" cy="7" r="3"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/>',
    reports: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 19v-6M12 19V9M16 19v-9M20 19v-4"/>',
    calendar: '<path d="M4 6h16v14H4z"/><path d="M8 3v5M16 3v5M4 11h16"/><path d="M9 15h2v2H9z"/>',
    reminders: '<path d="M18 8a6 6 0 10-12 0c0 6-3 7-3 7h18s-3-1-3-7"/><path d="M10.5 20a2 2 0 003 0"/>',
    dayclose: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'
  };

  /* ===================== تقويم المواعيد ===================== */
  var calStart = null;
  var CAL_HOURS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  function weekStartOf(d) {
    var x = new Date(d);
    x.setHours(0, 0, 0, 0);
    x.setDate(x.getDate() - ((x.getDay() + 1) % 7));
    return x;
  }
  function calHTML() {
    if (!calStart) calStart = weekStartOf(new Date());
    var days = [];
    for (var i = 0; i < 7; i++) { var d = new Date(calStart); d.setDate(d.getDate() + i); days.push(d); }
    var head = pageHead('تقويم المواعيد', 'أسبوع كامل في شاشة واحدة. دوس على أي خانة فاضية تحجز فيها، أو على اسم مريض تفتح ملفه.',
      '<button class="btn ghost sm" type="button" id="calPrev">الأسبوع اللي فات</button>' +
      '<button class="btn ghost sm" type="button" id="calToday">الأسبوع ده</button>' +
      '<button class="btn ghost sm" type="button" id="calNext">الأسبوع الجاي</button>' +
      '<button class="btn sm" type="button" id="calAdd">+ حجز موعد</button>');
    var grid = '<div class="calwrap"><div class="cal">';
    grid += '<div class="calh">الساعة</div>';
    days.forEach(function (d) {
      var isToday = dayKey(d) === todayKey();
      grid += '<div class="calh' + (isToday ? ' today' : '') + '">' + DAYS[d.getDay()] + '<span>' + d.getDate() + ' ' + MON[d.getMonth()] + '</span></div>';
    });
    CAL_HOURS.forEach(function (h) {
      grid += '<div class="calt">' + (h > 12 ? (h - 12) + ' م' : (h === 12 ? '12 م' : h + ' ص')) + '</div>';
      days.forEach(function (d) {
        var key = dayKey(d);
        var list = myAppts(apptsOf(key)).filter(function (a) {
          return Number(String(a.time).split(':')[0]) === h && a.status !== 'cancelled';
        }).sort(function (a, b) { return a.time.localeCompare(b.time); });
        grid += '<div class="calc' + (key === todayKey() ? ' today' : '') + '">' +
          (list.length ? list.map(function (a) {
            var p = pat(a.patientId);
            return '<a class="chip s-' + a.status + '" href="#" data-file="' + p.id + '" title="' + esc(p.name) + ' — ' + STATUS[a.status] + '">' +
              '<b>' + esc(a.time) + '</b> ' + esc(p.name.split(' ')[0]) + ' ' + esc((p.name.split(' ')[1] || '')) + '</a>';
          }).join('') : '<button class="cellbtn" type="button" data-book="' + key + '|' + h + '">+</button>') +
          '</div>';
      });
    });
    grid += '</div></div>';
    var legend = '<div class="callegend">' + Object.keys(STATUS).map(function (k) {
      return '<span><i class="dot s-' + k + '"></i>' + STATUS[k] + '</span>';
    }).join('') + '</div>';
    return head + '<div class="card">' + grid + legend + '</div>';
  }
  function wireCalendar() {
    $('#calPrev').addEventListener('click', function () { calStart.setDate(calStart.getDate() - 7); render(); });
    $('#calNext').addEventListener('click', function () { calStart.setDate(calStart.getDate() + 7); render(); });
    $('#calToday').addEventListener('click', function () { calStart = weekStartOf(new Date()); render(); });
    $('#calAdd').addEventListener('click', function () { apptForm(); });
    $('#view').addEventListener('click', function (e) {
      var b = e.target.closest('[data-book]');
      if (b) {
        var parts = b.dataset.book.split('|');
        apptForm({ date: parts[0], time: String(parts[1]).padStart(2, '0') + ':00' });
        return;
      }
      var f = e.target.closest('[data-file]');
      if (f) { e.preventDefault(); curPatient = f.dataset.file; view = 'patient'; render(); window.scrollTo(0, 0); }
    });
  }

  /* ===================== تذكير المرضى ===================== */
  function waLink(phone, text) {
    var p = String(phone || '').replace(/[^0-9]/g, '');
    if (p.indexOf('0') === 0) p = '20' + p.slice(1);
    return 'https://wa.me/' + p + '?text=' + encodeURIComponent(text);
  }
  function remindText(p, a) {
    return 'أهلاً ' + p.name + '، بنفكرك بموعدك في ' + db.clinic + ' يوم ' + fmtDay(a.date) + ' الساعة ' + a.time +
      ' مع ' + doc(a.doctorId).name + '. لو محتاج تغيّر الموعد كلمنا.';
  }
  function recallText(p, v) {
    return 'أهلاً ' + p.name + '، بقالك فترة من آخر زيارة في ' + db.clinic + ' (' + fmtDate(v.date) + '). لو حابب تحجز متابعة، ابعتلنا هنا وهنحجزلك.';
  }
  function remindersHTML() {
    var tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    var tKey = dayKey(tomorrow);
    var list = myAppts(apptsOf(tKey)).filter(function (a) { return a.status !== 'cancelled'; }).sort(function (a, b) { return a.time.localeCompare(b.time); });
    var recall = [];
    db.patients.forEach(function (p) {
      var vs = visitsOf(p.id);
      if (!vs.length) return;
      var last = vs[0];
      var days = Math.floor((new Date() - new Date(last.date)) / 86400000);
      if (days < 90) return;
      var upcoming = db.appointments.some(function (a) {
        return a.patientId === p.id && new Date(a.date) >= new Date() && (a.status === 'booked' || a.status === 'arrived');
      });
      if (upcoming) return;
      recall.push({ p: p, v: last, days: days });
    });
    recall.sort(function (a, b) { return b.days - a.days; });
    return pageHead('تذكير المرضى', 'بكره مين عنده موعد، ومين بقاله فترة مجاش — والرسالة جاهزة تتبعت واتساب بضغطة.',
      '<span class="badge mute">' + fmtDay(tomorrow.toISOString()) + '</span>') +
      '<div class="card"><h3>مواعيد بكره (' + list.length + ')</h3><div class="tw"><table><thead><tr><th>الساعة</th><th>المريض</th><th>التليفون</th><th>الدكتور</th><th>الخدمة</th><th></th></tr></thead><tbody>' +
      (list.length ? list.map(function (a) {
        var p = pat(a.patientId);
        return '<tr><td><b>' + esc(a.time) + '</b></td><td><b>' + esc(p.name) + '</b></td><td dir="ltr">' + esc(p.phone || '—') + '</td>' +
          '<td>' + esc(doc(a.doctorId).name) + '</td><td>' + esc(srv(a.serviceId).name) + '</td>' +
          '<td class="num" style="white-space:nowrap"><a class="btn ghost sm" href="' + waLink(p.phone, remindText(p, a)) + '" target="_blank" rel="noopener">واتساب</a>' +
          '<button class="btn ghost sm" type="button" data-copy="' + esc(remindText(p, a)) + '">نسخ</button></td></tr>';
      }).join('') : '<tr><td colspan="6"><div class="empty">مفيش مواعيد محجوزة بكره</div></td></tr>') +
      '</tbody></table></div></div>' +
      '<div class="card" style="margin-top:16px"><h3>إعادة استدعاء — بقالهم أكتر من 90 يوم</h3><div class="tw"><table><thead><tr><th>المريض</th><th>التليفون</th><th>آخر زيارة</th><th class="num">عدد الأيام</th><th>آخر تشخيص</th><th></th></tr></thead><tbody>' +
      (recall.length ? recall.slice(0, 25).map(function (r) {
        return '<tr><td><b>' + esc(r.p.name) + '</b><br><span class="mini">' + esc(r.p.no) + '</span></td><td dir="ltr">' + esc(r.p.phone || '—') + '</td>' +
          '<td>' + fmtDate(r.v.date) + '</td><td class="num">' + r.days + '</td><td>' + esc(r.v.diagnosis || '—') + '</td>' +
          '<td class="num" style="white-space:nowrap"><a class="btn ghost sm" href="' + waLink(r.p.phone, recallText(r.p, r.v)) + '" target="_blank" rel="noopener">واتساب</a>' +
          '<button class="btn ghost sm" type="button" data-copy="' + esc(recallText(r.p, r.v)) + '">نسخ</button></td></tr>';
      }).join('') : '<tr><td colspan="6"><div class="empty">مفيش مرضى محتاجين استدعاء</div></td></tr>') +
      '</tbody></table></div><div class="hint" style="margin-top:10px">الرسالة بتتفتح في واتساب وانت اللي بتبعت — السيستم مابيبعتش حاجة لوحده.</div></div>';
  }
  function wireReminders() {
    $('#view').addEventListener('click', function (e) {
      var c = e.target.closest('[data-copy]');
      if (!c) return;
      var txt = c.dataset.copy;
      function done() { toast('الرسالة اتنسخت'); }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(done, function () { fallback(); }); }
      else fallback();
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = txt; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) { toast('مش قادر أنسخ', 'err'); }
        ta.remove();
      }
    });
  }

  /* ===================== تقفيل اليوم ===================== */
  function dayTotals(key) {
    var invs = db.invoices.filter(function (i) { return dayKey(i.date) === key; });
    var byPay = { cash: 0, card: 0, wallet: 0 };
    invs.forEach(function (i) { byPay[i.pay || 'cash'] = (byPay[i.pay || 'cash'] || 0) + (i.total || 0); });
    var visits = db.visits.filter(function (v) { return dayKey(v.date) === key; });
    return { invs: invs, visits: visits, byPay: byPay, total: round2c(sum(invs, function (i) { return i.total || 0; })) };
  }
  function round2c(n) { return Math.round((Number(n) || 0) * 100) / 100; }
  function daycloseHTML() {
    var key = todayKey();
    var t = dayTotals(key);
    var close = (db.closes || []).filter(function (c) { return c.day === key; })[0];
    var hist = (db.closes || []).slice().sort(function (a, b) { return (b.day || '').localeCompare(a.day || ''); });
    var body;
    if (close) {
      body = '<div class="kpis">' +
        kpi('كشوف اليوم', num(t.visits.length), 'مريض دخل الكشف') +
        kpi('إيراد اليوم', money(t.total), t.invs.length + ' فاتورة') +
        kpi('المعدود في الدرج', money(close.counted), 'اتقفل ' + close.at.slice(11, 16)) +
        kpi('الفرق', money(round2c(close.counted - close.expected)), Math.abs(close.counted - close.expected) < 0.5 ? 'مطابق' : 'عجز أو زيادة') +
        '</div><div class="card"><h3>اليوم اتقفل</h3><p style="color:var(--ink2)">تم تقفيل يوم ' + key + ' على ' + money(close.counted) + ' كاش في الدرج.</p>' +
        '<button class="btn ghost" type="button" id="closeReopen">إلغاء التقفيل</button></div>';
    } else {
      body = '<div class="kpis">' +
        kpi('كشوف اليوم', num(t.visits.length), 'مريض دخل الكشف') +
        kpi('إيراد اليوم', money(t.total), t.invs.length + ' فاتورة', true) +
        kpi('كاش', money(t.byPay.cash || 0), 'المتوقع في الدرج') +
        kpi('كارت ومحفظة', money(round2c((t.byPay.card || 0) + (t.byPay.wallet || 0))), 'على الحساب البنكي') +
        '</div>' +
        '<div class="two"><div class="card"><h3>فواتير النهاردة</h3><div class="tw"><table><thead><tr><th>الفاتورة</th><th>المريض</th><th>الوقت</th><th>الدفع</th><th class="num">المبلغ</th></tr></thead><tbody>' +
        (t.invs.length ? t.invs.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).map(function (i) {
          return '<tr><td><b>' + esc(i.no) + '</b></td><td>' + esc(pat(i.patientId).name) + '</td><td>' + new Date(i.date).toTimeString().slice(0, 5) + '</td>' +
            '<td><span class="badge mute">' + ({ cash: 'كاش', card: 'كارت', wallet: 'محفظة' }[i.pay || 'cash']) + '</span></td>' +
            '<td class="num"><b>' + money(i.total) + '</b></td></tr>';
        }).join('') : '<tr><td colspan="5"><div class="empty">مفيش فواتير النهاردة</div></td></tr>') +
        '</tbody></table></div></div>' +
        '<div class="card"><h3>تقفيل الخزنة</h3>' +
        '<div class="field"><label for="dcOpen">كاش بداية اليوم في الدرج</label><input id="dcOpen" type="number" min="0" step="0.01" value="0"></div>' +
        '<div class="field"><label for="dcCount">الكاش اللي عدته دلوقتي</label><input id="dcCount" type="number" min="0" step="0.01" value="' + round2c(t.byPay.cash || 0) + '"></div>' +
        '<div class="hint">المتوقع في الدرج = كاش بداية اليوم + مبيعات الكاش (' + money(t.byPay.cash || 0) + ').</div>' +
        '<button class="btn" type="button" id="dcClose" style="margin-top:12px">اقفل اليوم</button></div></div>';
    }
    return pageHead('تقفيل اليوم', 'حساب اليوم كله: كام مريض، كام فاتورة، والكاش اللي في الدرج في الآخر.',
      '<span class="badge mute">' + fmtDay(new Date().toISOString()) + '</span>') + body +
      '<div class="card" style="margin-top:16px"><h3>أيام اتقفلت</h3><div class="tw"><table><thead><tr><th>اليوم</th><th class="num">كشوف</th><th class="num">إيراد</th><th class="num">المتوقع</th><th class="num">المعدود</th><th class="num">الفرق</th></tr></thead><tbody>' +
      (hist.length ? hist.map(function (c) {
        var diff = round2c((c.counted || 0) - (c.expected || 0));
        return '<tr><td><b>' + esc(c.day) + '</b></td><td class="num">' + (c.visits || 0) + '</td><td class="num">' + money(c.total) + '</td>' +
          '<td class="num">' + money(c.expected) + '</td><td class="num">' + money(c.counted) + '</td>' +
          '<td class="num"><b>' + (diff > 0 ? '+' : '') + money(diff) + '</b></td></tr>';
      }).join('') : '<tr><td colspan="6"><div class="empty">مفيش أيام مقفولة لسه</div></td></tr>') +
      '</tbody></table></div></div>';
  }
  function wireDayclose() {
    var key = todayKey();
    var close = (db.closes || []).filter(function (c) { return c.day === key; })[0];
    if (close) {
      $('#closeReopen').addEventListener('click', function () {
        if (!confirm('تلغي تقفيل اليوم؟')) return;
        db.closes = db.closes.filter(function (c) { return c.id !== close.id; });
        save(); render(); toast('اتلغى التقفيل');
      });
      return;
    }
    $('#dcClose').addEventListener('click', function () {
      var t = dayTotals(key);
      var open = Number($('#dcOpen').value) || 0;
      var counted = Number($('#dcCount').value) || 0;
      var expected = round2c(open + (t.byPay.cash || 0));
      if (!confirm('تقفل يوم ' + key + '؟\nالمتوقع في الدرج ' + num(Math.round(expected)) + ' والمعدود ' + num(counted))) return;
      db.closes = db.closes || [];
      db.closes.push({ id: uid('cl'), day: key, at: new Date().toISOString(), open: open, total: t.total, visits: t.visits.length, expected: expected, counted: counted });
      save(); render(); toast('تم تقفيل اليوم');
    });
  }

  function renderLogin(msg) {
    $('#appRoot').hidden = true;
    $('#loginRoot').innerHTML =
      '<div class="login"><div class="panel"><div>' +
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:26px"><span class="mark" style="background:#fff;color:var(--navy)">س</span><b style="font-size:17px">سهلي كلينك</b></div>' +
      '<h1>سيستم إدارة عيادة كامل<br>من أول حجز الموعد لحد ملف المريض</h1>' +
      '<p>مواعيد، استقبال، كشف، روشتة، فواتير وتقارير — كل ده في مكان واحد وبصلاحيات لكل دور.</p>' +
      '<ul>' +
      '<li><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg><span><b>استقبال:</b> يحجز ويستقبل ويحصّل</span></li>' +
      '<li><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg><span><b>دكتور:</b> يشوف طابور النهاردة ويكتب الكشف والروشتة</span></li>' +
      '<li><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg><span><b>مدير:</b> كل حاجة + الأطباء والخدمات والتقارير</span></li>' +
      '</ul></div><p style="font-size:12px;color:#8fb9ee">نسخة تجريبية — البيانات في المتصفح، من غير سيرفر</p></div>' +
      '<div class="formwrap"><div class="card"><h2>تسجيل الدخول</h2><p class="sub">اختار دور وجرّب على طول، أو اكتب بيانات الدخول.</p>' +
      (msg ? '<div class="err">' + esc(msg) + '</div>' : '') +
      '<div class="err" style="background:#FFF4E0;color:#8a4b00">ده عرض تجريبي بس: البيانات اللي جوه وهمية، والحسابات اللي تحت للتجربة فقط، وأي حاجة تكتبها بتتحفظ في المتصفح ده لوحده. متسجّلش بيانات مرضى حقيقيين.</div>' +
      '<div class="rolecards">' +
      '<button class="rolecard" type="button" data-quick="admin"><span class="ic"><svg viewBox="0 0 24 24">' + ICONS.staff + '</svg></span><span><b>مدير النظام</b><span>admin / admin123</span></span><span class="go">دخول سريع ←</span></button>' +
      '<button class="rolecard" type="button" data-quick="reception"><span class="ic"><svg viewBox="0 0 24 24">' + ICONS.appointments + '</svg></span><span><b>استقبال</b><span>reception / 1234</span></span><span class="go">دخول سريع ←</span></button>' +
      '<button class="rolecard" type="button" data-quick="doctor"><span class="ic"><svg viewBox="0 0 24 24">' + ICONS.patients + '</svg></span><span><b>دكتور</b><span>dr.ahmed / 1234</span></span><span class="go">دخول سريع ←</span></button>' +
      '</div>' +
      '<div class="field"><label for="lu">اسم المستخدم</label><input id="lu" autocomplete="username" value="reception"></div>' +
      '<div class="field"><label for="lp">كلمة المرور</label><input id="lp" type="password" autocomplete="current-password" value="1234"></div>' +
      '<button class="btn" id="lbtn" type="button" style="width:100%;min-height:48px">دخول</button>' +
      '<p class="hint" style="text-align:center;margin-top:12px">بيانات تجريبية — تقدر تدخل بأي دور من التلاتة</p>' +
      '</div></div></div>';

    $('#loginRoot').addEventListener('click', function (e) {
      var q = e.target.closest('[data-quick]');
      if (q) { doLogin(q.dataset.quick === 'doctor' ? 'dr.ahmed' : q.dataset.quick, q.dataset.quick === 'admin' ? 'admin123' : '1234'); }
    });
    $('#lbtn').addEventListener('click', function () { doLogin($('#lu').value.trim(), $('#lp').value); });
    $('#lp').addEventListener('keydown', function (e) { if (e.key === 'Enter') doLogin($('#lu').value.trim(), $('#lp').value); });
  }

  function doLogin(u, p) {
    var found = db.users.filter(function (x) { return x.u === u && x.p === p; })[0];
    if (!found) { renderLogin('اسم المستخدم أو كلمة المرور غلط'); return; }
    user = found;
    try { sessionStorage.setItem(SES, u); } catch (e) {}
    startApp();
  }
  function startApp() {
    $('#loginRoot').innerHTML = '';
    $('#appRoot').hidden = false;
    $('#who').innerHTML = esc(user.name) + ' <i>— ' + ({ admin: 'مدير', reception: 'استقبال', doctor: 'دكتور' }[user.role]) + '</i>';
    var nav = NAV[user.role] || NAV.reception;
    if (!nav.filter(function (n) { return n[0] === view; }).length) view = 'dash';
    $('#nav').innerHTML = nav.map(function (n) {
      return '<button class="navitem' + (n[0] === view ? ' on' : '') + '" data-view="' + n[0] + '" type="button">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n[0]] + '</svg>' + n[1] + '</button>';
    }).join('');
    render();
  }

  function render() {
    $$('#nav .navitem').forEach(function (b) { b.classList.toggle('on', b.dataset.view === view); });
    var v = $('#view');
    if (view === 'dash') v.innerHTML = dashHTML(), wireDash();
    else if (view === 'appointments') v.innerHTML = apptsHTML(), wireAppts();
    else if (view === 'calendar') v.innerHTML = calHTML(), wireCalendar();
    else if (view === 'reminders') v.innerHTML = remindersHTML(), wireReminders();
    else if (view === 'dayclose') v.innerHTML = daycloseHTML(), wireDayclose();
    else if (view === 'patients') v.innerHTML = patientsHTML(), wirePatients();
    else if (view === 'patient') v.innerHTML = patientFileHTML(), wirePatientFile();
    else if (view === 'invoices') v.innerHTML = invoicesHTML(), wireInvoices();
    else if (view === 'staff') v.innerHTML = staffHTML(), wireStaff();
    else if (view === 'reports') v.innerHTML = reportsHTML(), wireReports();
  }

  /* ===================== لوحة اليوم ===================== */
  function dashHTML() {
    var today = todayKey();
    var list = myAppts(apptsOf(today)).sort(function (a, b) { return a.time.localeCompare(b.time); });
    var waiting = list.filter(function (a) { return a.status === 'arrived' || a.status === 'in'; });
    var done = list.filter(function (a) { return a.status === 'done'; });
    var todaysVisits = db.visits.filter(function (v) { return dayKey(v.date) === today && (user.role !== 'doctor' || v.doctorId === user.doctorId); });
    var rev = sum(todaysVisits, function (v) { return v.fee; });
    var newPatients = db.patients.filter(function (p) { return dayKey(p.createdAt) === today; }).length;
    var up = db.appointments.filter(function (a) { return dayKey(a.date) > today; }).sort(function (a, b) { return new Date(a.date) - new Date(b.date); }).slice(0, 5);

    return pageHead('لوحة اليوم', fmtDay(new Date().toISOString()) + ' — ' + esc(db.clinic),
      '<button class="btn sm" type="button" id="dNewAppt">+ حجز موعد</button><button class="btn ghost sm" type="button" id="dNewPat">+ مريض جديد</button>') +
      '<div class="kpis">' +
      kpi('مواعيد النهاردة', num(list.length), waiting.length + ' في الانتظار', true) +
      kpi('كشوفات النهاردة', num(todaysVisits.length), done.length + ' موعد خلص من ' + list.length) +
      kpi('إيراد النهاردة', money(rev), 'من الكشوفات') +
      kpi('مرضى جدد', num(newPatients), 'إجمالي ' + db.patients.length + ' مريض') +
      '</div>' +
      '<div class="two"><div class="card"><h3>طابور النهاردة <a href="#" class="badge" data-go="appointments">كل المواعيد</a></h3>' +
      '<div class="queue">' + (list.length ? list.map(function (a) {
        var p = pat(a.patientId);
        return '<div class="qcard' + (a.status === 'done' || a.status === 'cancelled' ? ' done' : '') + '">' +
          '<div class="tm">' + esc(a.time) + '<small>' + esc(srv(a.serviceId).name) + '</small></div>' +
          '<div><div class="nm">' + esc(p.name) + ' <span class="badge ' + STBADGE[a.status] + '">' + STATUS[a.status] + '</span></div>' +
          '<div class="mt">' + esc(doc(a.doctorId).name) + ' — ' + esc(p.no) + (p.phone ? ' — ' + esc(p.phone) : '') + '</div></div>' +
          '<div class="acts">' + apptActions(a) + '</div></div>';
      }).join('') : '<div class="empty">مفيش مواعيد النهاردة. اضغط "حجز موعد" وابدأ.</div>') + '</div></div>' +
      '<div class="card"><h3>المواعيد الجاية</h3>' +
      (up.length ? up.map(function (a) {
        return '<div class="dl"><span>' + fmtDate(a.date) + ' — ' + esc(a.time) + '<br><span class="mini">' + esc(pat(a.patientId).name) + ' — ' + esc(doc(a.doctorId).name) + '</span></span><b>' + esc(srv(a.serviceId).name) + '</b></div>';
      }).join('') : '<div class="empty">مفيش مواعيد قادمة</div>') +
      '</div></div>';
  }
  function apptActions(a) {
    var b = [];
    if (a.status === 'booked') b.push('<button class="btn sm" type="button" data-arrive="' + a.id + '">وصول</button>');
    if (a.status === 'arrived' || a.status === 'in') b.push('<button class="btn sm" type="button" data-visit="' + a.id + '">' + (a.status === 'in' ? 'استكمال الكشف' : 'بدء الكشف') + '</button>');
    if (a.status === 'booked' || a.status === 'arrived') b.push('<button class="btn ghost sm" type="button" data-cancel="' + a.id + '">إلغاء</button>');
    b.push('<button class="btn ghost sm" type="button" data-file="' + a.patientId + '">الملف</button>');
    return b.join(' ');
  }
  function wireDash() {
    $$('#view [data-go]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); view = b.dataset.go; render(); window.scrollTo(0, 0); }); });
    $('#dNewAppt').addEventListener('click', function () { apptForm(); });
    $('#dNewPat').addEventListener('click', function () { patientForm(); });
  }
  function setStatus(id, st) {
    var a = db.appointments.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    a.status = st; save(); render(); toast('الموعد بقى: ' + STATUS[st]);
  }

  /* ===================== المواعيد ===================== */
  var apptDate = todayKey(), apptDoc = '', apptSt = '';
  function apptsHTML() {
    return pageHead(user.role === 'doctor' ? 'مواعيدي' : 'المواعيد', 'اختار اليوم وشوف الحجز، وسجّل وصول المريض وابدأ الكشف.',
      '<button class="btn sm" type="button" id="apAdd">+ حجز موعد</button>') +
      '<div class="card"><div class="searchrow">' +
      '<input id="apDate" type="date" value="' + apptDate + '" style="max-width:190px" aria-label="اليوم">' +
      '<select id="apDoc" style="max-width:220px"><option value="">كل الأطباء</option>' +
      db.doctors.map(function (d) { return '<option value="' + d.id + '"' + (d.id === apptDoc ? ' selected' : '') + '>' + esc(d.name) + '</option>'; }).join('') + '</select>' +
      '<select id="apSt" style="max-width:190px"><option value="">كل الحالات</option>' +
      Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (k === apptSt ? ' selected' : '') + '>' + STATUS[k] + '</option>'; }).join('') + '</select>' +
      '</div><div id="apList"></div></div>';
  }
  function drawAppts() {
    var list = myAppts(apptsOf(apptDate)).filter(function (a) {
      return (!apptDoc || a.doctorId === apptDoc) && (!apptSt || a.status === apptSt);
    }).sort(function (a, b) { return a.time.localeCompare(b.time); });
    $('#apList').innerHTML = '<div class="tw"><table><thead><tr><th>الساعة</th><th>المريض</th><th>الدكتور</th><th>الخدمة</th><th class="num">السعر</th><th>الحالة</th><th></th></tr></thead><tbody>' +
      (list.length ? list.map(function (a) {
        var p = pat(a.patientId);
        return '<tr><td><b>' + esc(a.time) + '</b></td><td><a href="#" data-file="' + p.id + '"><b>' + esc(p.name) + '</b></a><br><span class="mini">' + esc(p.no) + ' — ' + esc(p.phone || '') + '</span></td>' +
          '<td>' + esc(doc(a.doctorId).name) + '</td><td>' + esc(srv(a.serviceId).name) + '</td>' +
          '<td class="num">' + money(srv(a.serviceId).price) + '</td>' +
          '<td><span class="badge ' + STBADGE[a.status] + '">' + STATUS[a.status] + '</span></td>' +
          '<td class="num" style="white-space:nowrap">' + apptActions(a) + '</td></tr>';
      }).join('') : '<tr><td colspan="7"><div class="empty">مفيش مواعيد في اليوم ده</div></td></tr>') + '</tbody></table></div>';
  }
  function wireAppts() {
    drawAppts();
    $('#apDate').addEventListener('change', function (e) { apptDate = e.target.value; drawAppts(); });
    $('#apDoc').addEventListener('change', function (e) { apptDoc = e.target.value; drawAppts(); });
    $('#apSt').addEventListener('change', function (e) { apptSt = e.target.value; drawAppts(); });
    $('#apAdd').addEventListener('click', function () { apptForm(); });
  }
  function apptForm(pre) {
    var opts = db.patients.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).map(function (p) {
      return '<option value="' + p.id + '">' + esc(p.name) + ' — ' + esc(p.no) + '</option>';
    }).join('');
    modal({
      title: 'حجز موعد',
      body: '<div class="field"><label for="bPat">المريض</label><select id="bPat">' + opts + '</select></div>' +
        '<div class="f2"><div class="field"><label for="bDoc">الدكتور</label><select id="bDoc">' +
        db.doctors.map(function (d) { return '<option value="' + d.id + '"' + (user.doctorId === d.id ? ' selected' : '') + '>' + esc(d.name) + ' — ' + esc(d.spec) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="bSrv">الخدمة</label><select id="bSrv">' +
        db.services.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + ' — ' + money(s.price) + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="f2"><div class="field"><label for="bDate">التاريخ</label><input id="bDate" type="date" value="' + ((pre && pre.date) || todayKey()) + '"></div>' +
        '<div class="field"><label for="bTime">الساعة</label><input id="bTime" type="time" value="' + ((pre && pre.time) || '17:00') + '"></div></div>' +
        '<div class="field"><label for="bNote">ملاحظات (اختياري)</label><input id="bNote" placeholder="مثال: مريض بيكره الحقن"></div>',
      footer: '<button class="btn" type="button" id="bSave">حفظ الحجز</button><button class="btn ghost" type="button" data-close>إلغاء</button>',
      onOpen: function (ov) {
        $('#bSave', ov).addEventListener('click', function () {
          var date = $('#bDate', ov).value, time = $('#bTime', ov).value;
          if (!date || !time) { toast('اختار التاريخ والساعة', 'err'); return; }
          var clash = db.appointments.filter(function (a) {
            return a.doctorId === $('#bDoc', ov).value && dayKey(a.date) === date && a.time === time && a.status !== 'cancelled';
          }).length;
          if (clash) { toast('الدكتور عنده موعد في نفس الوقت ده', 'err'); return; }
          db.appointments.push({
            id: uid('ap'), patientId: $('#bPat', ov).value, doctorId: $('#bDoc', ov).value, serviceId: $('#bSrv', ov).value,
            date: new Date(date + 'T12:00:00').toISOString(), time: time, status: 'booked', notes: $('#bNote', ov).value.trim(), visitId: null
          });
          save(); closeModal();
          apptDate = date;
          if (view === 'patient') render(); else render();
          toast('تم حجز الموعد');
        });
      }
    });
  }

  /* ===================== المرضى ===================== */
  function patientsHTML() {
    return pageHead('المرضى', db.patients.length + ' ملف مريض — ابحث بالاسم أو رقم الموبايل أو رقم الملف.',
      '<button class="btn sm" type="button" id="ptAdd">+ مريض جديد</button>') +
      '<div class="card"><div class="searchrow"><input id="ptq" type="search" placeholder="ابحث بالاسم / الموبايل / رقم الملف…"></div>' +
      '<div id="ptList"></div></div>';
  }
  function drawPatients() {
    var q = ($('#ptq').value || '').trim().toLowerCase();
    var list = db.patients.filter(function (p) {
      return !q || p.name.toLowerCase().indexOf(q) >= 0 || (p.phone || '').indexOf(q) >= 0 || (p.no || '').toLowerCase().indexOf(q) >= 0;
    });
    $('#ptList').innerHTML = '<div class="tw"><table><thead><tr><th>رقم الملف</th><th>الاسم</th><th>الموبايل</th><th class="num">السن</th><th class="num">زيارات</th><th>آخر زيارة</th><th></th></tr></thead><tbody>' +
      (list.length ? list.map(function (p) {
        var vs = visitsOf(p.id);
        return '<tr><td><b>' + esc(p.no) + '</b></td><td><b>' + esc(p.name) + '</b>' + (p.allergies ? ' <span class="badge warn">حساسية</span>' : '') + '</td>' +
          '<td>' + esc(p.phone || '—') + '</td><td class="num">' + age(p.birth) + '</td><td class="num">' + vs.length + '</td>' +
          '<td>' + (vs[0] ? fmtDate(vs[0].date) : '—') + '</td>' +
          '<td class="num" style="white-space:nowrap"><button class="btn sm" type="button" data-file="' + p.id + '">الملف</button> ' +
          '<button class="btn ghost sm" type="button" data-pedit="' + p.id + '">تعديل</button></td></tr>';
      }).join('') : '<tr><td colspan="7"><div class="empty">مفيش نتايج</div></td></tr>') + '</tbody></table></div>';
  }
  function wirePatients() {
    drawPatients();
    $('#ptq').addEventListener('input', drawPatients);
    $('#ptAdd').addEventListener('click', function () { patientForm(); });
    $('#ptList').addEventListener('click', function (e) {
      var ed = e.target.closest('[data-pedit]');
      if (ed) patientForm(db.patients.filter(function (p) { return p.id === ed.dataset.pedit; })[0]);
    });
  }
  function patientForm(p) {
    var isNew = !p;
    p = p || { name: '', phone: '', gender: 'male', birth: '', address: '', allergies: '', notes: '' };
    modal({
      title: isNew ? 'مريض جديد' : 'تعديل بيانات المريض',
      body: '<div class="field"><label for="nName">الاسم بالكامل</label><input id="nName" value="' + esc(p.name) + '"></div>' +
        '<div class="f2"><div class="field"><label for="nPhone">الموبايل</label><input id="nPhone" inputmode="tel" value="' + esc(p.phone) + '"></div>' +
        '<div class="field"><label for="nBirth">تاريخ الميلاد</label><input id="nBirth" type="date" value="' + esc(p.birth || '') + '"></div></div>' +
        '<div class="f2"><div class="field"><label for="nGender">النوع</label><select id="nGender"><option value="male"' + (p.gender === 'male' ? ' selected' : '') + '>ذكر</option><option value="female"' + (p.gender === 'female' ? ' selected' : '') + '>أنثى</option></select></div>' +
        '<div class="field"><label for="nAddr">العنوان</label><input id="nAddr" value="' + esc(p.address) + '"></div></div>' +
        '<div class="field"><label for="nAllergy">حساسية / تحذيرات طبية</label><input id="nAllergy" value="' + esc(p.allergies) + '" placeholder="مثال: حساسية بنسلين"></div>' +
        '<div class="field"><label for="nNotes">ملاحظات</label><textarea id="nNotes" rows="2" style="min-height:64px">' + esc(p.notes) + '</textarea></div>',
      footer: '<button class="btn" type="button" id="nSave">حفظ</button><button class="btn ghost" type="button" data-close>إلغاء</button>',
      onOpen: function (ov) {
        $('#nSave', ov).addEventListener('click', function () {
          var name = $('#nName', ov).value.trim();
          if (!name) { toast('اكتب اسم المريض', 'err'); return; }
          var data = {
            name: name, phone: $('#nPhone', ov).value.trim(), gender: $('#nGender', ov).value,
            birth: $('#nBirth', ov).value, address: $('#nAddr', ov).value.trim(),
            allergies: $('#nAllergy', ov).value.trim(), notes: $('#nNotes', ov).value.trim()
          };
          if (isNew) {
            var np = Object.assign({ id: uid('pt'), no: 'P-' + (db.counters.patient++), createdAt: new Date().toISOString() }, data);
            db.patients.unshift(np); curPatient = np.id;
            save(); closeModal(); view = 'patient'; render(); toast('تم إنشاء ملف المريض');
          } else {
            Object.assign(p, data); save(); closeModal(); render(); toast('تم الحفظ');
          }
        });
        $('#nName', ov).focus();
      }
    });
  }

  /* ===================== ملف المريض ===================== */
  function patientFileHTML() {
    var p = pat(curPatient);
    if (!p || !p.id) return pageHead('الملف مش موجود', 'ارجع لقايمة المرضى.') + '<div class="card"><button class="btn" type="button" data-go="patients">رجوع للمرضى</button></div>';
    var vs = visitsOf(p.id);
    var appts = db.appointments.filter(function (a) { return a.patientId === p.id; }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    var paid = sum(db.invoices.filter(function (i) { return i.patientId === p.id && i.paid; }), function (i) { return i.total; });
    var due = sum(db.invoices.filter(function (i) { return i.patientId === p.id && !i.paid; }), function (i) { return i.total; });
    return '<div class="page-h"><div class="ttl"><button class="btn ghost sm" type="button" data-go="patients" style="margin-bottom:8px">← كل المرضى</button>' +
      '<div class="pf-head"><div class="avatar">' + esc(p.name.slice(0, 1)) + '</div><div><h2>' + esc(p.name) + '</h2>' +
      '<div class="pf-meta"><span>رقم الملف: <b>' + esc(p.no) + '</b></span><span>' + esc(p.phone || 'بدون موبايل') + '</span>' +
      '<span>' + age(p.birth) + '</span><span>' + (p.gender === 'female' ? 'أنثى' : 'ذكر') + '</span><span>' + esc(p.address || '') + '</span></div></div></div></div>' +
      '<div class="acts"><button class="btn sm" type="button" id="pfBook">+ حجز موعد</button>' +
      '<button class="btn ghost sm" type="button" id="pfVisit">+ كشف جديد</button>' +
      '<button class="btn ghost sm" type="button" id="pfEdit">تعديل البيانات</button></div></div>' +
      (p.allergies ? '<div class="card" style="border-color:#f3c7c2;background:var(--danger-bg);margin-bottom:14px"><b style="color:var(--danger)">تحذير طبي:</b> ' + esc(p.allergies) + '</div>' : '') +
      '<div class="kpis">' + kpi('عدد الزيارات', num(vs.length), 'آخر زيارة ' + (vs[0] ? fmtDate(vs[0].date) : '—'), true) +
      kpi('إجمالي المدفوع', money(paid), 'كل الفواتير المحصلة') +
      kpi('مستحق عليه', money(due), due ? 'محتاج تحصيل' : 'مفيش متأخرات') +
      kpi('مواعيد قادمة', num(appts.filter(function (a) { return dayKey(a.date) >= todayKey() && a.status !== 'cancelled' && a.status !== 'done'; }).length), 'من ' + appts.length + ' موعد') + '</div>' +
      '<div class="two"><div class="card"><h3>تاريخ الزيارات</h3>' +
      (vs.length ? '<div class="tl">' + vs.map(function (v) {
        return '<div class="tlitem"><h4>' + esc(srv(v.serviceId).name) + ' — ' + esc(doc(v.doctorId).name) + '</h4>' +
          '<div class="d">' + fmtDate(v.date) + ' — ' + money(v.fee) + (v.paid ? ' <span class="badge">مدفوع</span>' : ' <span class="badge warn">غير مدفوع</span>') + '</div>' +
          '<p><b>الشكوى:</b> ' + esc(v.complaint) + '<br><b>التشخيص:</b> ' + esc(v.diagnosis) + '<br><b>العلاج:</b> ' + esc(v.treatment) + '</p>' +
          (v.rx && v.rx.length ? '<div class="rx"><b>الروشتة:</b>' + v.rx.map(function (r) { return '<div>' + esc(r.med) + ' — ' + esc(r.dose) + ' — ' + esc(r.dur) + '</div>'; }).join('') + '</div>' : '') +
          '</div>';
      }).join('') + '</div>' : '<div class="empty">مفيش زيارات لسه. اضغط "كشف جديد".</div>') + '</div>' +
      '<div class="card"><h3>المواعيد</h3>' +
      (appts.length ? appts.slice(0, 8).map(function (a) {
        return '<div class="dl"><span>' + fmtDate(a.date) + ' — ' + esc(a.time) + '<br><span class="mini">' + esc(doc(a.doctorId).name) + '</span></span>' +
          '<b><span class="badge ' + STBADGE[a.status] + '">' + STATUS[a.status] + '</span></b></div>';
      }).join('') : '<div class="empty">مفيش مواعيد</div>') +
      '<h3 style="margin-top:18px">ملاحظات</h3><p class="mini">' + esc(p.notes || 'مفيش ملاحظات مسجلة') + '</p></div></div>';
  }
  function wirePatientFile() {
    var p = pat(curPatient);
    $$('#view [data-go]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); view = b.dataset.go; render(); }); });
    if ($('#pfBook')) $('#pfBook').addEventListener('click', function () { apptForm(); });
    if ($('#pfVisit')) $('#pfVisit').addEventListener('click', function () { openVisit(null); });
    if ($('#pfEdit')) $('#pfEdit').addEventListener('click', function () { patientForm(p); });
  }

  /* ===================== الكشف ===================== */
  function openVisit(apptId) {
    var a = apptId ? db.appointments.filter(function (x) { return x.id === apptId; })[0] : null;
    var pid = a ? a.patientId : curPatient;
    var p = pat(pid);
    var docs = user.role === 'doctor' ? db.doctors.filter(function (d) { return d.id === user.doctorId; }) : db.doctors;
    modal({
      title: 'كشف — ' + esc(p.name), wide: true,
      body: '<div class="inv-meta"><div>رقم الملف: <b>' + esc(p.no) + '</b></div><div>السن: <b>' + age(p.birth) + '</b></div>' +
        (p.allergies ? '<div style="grid-column:1/-1;color:var(--danger)"><b>تحذير:</b> ' + esc(p.allergies) + '</div>' : '') + '</div>' +
        '<div class="f2"><div class="field"><label for="kDoc">الدكتور</label><select id="kDoc">' +
        docs.map(function (d) { return '<option value="' + d.id + '">' + esc(d.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="kSrv">الخدمة</label><select id="kSrv">' +
        db.services.map(function (s) { return '<option value="' + s.id + '"' + (a && a.serviceId === s.id ? ' selected' : '') + '>' + esc(s.name) + ' — ' + money(s.price) + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="field"><label for="kComp">الشكوى</label><input id="kComp" placeholder="مثال: ألم في الضرس السفلي من 3 أيام"></div>' +
        '<div class="field"><label for="kDiag">التشخيص</label><input id="kDiag" placeholder="مثال: تسوس عميق"></div>' +
        '<div class="field"><label for="kTreat">العلاج / الإجراء</label><input id="kTreat" placeholder="مثال: حشو كومبوزيت"></div>' +
        '<label>الروشتة</label><div id="rxRows"></div><button class="btn ghost sm" type="button" id="rxAdd" style="margin-top:4px">+ دواء</button>' +
        '<div class="f2" style="margin-top:12px"><div class="field"><label for="kFee">قيمة الكشف</label><input id="kFee" type="number" min="0" value="' + srv(a ? a.serviceId : db.services[0].id).price + '"></div>' +
        '<div class="field"><label for="kPay">طريقة الدفع</label><select id="kPay"><option value="cash">كاش</option><option value="card">كارت</option><option value="wallet">محفظة / فودافون كاش</option></select></div></div>' +
        '<div class="field"><label for="kNext">الزيارة الجاية (اختياري)</label><input id="kNext" type="date"></div>',
      footer: '<button class="btn" type="button" id="kSave">حفظ الكشف</button><button class="btn ghost" type="button" data-close>إلغاء</button>',
      onOpen: function (ov) {
        var rx = [{ med: '', dose: '', dur: '' }];
        function drawRx() {
          $('#rxRows', ov).innerHTML = rx.map(function (r, i) {
            return '<div class="entry-line" style="grid-template-columns:1fr 1fr 1fr 34px">' +
              '<input data-med="' + i + '" placeholder="الدواء" value="' + esc(r.med) + '">' +
              '<input data-dose="' + i + '" placeholder="الجرعة" value="' + esc(r.dose) + '">' +
              '<input data-dur="' + i + '" placeholder="المدة" value="' + esc(r.dur) + '">' +
              '<button class="x" type="button" data-rxdel="' + i + '">✕</button></div>';
          }).join('');
        }
        drawRx();
        ov.addEventListener('input', function (e) {
          var t = e.target;
          if (t.dataset.med !== undefined) rx[+t.dataset.med].med = t.value;
          if (t.dataset.dose !== undefined) rx[+t.dataset.dose].dose = t.value;
          if (t.dataset.dur !== undefined) rx[+t.dataset.dur].dur = t.value;
        });
        ov.addEventListener('click', function (e) {
          var d = e.target.closest('[data-rxdel]');
          if (d) { rx.splice(+d.dataset.rxdel, 1); if (!rx.length) rx.push({ med: '', dose: '', dur: '' }); drawRx(); }
        });
        $('#rxAdd', ov).addEventListener('click', function () { rx.push({ med: '', dose: '', dur: '' }); drawRx(); });
        $('#kSrv', ov).addEventListener('change', function (e) {
          $('#kFee', ov).value = srv(e.target.value).price;
        });
        $('#kSave', ov).addEventListener('click', function () {
          var comp = $('#kComp', ov).value.trim(), diag = $('#kDiag', ov).value.trim(), treat = $('#kTreat', ov).value.trim();
          if (!comp || !diag) { toast('الشكوى والتشخيص مطلوبين', 'err'); return; }
          var fee = Number($('#kFee', ov).value) || 0;
          var sid = $('#kSrv', ov).value, did = $('#kDoc', ov).value;
          var v = {
            id: uid('v'), no: 'V-' + (db.counters.visit++), patientId: pid, doctorId: did,
            appointmentId: a ? a.id : null, date: new Date().toISOString(),
            complaint: comp, diagnosis: diag, treatment: treat,
            rx: rx.filter(function (r) { return r.med.trim(); }),
            fee: fee, paid: true, serviceId: sid, nextVisit: $('#kNext', ov).value || null
          };
          db.visits.push(v);
          db.invoices.push({ id: uid('i'), no: 'INV-' + (db.counters.invoice++), patientId: pid, visitId: v.id, date: v.date, total: fee, paid: true, pay: $('#kPay', ov).value });
          if (a) { a.status = 'done'; a.visitId = v.id; }
          if (v.nextVisit) {
            db.appointments.push({ id: uid('ap'), patientId: pid, doctorId: did, serviceId: sid, date: new Date(v.nextVisit + 'T12:00:00').toISOString(), time: '17:00', status: 'booked', notes: 'زيارة متابعة', visitId: null });
          }
          save(); closeModal();
          curPatient = pid; view = 'patient'; render(); window.scrollTo(0, 0);
          toast('تم حفظ الكشف وإضافة الفاتورة');
        });
        $('#kComp', ov).focus();
      }
    });
  }

  /* ===================== الفواتير ===================== */
  function invoicesHTML() {
    var unpaid = db.invoices.filter(function (i) { return !i.paid; });
    return pageHead('الفواتير', db.invoices.length + ' فاتورة — كل كشف بيعمل فاتورة تلقائي.',
      '<span class="badge warn">مستحق ' + money(sum(unpaid, function (i) { return i.total; })) + '</span>') +
      '<div class="card"><div class="searchrow"><input id="ivq" type="search" placeholder="ابحث برقم الفاتورة أو اسم المريض…"></div><div id="ivList"></div></div>';
  }
  function drawInvoices() {
    var q = ($('#ivq').value || '').trim().toLowerCase();
    var list = db.invoices.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).filter(function (i) {
      var p = pat(i.patientId);
      return !q || i.no.toLowerCase().indexOf(q) >= 0 || p.name.toLowerCase().indexOf(q) >= 0;
    });
    $('#ivList').innerHTML = '<div class="tw"><table><thead><tr><th>الفاتورة</th><th>التاريخ</th><th>المريض</th><th class="num">المبلغ</th><th>الحالة</th><th></th></tr></thead><tbody>' +
      (list.length ? list.map(function (i) {
        return '<tr><td><b>' + esc(i.no) + '</b></td><td>' + fmtDate(i.date) + '</td><td>' + esc(pat(i.patientId).name) + '</td>' +
          '<td class="num"><b>' + money(i.total) + '</b></td>' +
          '<td>' + (i.paid ? '<span class="badge">مدفوعة</span>' : '<span class="badge warn">غير مدفوعة</span>') + '</td>' +
          '<td class="num" style="white-space:nowrap">' + (i.paid ? '' : '<button class="btn sm" type="button" data-pay="' + i.id + '">تحصيل</button> ') +
          '<button class="btn ghost sm" type="button" data-print="' + i.id + '">طباعة</button></td></tr>';
      }).join('') : '<tr><td colspan="6"><div class="empty">مفيش فواتير</div></td></tr>') + '</tbody></table></div>';
  }
  function wireInvoices() {
    drawInvoices();
    $('#ivq').addEventListener('input', drawInvoices);
    $('#ivList').addEventListener('click', function (e) {
      var pr = e.target.closest('[data-print]');
      if (pr) {
        var pinv = db.invoices.filter(function (x) { return x.id === pr.dataset.print; })[0];
        if (pinv) printClinicInvoice(pinv);
        return;
      }
      var b = e.target.closest('[data-pay]');
      if (!b) return;
      var inv = db.invoices.filter(function (x) { return x.id === b.dataset.pay; })[0];
      inv.paid = true;
      var v = db.visits.filter(function (x) { return x.id === inv.visitId; })[0];
      if (v) v.paid = true;
      save(); render(); toast('تم تحصيل ' + money(inv.total));
    });
  }

  /* ===================== الأطباء والخدمات ===================== */
  function staffHTML() {
    return pageHead('الأطباء والخدمات', 'بيانات الفريق والخدمات وأسعارها — بتظهر في الحجز والكشف.',
      '<button class="btn sm" type="button" id="docAdd">+ دكتور</button><button class="btn ghost sm" type="button" id="srvAdd">+ خدمة</button>') +
      '<div class="two"><div class="card"><h3>الأطباء</h3><div id="docList"></div></div>' +
      '<div class="card"><h3>الخدمات والأسعار</h3><div id="srvList"></div></div></div>';
  }
  function drawStaff() {
    $('#docList').innerHTML = db.doctors.map(function (d) {
      var n = db.visits.filter(function (v) { return v.doctorId === d.id; }).length;
      return '<div class="acc-row" style="display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid #eef4fa">' +
        '<div class="avatar" style="width:40px;height:40px;font-size:15px;border-radius:12px">' + esc(d.name.replace('د. ', '').slice(0, 1)) + '</div>' +
        '<div style="flex:1"><b style="color:var(--navy)">' + esc(d.name) + '</b><div class="mini">' + esc(d.spec) + ' — ' + esc(d.days) + ' — ' + esc(d.hours) + '</div>' +
        '<div class="mini">' + esc(d.phone) + ' — ' + n + ' كشف</div></div>' +
        '<button class="btn ghost sm" type="button" data-dedit="' + d.id + '">تعديل</button></div>';
    }).join('');
    $('#srvList').innerHTML = db.services.map(function (s) {
      return '<div style="display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid #eef4fa">' +
        '<div style="flex:1"><b style="color:var(--navy)">' + esc(s.name) + '</b><div class="mini">' + s.dur + ' دقيقة</div></div>' +
        '<b>' + money(s.price) + '</b><button class="btn ghost sm" type="button" data-sedit="' + s.id + '">تعديل</button></div>';
    }).join('');
  }
  function wireStaff() {
    drawStaff();
    $('#docAdd').addEventListener('click', function () { docForm(null); });
    $('#srvAdd').addEventListener('click', function () { srvForm(null); });
    $('#docList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-dedit]');
      if (b) docForm(db.doctors.filter(function (d) { return d.id === b.dataset.dedit; })[0]);
    });
    $('#srvList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-sedit]');
      if (b) srvForm(db.services.filter(function (s) { return s.id === b.dataset.sedit; })[0]);
    });
  }
  function docForm(d) {
    var isNew = !d;
    d = d || { name: '', spec: '', phone: '', days: '', hours: '' };
    modal({
      title: isNew ? 'دكتور جديد' : 'تعديل دكتور',
      body: '<div class="field"><label for="mName">الاسم</label><input id="mName" value="' + esc(d.name) + '" placeholder="د. أحمد فتحي"></div>' +
        '<div class="f2"><div class="field"><label for="mSpec">التخصص</label><input id="mSpec" value="' + esc(d.spec) + '"></div>' +
        '<div class="field"><label for="mPhone">الموبايل</label><input id="mPhone" value="' + esc(d.phone) + '"></div></div>' +
        '<div class="f2"><div class="field"><label for="mDays">أيام العمل</label><input id="mDays" value="' + esc(d.days) + '" placeholder="السبت — الخميس"></div>' +
        '<div class="field"><label for="mHours">ساعات العمل</label><input id="mHours" value="' + esc(d.hours) + '" placeholder="4 م — 10 م"></div></div>',
      footer: '<button class="btn" type="button" id="mSave">حفظ</button><button class="btn ghost" type="button" data-close>إلغاء</button>',
      onOpen: function (ov) {
        $('#mSave', ov).addEventListener('click', function () {
          var name = $('#mName', ov).value.trim();
          if (!name) { toast('اكتب اسم الدكتور', 'err'); return; }
          var data = { name: name, spec: $('#mSpec', ov).value.trim() || 'عام', phone: $('#mPhone', ov).value.trim(), days: $('#mDays', ov).value.trim(), hours: $('#mHours', ov).value.trim() };
          if (isNew) db.doctors.push(Object.assign({ id: uid('d') }, data)); else Object.assign(d, data);
          save(); closeModal(); render(); toast('تم الحفظ');
        });
      }
    });
  }
  function srvForm(s) {
    var isNew = !s;
    s = s || { name: '', price: 300, dur: 20 };
    modal({
      title: isNew ? 'خدمة جديدة' : 'تعديل خدمة',
      body: '<div class="field"><label for="qName">اسم الخدمة</label><input id="qName" value="' + esc(s.name) + '"></div>' +
        '<div class="f2"><div class="field"><label for="qPrice">السعر (' + CUR + ')</label><input id="qPrice" type="number" min="0" value="' + s.price + '"></div>' +
        '<div class="field"><label for="qDur">المدة (دقيقة)</label><input id="qDur" type="number" min="5" value="' + s.dur + '"></div></div>',
      footer: '<button class="btn" type="button" id="qSave">حفظ</button><button class="btn ghost" type="button" data-close>إلغاء</button>',
      onOpen: function (ov) {
        $('#qSave', ov).addEventListener('click', function () {
          var name = $('#qName', ov).value.trim();
          if (!name) { toast('اكتب اسم الخدمة', 'err'); return; }
          var data = { name: name, price: Number($('#qPrice', ov).value) || 0, dur: Number($('#qDur', ov).value) || 20 };
          if (isNew) db.services.push(Object.assign({ id: uid('s') }, data)); else Object.assign(s, data);
          save(); closeModal(); render(); toast('تم الحفظ');
        });
      }
    });
  }

  /* ===================== التقارير ===================== */
  function reportsHTML() {
    var mine = user.role === 'doctor' ? db.visits.filter(function (v) { return v.doctorId === user.doctorId; }) : db.visits;
    var rev = sum(mine, function (v) { return v.fee; });
    var days = [], max = 1;
    for (var b = 6; b >= 0; b--) {
      var d = new Date(); d.setDate(d.getDate() - b);
      var k = dayKey(d);
      var t = sum(mine.filter(function (v) { return dayKey(v.date) === k; }), function (v) { return v.fee; });
      days.push({ k: k, d: d, t: t }); if (t > max) max = t;
    }
    var bySrv = {};
    mine.forEach(function (v) { bySrv[v.serviceId] = (bySrv[v.serviceId] || 0) + v.fee; });
    var srvRows = Object.keys(bySrv).map(function (k) { return { n: srv(k).name, v: bySrv[k] }; }).sort(function (a, b) { return b.v - a.v; }).slice(0, 6);
    var maxS = srvRows.length ? srvRows[0].v : 1;
    var byDoc = {};
    mine.forEach(function (v) { byDoc[v.doctorId] = (byDoc[v.doctorId] || 0) + 1; });
    var noShow = db.appointments.filter(function (a) { return a.status === 'cancelled'; }).length;
    var totalAppts = db.appointments.length;

    return pageHead('التقارير', user.role === 'doctor' ? 'أرقامك انت بس — كشوفات وإيراد.' : 'أداء العيادة: كشوفات، إيراد، خدمات وأطباء.',
      '<span class="badge mute">' + db.visits.length + ' كشف إجمالي</span>') +
      '<div class="kpis">' + kpi('إجمالي الإيراد', money(rev), mine.length + ' كشف', true) +
      kpi('متوسط الكشف', money(mine.length ? rev / mine.length : 0), 'لكل زيارة') +
      kpi('مواعيد ملغية', num(noShow), 'من ' + totalAppts + ' موعد') +
      kpi('مرضى مسجلين', num(db.patients.length), 'ملفات نشطة') + '</div>' +
      '<div class="two"><div class="card"><h3>الإيراد آخر 7 أيام</h3><div class="bars">' +
      days.map(function (x) {
        return '<div class="bar"><span class="val">' + (x.t ? num(x.t) : '') + '</span>' +
          '<div class="col" style="height:' + Math.max(3, Math.round(x.t / max * 118)) + 'px"></div>' +
          '<span class="lbl">' + DAYS[x.d.getDay()].replace('ال', '') + '</span></div>';
      }).join('') + '</div></div>' +
      '<div class="card"><h3>الإيراد بالخدمة</h3><div class="toplist">' +
      (srvRows.length ? srvRows.map(function (r) {
        return '<div class="toprow"><span>' + esc(r.n) + '</span><b>' + money(r.v) + '</b>' +
          '<span class="track"><span class="fill" style="width:' + Math.round(r.v / maxS * 100) + '%"></span></span></div>';
      }).join('') : '<div class="empty">مفيش بيانات</div>') + '</div></div></div>' +
      '<div class="card" style="margin-top:16px"><h3>كشوفات كل دكتور</h3><div class="tw"><table><thead><tr><th>الدكتور</th><th>التخصص</th><th class="num">كشوفات</th><th class="num">إيراد</th></tr></thead><tbody>' +
      db.doctors.map(function (d) {
        var vs = mine.filter(function (v) { return v.doctorId === d.id; });
        return '<tr><td><b>' + esc(d.name) + '</b></td><td>' + esc(d.spec) + '</td><td class="num">' + vs.length + '</td><td class="num">' + money(sum(vs, function (v) { return v.fee; })) + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
  }
  function wireReports() {}


  /* ===================== طباعة فاتورة العيادة — كل المقاسات ===================== */
  var PAYC = { cash: 'كاش', card: 'كارت', wallet: 'محفظة' };

  function visitOf(inv) { return db.visits.filter(function (v) { return v.id === inv.visitId; })[0] || null; }

  function clinicInvoiceDoc(inv) {
    var v = visitOf(inv), p = pat(inv.patientId);
    var dr = v ? doc(v.doctorId) : { name: '—' };
    var sv = v ? srv(v.serviceId) : { name: 'كشف', price: inv.total };
    var nm = esc(sv.name || 'كشف') + (v && v.treatment ? '<br><small>' + esc(v.treatment) + '</small>' : '');
    return pfDoc({
      brand: db.clinic,
      sub: 'نسخة تجريبية — بيانات المرضى وهمية',
      no: inv.no,
      date: fmtDate(inv.date),
      meta: [
        ['المريض', p.name + (p.no ? ' — ' + p.no : '')],
        ['الطبيب', dr.name],
        ['طريقة الدفع', PAYC[inv.pay] || '—'],
        ['الحالة', inv.paid ? 'مدفوعة' : 'غير مدفوعة']
      ],
      cols: [['الخدمة'], ['السعر', 'num'], ['الكمية', 'num'], ['الإجمالي', 'num']],
      rows: [[[nm, 'k-nm'], [money(inv.total), 'k-price num'], ['1', 'k-qty num'], [money(inv.total), 'k-line num']]],
      totals: [['الإجمالي', money(inv.total), true], ['المدفوع', inv.paid ? money(inv.total) : money(0)]],
      barcode: bcBlock(inv.no, 12),
      foot: 'فاتورة تجريبية من سيستم سهلي كلينك — ' + esc(db.clinic)
    });
  }
  function printClinicInvoice(inv) {
    pfOpen('فاتورة ' + inv.no, clinicInvoiceDoc(inv));
  }

  /* ---------- تشغيل ---------- */
  var loaded = load();
  db = loaded || seed();
  db.closes = db.closes || [];
  db.invoices.forEach(function (i) { if (!i.pay) i.pay = 'cash'; });
  if (!loaded) save();

  document.addEventListener('click', function (e) {
    var n = e.target.closest('.navitem');
    if (n && n.dataset.view) { view = n.dataset.view; render(); window.scrollTo(0, 0); return; }
    var t = e.target.closest('[data-arrive],[data-visit],[data-cancel],[data-file]');
    if (t && !$('#appRoot').hidden) {
      if (t.dataset.arrive) setStatus(t.dataset.arrive, 'arrived');
      else if (t.dataset.cancel) setStatus(t.dataset.cancel, 'cancelled');
      else if (t.dataset.visit) openVisit(t.dataset.visit);
      else if (t.dataset.file) { curPatient = t.dataset.file; view = 'patient'; render(); window.scrollTo(0, 0); }
    }
  });
  $('#btnLogout').addEventListener('click', function () {
    user = null; try { sessionStorage.removeItem(SES); } catch (e) {}
    renderLogin('');
  });

  var ses = null;
  try { ses = sessionStorage.getItem(SES); } catch (e) {}
  var u = ses ? db.users.filter(function (x) { return x.u === ses; })[0] : null;
  if (u) { user = u; startApp(); } else { renderLogin(''); }

  /* ==========================================================
     وحدة الباركود (Code 128) + الطباعة على كل مقاسات الورق
     A4 / A5 / حراري 80mm / حراري 58mm — بدون أي مكتبة خارجية
     ========================================================== */
  var BCTAB = [
    '11011001100',
    '11001101100',
    '11001100110',
    '10010011000',
    '10010001100',
    '10001001100',
    '10011001000',
    '10011000100',
    '10001100100',
    '11001001000',
    '11001000100',
    '11000100100',
    '10110011100',
    '10011011100',
    '10011001110',
    '10111001100',
    '10011101100',
    '10011100110',
    '11001110010',
    '11001011100',
    '11001001110',
    '11011100100',
    '11001110100',
    '11101101110',
    '11101001100',
    '11100101100',
    '11100100110',
    '11101100100',
    '11100110100',
    '11100110010',
    '11011011000',
    '11011000110',
    '11000110110',
    '10100011000',
    '10001011000',
    '10001000110',
    '10110001000',
    '10001101000',
    '10001100010',
    '11010001000',
    '11000101000',
    '11000100010',
    '10110111000',
    '10110001110',
    '10001101110',
    '10111011000',
    '10111000110',
    '10001110110',
    '11101110110',
    '11010001110',
    '11000101110',
    '11011101000',
    '11011100010',
    '11011101110',
    '11101011000',
    '11101000110',
    '11100010110',
    '11101101000',
    '11101100010',
    '11100011010',
    '11101111010',
    '11001000010',
    '11110001010',
    '10100110000',
    '10100001100',
    '10010110000',
    '10010000110',
    '10000101100',
    '10000100110',
    '10110010000',
    '10110000100',
    '10011010000',
    '10011000010',
    '10000110100',
    '10000110010',
    '11000010010',
    '11001010000',
    '11110111010',
    '11000010100',
    '10001111010',
    '10100111100',
    '10010111100',
    '10010011110',
    '10111100100',
    '10011110100',
    '10011110010',
    '11110100100',
    '11110010100',
    '11110010010',
    '11011011110',
    '11011110110',
    '11110110110',
    '10101111000',
    '10100011110',
    '10001011110',
    '10111101000',
    '10111100010',
    '11110101000',
    '11110100010',
    '10111011110',
    '10111101110',
    '11101011110',
    '11110101110',
    '11010000100',
    '11010010000',
    '11010011100',
    '1100011101011'
  ];

  function bcBits(v) {
    v = String(v == null ? '' : v).replace(/[^\x20-\x7E]/g, '');
    if (!v) return '';
    var codes = [104], i, chk;
    for (i = 0; i < v.length; i++) codes.push(v.charCodeAt(i) - 32);
    chk = codes[0];
    for (i = 1; i < codes.length; i++) chk += codes[i] * i;
    codes.push(chk % 103);
    codes.push(106);
    var bits = '0000000000';
    for (i = 0; i < codes.length; i++) bits += BCTAB[codes[i]];
    return bits + '0000000000';
  }

  function bcSVG(v, hMm, cls) {
    var bits = bcBits(v);
    if (!bits) return '';
    var n = bits.length, out = [], i, j;
    for (i = 0; i < n; i++) {
      if (bits.charAt(i) === '1') {
        j = i;
        while (j < n && bits.charAt(j) === '1') j++;
        out.push('<rect x="' + i + '" y="0" width="' + (j - i) + '" height="100"/>');
        i = j - 1;
      }
    }
    return '<svg class="bcsvg ' + (cls || '') + '" viewBox="0 0 ' + n + ' 100" preserveAspectRatio="none" role="img" ' +
      'aria-label="باركود ' + esc(v) + '" shape-rendering="crispEdges" style="height:' + (hMm || 12) + 'mm">' + out.join('') + '</svg>';
  }

  function bcBlock(v, hMm) {
    if (!v) return '';
    return '<div class="dbc">' + bcSVG(v, hMm || 12) + '<div class="cd">' + esc(v) + '</div></div>';
  }

  /* ---------- مستند طباعة عام ---------- */
  function pfDoc(o) {
    var head = '<div class="dhead"><div class="biz"><div class="nm">' + esc(o.brand) + '</div>' +
      (o.sub ? '<div class="sm">' + o.sub + '</div>' : '') + '</div>' +
      '<div class="dno"><b>' + esc(o.no) + '</b><div class="sm">' + esc(o.date) + '</div></div></div>';
    var meta = (o.meta && o.meta.length) ? '<div class="dmeta">' + o.meta.map(function (m) {
      return '<div><span>' + esc(m[0]) + ':</span> <b>' + esc(m[1]) + '</b></div>';
    }).join('') + '</div>' : '';
    var table = '<table class="dt"><thead><tr>' + o.cols.map(function (c) {
      return '<th class="' + (c[1] || '') + '">' + esc(c[0]) + '</th>';
    }).join('') + '</tr></thead><tbody>' + o.rows.map(function (r) {
      return '<tr>' + r.map(function (c) { return '<td class="' + (c[1] || '') + '">' + c[0] + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
    var tot = '<div class="dtot">' + o.totals.map(function (t) {
      return '<div class="r' + (t[2] ? ' big' : '') + '"><span>' + esc(t[0]) + '</span><b>' + esc(t[1]) + '</b></div>';
    }).join('') + '</div>';
    return head + meta + table + tot + (o.barcode || '') + (o.foot ? '<div class="dfoot">' + o.foot + '</div>' : '');
  }

  /* ---------- معاينة الطباعة ---------- */
  var PF_FMTS = [], PF_FMT = '', PF_TITLE = '';

  function pfStd() {
    return [
      { k: 'a4', label: 'A4 — فاتورة كاملة', w: 210, h: 297, m: 12, t: 'wide' },
      { k: 'a5', label: 'A5 — صغيرة', w: 148, h: 210, m: 8, t: 'wide' },
      { k: 't80', label: 'حراري 80mm', w: 80, h: 0, m: 3, t: 'thermal' },
      { k: 't58', label: 'حراري 58mm', w: 58, h: 0, m: 2, t: 'thermal' }
    ];
  }

  function pfKeys(e) {
    if (e.key === 'Escape') pfClose();
  }

  function pfOpen(title, docHTML, formats) {
    pfClose();
    PF_FMTS = formats || pfStd();
    PF_TITLE = title || 'طباعة';
    var root = document.createElement('div');
    root.id = 'printRoot';
    root.className = 'on';
    root.innerHTML = '<div id="printBar"><b>معاينة الطباعة</b>' +
      PF_FMTS.map(function (f) {
        return '<button type="button" class="fbtn" data-pf="' + f.k + '">' + esc(f.label) + '</button>';
      }).join('') +
      '<span class="sp"></span>' +
      '<button type="button" class="fbtn go" id="pfGo">طباعة</button>' +
      '<button type="button" class="x" id="pfX" aria-label="إغلاق">✕</button></div>' +
      '<div class="paper"><div class="doc">' + docHTML + '</div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (e) {
      var f = e.target.closest('[data-pf]');
      if (f) { pfSet(f.dataset.pf); return; }
      if (e.target.closest('#pfGo')) { pfPrint(); return; }
      if (e.target.closest('#pfX')) { pfClose(); }
    });
    document.addEventListener('keydown', pfKeys);
    pfSet(PF_FMTS[0].k);
    return root;
  }

  function pfSet(k) {
    var f = null, i;
    for (i = 0; i < PF_FMTS.length; i++) { if (PF_FMTS[i].k === k) f = PF_FMTS[i]; }
    if (!f) f = PF_FMTS[0];
    PF_FMT = f.k;
    var root = $('#printRoot');
    if (!root) return;
    var paper = $('.paper', root);
    root.setAttribute('data-t', f.t || 'wide');
    $$('#printBar .fbtn[data-pf]').forEach(function (b) { b.classList.toggle('on', b.dataset.pf === f.k); });
    paper.style.width = f.w + 'mm';
    paper.style.padding = f.m + 'mm';
    paper.style.minHeight = f.h ? f.h + 'mm' : '0';
    var h = f.h;
    if (!h) {
      var padPx = f.m * 2 * 96 / 25.4;
      var inner = paper.scrollHeight - padPx;
      h = Math.max(40, Math.ceil(inner * 25.4 / 96) + f.m * 2 + 3);
      paper.style.minHeight = h + 'mm';
    }
    var st = $('#pfPage');
    if (!st) { st = document.createElement('style'); st.id = 'pfPage'; document.head.appendChild(st); }
    st.textContent = '@page{size:' + f.w + 'mm ' + h + 'mm;margin:' + f.m + 'mm}';
    return { w: f.w, h: h, m: f.m };
  }

  function pfPrint() {
    if (!PF_FMT) pfSet(PF_FMTS[0].k);
    var old = document.title;
    document.title = PF_TITLE;
    document.body.classList.add('pf-on');
    var back = function () {
      document.body.classList.remove('pf-on');
      document.title = old;
      window.removeEventListener('afterprint', back);
    };
    window.addEventListener('afterprint', back);
    window.print();
    setTimeout(back, 1200);
  }

  function pfClose() {
    var r = $('#printRoot');
    if (r && r.parentNode) r.parentNode.removeChild(r);
    var st = $('#pfPage');
    if (st && st.parentNode) st.parentNode.removeChild(st);
    document.body.classList.remove('pf-on');
    document.removeEventListener('keydown', pfKeys);
    document.documentElement.removeAttribute('data-pf');
    PF_FMT = '';
  }

})();
