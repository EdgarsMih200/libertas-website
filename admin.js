// Administrācija: lietotāji un pieteikumi (visi dati tiek rādīti ar textContent)
(function() {
    var L = window.LIB, el = L.el, api = L.api;
    var root = document.getElementById('admin');
    var ST = Object.keys(L.STATUSI);
    var state = { users: [], enr: [], courses: [], ek: { kursi: [], dalibnieki: [] }, rek: { rekini: [], rekviziti: {} }, dk: { kartes: [] }, apl: [], tab: location.hash === '#apliecibas' ? 'apl' : location.hash === '#davanas' ? 'dk' : location.hash === '#rekini' ? 'rek' : location.hash === '#dalibnieki' ? 'dal' : location.hash === '#pasniedzeji' ? 'pasn' : location.hash === '#aptauja' ? 'apt' : location.hash === '#kursu-anketas' ? 'ka' : 'enr', fc: '', fs: '', fp: '', q: '' };
    var G = null; // grafiks.js (grupu periodi)
    var AJ = null; // aptauja-jautajumi.js (jautājumi rezultātiem)
    var KA = null; // kursa-anketa-jautajumi.js

    // Kursa grupas administrācijai: no pagājušā gada līdz nākamajam (arī jau sākušās)
    function kursaPeriodi(courseId) {
        if (!G || G.AR_GRAFIKU.indexOf(courseId) < 0) return [];
        var y = new Date().getFullYear(), out = [];
        for (var g = y - 1; g <= y + 1; g++) out = out.concat(G.gadaPeriodi(courseId, g));
        return out;
    }
    var DIENAS_ISS = { 'pr-tr': 'P/T', 'ot-ce': 'O/C' };
    function lvD(s) { var p = String(s || '').split('-'); return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] + '.' : '—'; }
    function periodaNos(start, end, days) { return start ? lvD(start) + '–' + lvD(end) + ' · ' + (DIENAS_ISS[days] || '') : 'Nav izvēlēta'; }
    function periodaSelect(courseId, value, onchange) {
        var opts = [['', 'Grupa nav izvēlēta']], ir = false;
        kursaPeriodi(courseId).forEach(function(p) {
            opts.push([p.id, periodaNos(p.sakums, p.beigas, p.dienas)]);
            if (p.id === value) ir = true;
        });
        if (value && !ir) opts.push([value, lvD(value) + ' (ārpus saraksta)']);
        return select(opts, value || '', onchange);
    }

    function fmt(iso, time) {
        if (!iso) return '—';
        var d = new Date(iso);
        if (isNaN(d)) return '—';
        return time ? d.toLocaleString('lv-LV', { dateStyle: 'short', timeStyle: 'short' }) : d.toLocaleDateString('lv-LV');
    }
    function err(e) { L.toast(e.message || 'Kļūda', true); }
    function td(tr, content, cls) {
        var c = el('td', cls || '');
        if (content instanceof Node) c.appendChild(content); else c.textContent = content == null || content === '' ? '—' : content;
        tr.appendChild(c); return c;
    }
    function tableWrap(heads) {
        var wrap = el('div', 'table-wrap'), t = el('table', 'admin-table'), th = el('thead'), tr = el('tr');
        heads.forEach(function(h) { tr.appendChild(el('th', '', h)); });
        th.appendChild(tr); t.appendChild(th);
        var tb = el('tbody'); t.appendChild(tb); wrap.appendChild(t);
        return { wrap: wrap, body: tb };
    }
    function select(options, value, onchange) {
        var s = el('select');
        options.forEach(function(o) {
            var op = el('option', '', o[1]); op.value = o[0]; if (o[0] === value) op.selected = true; s.appendChild(op);
        });
        if (onchange) s.addEventListener('change', function() { onchange(s.value); });
        return s;
    }
    function courseName(id) {
        var c = state.courses.filter(function(x) { return x.id === id; })[0];
        return c ? c.name : id;
    }
    function eName(e) { return e.user_name || e.name || ''; }
    function eEmail(e) { return e.user_email || e.email || ''; }

    function load() {
        return Promise.all([
            api('GET', '/api/admin/users'), api('GET', '/api/admin/enrollments'), api('GET', '/api/courses'),
            import('/grafiks.js').catch(function() { return null; }),
            api('GET', '/api/admin/ek').catch(function() { return { kursi: [], dalibnieki: [] }; }),
            api('GET', '/api/admin/advente').catch(function() { return { dalibnieki: [], kodi: [], izloze: null }; }),
            api('GET', '/api/admin/rekini').catch(function() { return { rekini: [], rekviziti: {} }; }),
            api('GET', '/api/admin/aptauja').catch(function() { return { atbildes: [], izloze: [] }; }),
            import('/aptauja-jautajumi.js').catch(function() { return null; }),
            api('GET', '/api/admin/davanas').catch(function() { return { kartes: [] }; }),
            api('GET', '/api/admin/apliecibas').catch(function() { return { apliecibas: [] }; }),
            api('GET', '/api/admin/kursa-anketa').catch(function() { return { anketas: [] }; }),
            import('/kursa-anketa-jautajumi.js').catch(function() { return null; })
        ]).then(function(r) {
            state.dk = r[9];
            state.apl = r[10].apliecibas;
            state.apt = r[7];
            state.ka = r[11].anketas;
            KA = r[12];
            AJ = r[8];
            state.rek = r[6];
            G = r[3];
            state.ek = r[4];
            state.adv = r[5];
            state.users = r[0].users || r[0] || [];
            state.viesi = r[0].viesi || null;
            state.enr = r[1].enrollments || r[1] || [];
            state.courses = r[2].courses || r[2] || [];
            render();
        });
    }

    // Kopsavilkums: kurss x statuss
    function summary() {
        var box = el('div', 'admin-summary');
        state.courses.forEach(function(c) {
            var card = el('div', 'summary-card');
            card.appendChild(el('strong', '', c.name));
            var visi = state.enr.filter(function(e) { return e.course_id === c.id; });
            var rows = visi.filter(function(e) { return !irPasn(e); });
            var line = el('div', 'muted', 'Kopā: ' + rows.length);
            card.appendChild(line);
            var chips = el('div', 'summary-chips');
            ST.forEach(function(s) {
                var n = rows.filter(function(e) { return e.status === s; }).length;
                if (n) chips.appendChild(el('span', 'badge badge-' + s, L.STATUSI[s] + ': ' + n));
            });
            var paid = rows.filter(function(e) { return e.paid; }).length;
            if (paid) chips.appendChild(el('span', 'badge badge-paid', 'Apmaksāts: ' + paid));
            var pn = visi.length - rows.length;
            if (pn) chips.appendChild(el('span', 'badge badge-pasn', 'Pasniedzēji: ' + pn));
            card.appendChild(chips);
            box.appendChild(card);
        });
        return box;
    }

    function addForm() {
        var f = el('form', 'admin-add');
        f.appendChild(el('strong', '', 'Pievienot kursam'));
        var us = select([['', 'Izvēlieties lietotāju']].concat(state.users.map(function(u) {
            return [String(u.id), (u.name || '') + ' <' + u.email + '>'];
        })), '');
        var ps = periodaSelect('', '');
        var cs = select([['', 'Izvēlieties kursu']].concat(state.courses.map(function(c) { return [c.id, c.name]; })), '', function(v) {
            var jauns = periodaSelect(v, '');
            f.replaceChild(jauns, ps); ps = jauns;
        });
        // Loma šajā kursā: pasniedzējs rediģē tikai šī kursa telpu, nemaksā (statuss uzreiz «uzņemts»)
        var ls = select([['students', 'Students'], ['pasniedzejs', 'Pasniedzējs']], 'students');
        ls.setAttribute('aria-label', 'Loma kursā');
        var b = el('button', 'btn-cta btn-small', 'Pievienot'); b.type = 'submit';
        f.appendChild(us); f.appendChild(cs); f.appendChild(ps); f.appendChild(ls); f.appendChild(b);
        f.addEventListener('submit', function(e) {
            e.preventDefault();
            if (!us.value || !cs.value) return L.toast('Izvēlieties lietotāju un kursu.', true);
            api('POST', '/api/admin/enrollments', { user_id: Number(us.value), course_id: cs.value, period: ps.value || null, loma: ls.value })
                .then(function() { L.toast('Pievienots.'); return load(); }).catch(err);
        });
        return f;
    }

    // Nereģistrēto apmeklētāju (viesu) statistika: unikāli apmeklētāji dienā + lapu skatījumi
    function viesuKartites() {
        var box = el('div', 'admin-summary');
        var v = state.viesi;
        if (!v) { box.appendChild(el('p', 'muted', 'Viesu statistika vēl nav pieejama.')); return box; }
        [['Šodien', v.sodien], ['7 dienās', v.d7], ['30 dienās', v.d30], ['Kopā', v.kopa]].forEach(function(x) {
            var card = el('div', 'summary-card');
            card.appendChild(el('strong', '', 'Viesi · ' + x[0]));
            card.appendChild(el('div', '', 'Apmeklējumi: ' + ((x[1] && x[1].apmekletaji) || 0)));
            card.appendChild(el('div', 'muted', 'Lapu skatījumi: ' + ((x[1] && x[1].skatijumi) || 0)));
            box.appendChild(card);
        });
        return box;
    }

    function usersTab() {
        var frag = document.createDocumentFragment();
        frag.appendChild(el('p', 'muted', 'Nereģistrēti apmeklētāji (bez sīkdatnēm; viens apmeklējums = viens apmeklētājs dienā):'));
        frag.appendChild(viesuKartites());
        var t = tableWrap(['', 'Vārds', 'E-pasts', 'Loma (visi kursi)', 'Tālrunis', 'Reģistrējies', 'Pēdējā ienākšana', 'Pēdējais apmeklējums', 'Ienākšanas', 'Kursi']);
        var q = state.q.toLowerCase();
        state.users.filter(function(u) {
            return !q || ((u.name || '') + ' ' + u.email + ' ' + (u.phone || '')).toLowerCase().indexOf(q) >= 0;
        }).forEach(function(u) {
            var tr = el('tr');
            var av;
            if (u.picture) { av = el('img', 'user-avatar'); av.src = u.picture; av.alt = ''; av.referrerPolicy = 'no-referrer'; }
            else av = el('span', 'user-avatar user-avatar-ph', (u.name || u.email || '?').charAt(0).toUpperCase());
            td(tr, av);
            td(tr, u.name); td(tr, u.email);
            // Loma: Pasniedzējs var rediģēt grupu kursu telpas (kursa-telpa.html); administrators vienmēr ir pasniedzējs
            var loma = select([['students', 'Students'], ['pasniedzejs', 'Pasniedzējs']], u.loma || 'students', function(v) {
                api('PATCH', '/api/admin/lietotaji/' + u.id + '/loma', { loma: v }).then(function() { u.loma = v; L.toast('Loma nomainīta: ' + (v === 'pasniedzejs' ? 'Pasniedzējs' : 'Students')); }).catch(err);
            });
            loma.setAttribute('aria-label', 'Loma: ' + (u.name || u.email));
            td(tr, loma);
            td(tr, u.phone);
            td(tr, fmt(u.created_at)); td(tr, fmt(u.last_login_at, true)); td(tr, fmt(u.last_seen_at, true));
            td(tr, String(u.login_count || 0));
            var cell = el('div', 'summary-chips');
            (u.enrollments || []).forEach(function(e) {
                cell.appendChild(el('span', 'badge badge-' + (irPasn(e) ? 'pasn' : e.status), (e.course_name || courseName(e.course_id)) + (e.period_start ? ' (' + lvD(e.period_start) + ')' : '') + ' · ' + (irPasn(e) ? 'Pasniedzējs' : (L.STATUSI[e.status] || e.status))));
            });
            td(tr, cell.childNodes.length ? cell : '—');
            t.body.appendChild(tr);
        });
        frag.appendChild(t.wrap);
        return frag;
    }

    // Kursu dalībnieki = uzņemti (apmaksājuši un reģistrēti); pārējie paliek «Pieteikumos»
    var DAL_ST = ['uznemts', 'sacis', 'pabeidzis'];
    function irDal(e) { return !irPasn(e) && DAL_ST.indexOf(e.status) >= 0; }
    // Kursa pasniedzējs: nav students — bez statusa, apmaksas un rēķiniem, rāda tikai cilnē «Pasniedzēji»
    function irPasn(e) { return e.loma === 'pasniedzejs'; }
    function irPiet(e) { return !irPasn(e) && !irDal(e); }
    function tabST(tab) { return ST.filter(function(s) { return (DAL_ST.indexOf(s) >= 0) === (tab === 'dal'); }); }

    function enrTab(dal) {
        var t = tableWrap(['Lietotājs', 'Kurss', 'Loma', 'Atlaide', 'Grupa', 'Statuss', 'Rēķins', 'Apmaksāts', 'Apmaksas datums', 'Piezīmes', 'Iesniegts', '']);
        var q = state.q.toLowerCase();
        var rows = state.enr.filter(function(e) {
            return !irPasn(e) && irDal(e) === !!dal && (!state.fc || e.course_id === state.fc) && (!state.fs || e.status === state.fs) &&
                (!state.fp || (state.fp === '-' ? !e.period_start : e.period_start === state.fp)) &&
                (!q || (eName(e) + ' ' + eEmail(e)).toLowerCase().indexOf(q) >= 0);
        });
        if (!rows.length) {
            var tukss = el('tr'), tc = el('td', 'muted', dal ? 'Nav neviena dalībnieka ar šiem filtriem.' : 'Nav jaunu pieteikumu.');
            tc.colSpan = 12; tukss.appendChild(tc); t.body.appendChild(tukss);
        }
        rows.forEach(function(e) {
            var tr = el('tr');
            var who = el('div'); who.appendChild(el('strong', '', eName(e))); who.appendChild(el('div', 'muted', eEmail(e)));
            td(tr, who);
            td(tr, e.course_name || courseName(e.course_id));
            td(tr, lomaSelect(e));
            td(tr, [e.atlaides_kods ? '−' + e.atlaide_proc + ' % · ' + e.atlaides_kods : '', e.davanu_summa ? 'Dāvanu karte −' + eurS(e.davanu_summa) : ''].filter(Boolean).join(' · ') || '—');
            td(tr, periodaSelect(e.course_id, e.period_start, function(v) {
                api('PATCH', '/api/admin/enrollments/' + e.id, { period: v || null }).then(function(r) {
                    var n = (r && r.enrollment) || {};
                    e.period_start = n.period_start || null; e.period_end = n.period_end || null; e.period_days = n.period_days || null;
                    L.toast('Grupa saglabāta.'); render();
                }).catch(function(x) { err(x); render(); });
            }));
            td(tr, select(ST.map(function(s) { return [s, L.STATUSI[s]]; }), e.status, function(v) {
                api('PATCH', '/api/admin/enrollments/' + e.id, { status: v }).then(function() {
                    var bija = irDal(e); e.status = v;
                    if (bija !== irDal(e)) L.toast(irDal(e) ? 'Pārcelts uz «Kursu dalībnieki».' : 'Pārcelts uz «Pieteikumi».');
                    render();
                }).catch(function(x) { err(x); render(); });
            }));
            td(tr, rekinaSuna(e));
            var cb = el('input'); cb.type = 'checkbox'; cb.checked = !!e.paid;
            cb.addEventListener('change', function() {
                api('PATCH', '/api/admin/enrollments/' + e.id, { paid: cb.checked }).then(function(r) {
                    e.paid = cb.checked ? 1 : 0;
                    e.paid_at = (r && r.paid_at !== undefined) ? r.paid_at : (cb.checked ? new Date().toISOString() : null);
                    render();
                }).catch(function(x) { err(x); cb.checked = !cb.checked; });
            });
            td(tr, cb, 'center');
            td(tr, fmt(e.paid_at));
            var note = el('input'); note.type = 'text'; note.value = e.notes || ''; note.maxLength = 500;
            note.addEventListener('blur', function() {
                if (note.value === (e.notes || '')) return;
                api('PATCH', '/api/admin/enrollments/' + e.id, { notes: note.value })
                    .then(function() { e.notes = note.value; L.toast('Saglabāts.'); }).catch(err);
            });
            td(tr, note);
            td(tr, fmt(e.created_at));
            var del = el('button', 'btn-link btn-danger', 'Dzēst'); del.type = 'button';
            del.addEventListener('click', function() {
                if (!confirm('Dzēst pieteikumu: ' + eName(e) + ' — ' + (e.course_name || courseName(e.course_id)) + '?')) return;
                api('DELETE', '/api/admin/enrollments/' + e.id).then(function() {
                    state.enr = state.enr.filter(function(x) { return x.id !== e.id; }); render();
                }).catch(err);
            });
            td(tr, del);
            t.body.appendChild(tr);
        });
        return t.wrap;
    }

    // Lomas maiņa pārceļ ierakstu starp «Pasniedzēji» un studentu cilnēm
    function lomaSelect(e) {
        var lm = select([['students', 'Students'], ['pasniedzejs', 'Pasniedzējs']], e.loma || 'students', function(v) {
            api('PATCH', '/api/admin/enrollments/' + e.id, { loma: v }).then(function(r) {
                var n = (r && r.enrollment) || {};
                e.loma = v; if (n.status) e.status = n.status;
                L.toast(v === 'pasniedzejs' ? 'Pārcelts uz «Pasniedzēji».' : 'Loma kursā: Students');
                render();
            }).catch(function(x) { err(x); render(); });
        });
        lm.setAttribute('aria-label', 'Loma kursā: ' + eName(e));
        return lm;
    }

    // Kursu pasniedzēji: redz visus kursa materiālus (grupu kursa telpa / e-kurss bez slēgumiem), nemaksā
    function pasnTab() {
        var t = tableWrap(['Pasniedzējs', 'Kurss', 'Loma', 'Piekļuve', 'Piezīmes', 'Pievienots', '']);
        var q = state.q.toLowerCase();
        var rows = state.enr.filter(function(e) {
            return irPasn(e) && e.status !== 'atteicies' && (!state.fc || e.course_id === state.fc) &&
                (!q || (eName(e) + ' ' + eEmail(e)).toLowerCase().indexOf(q) >= 0);
        });
        if (!rows.length) {
            var tukss = el('tr'), tc = el('td', 'muted', 'Nav neviena kursa pasniedzēja. Pievieno: «Pievienot kursam» → loma «Pasniedzējs».');
            tc.colSpan = 7; tukss.appendChild(tc); t.body.appendChild(tukss);
        }
        rows.forEach(function(e) {
            var tr = el('tr');
            var who = el('div'); who.appendChild(el('strong', '', eName(e))); who.appendChild(el('div', 'muted', eEmail(e)));
            td(tr, who);
            td(tr, e.course_name || courseName(e.course_id));
            td(tr, lomaSelect(e));
            var a = el('a', 'btn-link', e.veids === 'ekurss' ? 'E-kurss (visas nodarbības)' : 'Kursa telpa');
            a.href = e.veids === 'ekurss' ? 'macibas.html?k=' + encodeURIComponent(e.course_id) : 'kursa-telpa.html?k=' + encodeURIComponent(e.course_id);
            td(tr, a);
            var note = el('input'); note.type = 'text'; note.value = e.notes || ''; note.maxLength = 500;
            note.addEventListener('blur', function() {
                if (note.value === (e.notes || '')) return;
                api('PATCH', '/api/admin/enrollments/' + e.id, { notes: note.value })
                    .then(function() { e.notes = note.value; L.toast('Saglabāts.'); }).catch(err);
            });
            td(tr, note);
            td(tr, fmt(e.created_at));
            var del = el('button', 'btn-link btn-danger', 'Noņemt'); del.type = 'button';
            del.addEventListener('click', function() {
                if (!confirm('Noņemt pasniedzēju: ' + eName(e) + ' — ' + (e.course_name || courseName(e.course_id)) + '?')) return;
                api('DELETE', '/api/admin/enrollments/' + e.id).then(function() {
                    state.enr = state.enr.filter(function(x) { return x.id !== e.id; }); render();
                }).catch(err);
            });
            td(tr, del);
            t.body.appendChild(tr);
        });
        return t.wrap;
    }

    // ---------- RĒĶINI (redaktors: rekins.html) ----------
    var REK_ST = { melnraksts: ['Melnraksts', ''], nosutits: ['Nosūtīts', 'badge-uznemts'], daleji: ['Daļēji apmaksāts', 'badge-pieteicies'], apmaksats: ['Apmaksāts', 'badge-paid'] };
    function eurS(n) { return (Number(n) || 0).toFixed(2).replace('.', ',') + ' EUR'; }
    function rekBadge(r) {
        var s = REK_ST[r.statuss] || REK_ST.melnraksts;
        var w = el('span', 'summary-chips');
        w.appendChild(el('span', 'badge ' + s[1], s[0] + (r.statuss === 'daleji' ? ' ' + r.apmaksatas + '/' + r.rindu : '')));
        if (r.kavets) w.appendChild(el('span', 'badge badge-atteicies', 'Kavēts'));
        return w;
    }
    // Pieteikumu tabulas šūna: esošie rēķini (saite + statuss) un saite jaunam rēķinam
    function rekinaSuna(e) {
        var box = el('div', 'rek-suna');
        state.rek.rekini.filter(function(r) { return r.enrollment_id === e.id; }).forEach(function(r) {
            var rinda = el('div');
            var a = el('a', '', 'Nr. ' + r.nr); a.href = 'rekins.html?id=' + r.id; rinda.appendChild(a);
            rinda.appendChild(document.createTextNode(' '));
            rinda.appendChild(rekBadge(r));
            box.appendChild(rinda);
        });
        var jauns = el('a', 'btn-link', box.childNodes.length ? '+ Vēl rēķins' : 'Izrakstīt rēķinu');
        jauns.href = 'rekins.html?pieteikums=' + e.id;
        box.appendChild(jauns);
        return box;
    }
    function rekTab() {
        var R = state.rek, wrap = el('div', 'ek-admin');
        var aug = el('div', 'ek-pogas');
        var jn = el('a', 'btn-cta btn-small', 'Jauns rēķins'); jn.href = 'rekins.html?jauns'; aug.appendChild(jn);
        aug.appendChild(el('span', 'muted', 'Nākamais Nr. ' + (R.nakamais_nr || '—') + '. Rēķinu pieteikumam izraksti cilnē «Pieteikumi».' + (R.epasts ? '' : ' E-pasta sūtīšana nav iestatīta.')));
        wrap.appendChild(aug);

        // Rekvizīti glabājas datubāzē (repozitorijs ir publisks)
        var rk = R.rekviziti || {};
        var det = el('details', 'ek-karte');
        if (!rk.konts) det.open = true;
        det.appendChild(el('summary', '', 'Rekvizīti rēķinam' + (rk.konts ? '' : ' — jāaizpilda!'))).style.cssText = 'font-weight:700;cursor:pointer';
        var f = el('form', 'ek-forma'), lauki = {};
        [['vards', 'Vārds, uzvārds (saņēmējs)'], ['pers_kods', 'Personas kods'], ['talrunis', 'Tālrunis'], ['epasts', 'E-pasts (klientu atbildes nonāk šeit)'], ['adrese', 'Adrese'],
         ['banka', 'Banka'], ['konts', 'Konta Nr. (IBAN)'], ['piezime', 'Piezīme rēķina apakšā'], ['pirmais_nr', 'Mazākais nākamā rēķina Nr.']].forEach(function(x) {
            var l = el('label', '', x[1]); var i = el('input', 'lauks'); i.type = x[0] === 'pirmais_nr' ? 'number' : 'text';
            i.value = rk[x[0]] == null ? '' : rk[x[0]]; lauki[x[0]] = i; l.appendChild(i); f.appendChild(l);
        });
        var sv = el('button', 'btn-cta', 'Saglabāt rekvizītus'); sv.type = 'submit'; f.appendChild(sv);
        f.addEventListener('submit', function(ev) {
            ev.preventDefault();
            var b = {}; Object.keys(lauki).forEach(function(k) { b[k] = lauki[k].value; });
            api('PUT', '/api/admin/rekviziti', b).then(function() { L.toast('Rekvizīti saglabāti.'); return load(); }).catch(err);
        });
        det.appendChild(f);
        wrap.appendChild(det);

        if (!R.rekini.length) { wrap.appendChild(el('p', 'register-intro', 'Rēķinu vēl nav.')); return wrap; }
        var t = tableWrap(['Nr.', 'Datums', 'Maksātājs', 'Kurss', 'Summa', 'Apmaksāts', 'Statuss', 'Nākamais termiņš', 'Nosūtīts', '']);
        var q = state.q.toLowerCase();
        R.rekini.filter(function(r) {
            return !q || ((r.m_vards || '') + ' ' + (r.m_firma && r.m_firma.nosaukums || '') + ' ' + (r.m_epasts || '') + ' ' + r.nr).toLowerCase().indexOf(q) >= 0;
        }).forEach(function(r) {
            var tr = el('tr');
            var a = el('a', '', r.nr); a.href = 'rekins.html?id=' + r.id; var s = el('strong'); s.appendChild(a); td(tr, s);
            td(tr, lvD(r.datums));
            var who = el('div'), fn = r.m_firma && r.m_firma.nosaukums; who.appendChild(el('strong', '', fn || r.m_vards || '—')); if (fn && r.m_vards) who.appendChild(el('div', 'muted', r.m_vards)); who.appendChild(el('div', 'muted', r.m_epasts || '')); td(tr, who);
            td(tr, r.kurss);
            td(tr, eurS(r.summa));
            td(tr, eurS(r.apmaksats));
            td(tr, rekBadge(r));
            var nak = (r.rindas || []).filter(function(x) { return !x.p && x.d; }).map(function(x) { return x.d; }).sort()[0];
            td(tr, nak ? lvD(nak) : '—');
            td(tr, r.nosutits_at ? fmt(r.nosutits_at, true) : 'Nav');
            var o = el('a', 'btn-link', 'Atvērt'); o.href = 'rekins.html?id=' + r.id; td(tr, o);
            t.body.appendChild(tr);
        });
        wrap.appendChild(t.wrap);
        return wrap;
    }

    // ---------- APLIECĪBAS (izsniegtās; veido apliecibas.html) ----------
    function aplTab() {
        var wrap = el('div', 'ek-admin'), aug = el('div', 'ek-pogas');
        var jn = el('a', 'btn-cta btn-small', 'Jauna apliecība'); jn.href = 'apliecibas.html'; aug.appendChild(jn);
        aug.appendChild(el('span', 'muted', 'Apliecība parādās šeit, kad lapā nospiež «Saglabāt PDF».'));
        wrap.appendChild(aug);
        if (!state.apl.length) { wrap.appendChild(el('p', 'register-intro', 'Izsniegtu apliecību vēl nav.')); return wrap; }
        var t = tableWrap(['Nr.', 'Vārds, uzvārds', 'Programma', 'Izsniegta', 'Labota', '']), q = state.q.toLowerCase();
        state.apl.filter(function(a) { return !q || (a.vards + ' ' + a.nr).toLowerCase().indexOf(q) >= 0; }).forEach(function(a) {
            var tr = el('tr');
            td(tr, el('strong', '', a.nr)); td(tr, a.vards); td(tr, a.programma);
            td(tr, fmt(a.izsniegta_at, true)); td(tr, a.labota_at ? fmt(a.labota_at, true) : '—');
            var d = el('div', 'ek-pogas');
            var o = el('a', 'btn-link', 'Atvērt'); o.href = 'apliecibas.html?id=' + a.id; d.appendChild(o);
            var x = el('button', 'btn-link', 'Dzēst'); x.type = 'button';
            x.addEventListener('click', function() {
                if (!confirm('Dzēst apliecības ierakstu Nr. ' + a.nr + ' (' + a.vards + ')? To nevar atsaukt. Jau saglabātais PDF paliek tev.')) return;
                api('DELETE', '/api/admin/apliecibas/' + a.id).then(function() { L.toast('Ieraksts dzēsts.'); return load(); }).catch(err);
            });
            d.appendChild(x); td(tr, d); t.body.appendChild(tr);
        });
        wrap.appendChild(t.wrap);
        return wrap;
    }

    // ---------- DĀVANU KARTES (Tirdziņš) ----------
    var DK_ST = { gaida: ['Gaida apmaksu', 'badge-pieteicies'], planota: ['Ieplānota', 'badge-sacis'], aktiva: ['Aktīva', 'badge-uznemts'], dalji: ['Daļēji izmantota', 'badge-sacis'], izmantota: ['Izmantota', 'badge-pabeidzis'], beigusies: ['Beigusies', 'badge-atteicies'], atcelta: ['Atcelta', 'badge-atteicies'] };
    var DK_PIEG = { epasts: 'E-pastā saņēmējam', velak: 'E-pastā vēlāk', pdf: 'PDF pircējam', pasts: 'Aploksnē' };
    function dkTab() {
        var wrap = el('div', 'ek-admin');
        var K = state.dk.kartes || [];
        var apm = K.filter(function(k) { return k.statuss !== 'gaida' && k.statuss !== 'atcelta'; });
        var sum = function(a, f) { return a.reduce(function(x, k) { return x + Number(f(k) || 0); }, 0); };
        var gaida = K.filter(function(k) { return k.statuss === 'gaida'; });
        var kpi = el('div', 'summary-chips');
        [['apmaksātas', apm.length + ' · ' + eurS(sum(apm, function(k) { return k.summa; }))],
         ['izmantots', eurS(sum(apm, function(k) { return k.summa - k.atlikums; }))],
         ['neizmantots atlikums (saistības)', eurS(sum(apm.filter(function(k) { return k.redzamais !== 'beigusies'; }), function(k) { return k.atlikums; }))],
         ['gaida apmaksu', gaida.length + ' · ' + eurS(sum(gaida, function(k) { return k.summa + (k.pasta_maksa || 0); }))]].forEach(function(x) {
            var c = el('span', 'badge'); c.style.gap = '6px'; c.appendChild(el('strong', '', x[1])); c.appendChild(el('span', '', x[0])); kpi.appendChild(c);
        });
        wrap.appendChild(kpi);
        wrap.appendChild(el('p', 'muted', 'Pasūtot karti, rēķins izveidojas un nosūtās pircējam automātiski. Kad nauda saņemta, atver rēķinu un atzīmē apmaksu — karte aktivizējas (derīga 12 mēnešus) un tiek piegādāta: saņēmējam e-pastā (uzreiz vai ieplānotajā laikā), pircējam PDF, vai tev atnāk ziņa izdrukāt un nosūtīt aploksnē.'));

        // Manuāli izveidota karte (balva / kompensācija) — uzreiz aktīva, bez rēķina
        var det = el('details', 'ek-karte');
        det.appendChild(el('summary', '', '+ Izveidot karti manuāli (balva, bez rēķina)')).style.cssText = 'font-weight:700;cursor:pointer';
        var f = el('form', 'ek-forma');
        var tips = select([['summa', 'Summa'], ['kurss', 'Kurss']], 'summa', function(v) { lk.hidden = v !== 'kurss'; ls.hidden = v !== 'summa'; });
        var lt = el('label', '', 'Veids'); lt.appendChild(tips); f.appendChild(lt);
        var ls = el('label', '', 'Summa (EUR)'); var summa = el('input', 'lauks'); summa.type = 'number'; summa.min = 1; summa.value = 50; ls.appendChild(summa); f.appendChild(ls);
        var lk = el('label', '', 'Kurss'); var kurss = select(state.courses.map(function(c) { return [c.id, c.name]; }), (state.courses[0] || {}).id || '', function() {}); lk.appendChild(kurss); lk.hidden = true; f.appendChild(lk);
        var ld = el('label', '', 'Noformējums'); var diz = select([['mezs', 'Mežs'], ['bordo', 'Jaungada'], ['papirs', 'Papīrs'], ['saulriets', 'Saulriets'], ['raksts', 'Raksts'], ['blazma', 'Ziemeļblāzma'], ['piekraste', 'Piekraste'], ['plava', 'Pļava'], ['fjords', 'Fjords']], 'mezs', function() {}); ld.appendChild(diz); f.appendChild(ld);
        var lkam = el('label', '', 'Kam'); var kam = el('input', 'lauks'); kam.maxLength = 24; lkam.appendChild(kam); f.appendChild(lkam);
        var lno = el('label', '', 'No kā'); var no = el('input', 'lauks'); no.maxLength = 24; no.value = 'Libertas'; lno.appendChild(no); f.appendChild(lno);
        var lz = el('label', '', 'Ziņa aizmugurē'); var zina = el('input', 'lauks'); zina.maxLength = 140; lz.appendChild(zina); f.appendChild(lz);
        var sb = el('button', 'btn-cta', 'Izveidot'); sb.type = 'submit'; f.appendChild(sb);
        f.addEventListener('submit', function(ev) {
            ev.preventDefault();
            api('POST', '/api/admin/davanas', { tips: tips.value, summa: Number(summa.value), course_id: kurss.value, dizains: diz.value, kam: kam.value, no: no.value, apsveikums: zina.value }).then(function(d) {
                L.toast('Karte izveidota: ' + d.karte.kods);
                window.open('davanu-karte.html?k=' + d.karte.token, '_blank', 'noopener');
                return load();
            }).catch(err);
        });
        det.appendChild(f);
        wrap.appendChild(det);

        if (!K.length) { wrap.appendChild(el('p', 'register-intro', 'Dāvanu karšu vēl nav.')); return wrap; }
        var t = tableWrap(['Pasūtīta', 'Pircējs', 'Kam', 'Vērtība', 'Atlikums', 'Statuss', 'Piegāde', 'Kods', 'Derīga līdz', 'Rēķins', '']);
        var q = state.q.toLowerCase();
        K.filter(function(k) {
            return !q || [k.pirceja_vards, k.pirceja_epasts, k.kam, k.no_ka, k.kods, k.sanemeja_epasts].join(' ').toLowerCase().indexOf(q) >= 0;
        }).forEach(function(k) {
            var tr = el('tr');
            td(tr, fmt(k.created_at, true));
            var who = el('div'); who.appendChild(el('strong', '', k.pirceja_vards || '—')); who.appendChild(el('div', 'muted', (k.pirceja_epasts || '') + (k.user_id ? '' : ' · viesis'))); td(tr, who);
            var kamD = el('div'); kamD.appendChild(el('strong', '', k.kam || '—')); kamD.appendChild(el('div', 'muted', 'no ' + (k.no_ka || '—'))); td(tr, kamD);
            td(tr, k.tips === 'kurss' ? (k.kursa_nosaukums || k.course_id) + ' (' + eurS(k.summa) + ')' : eurS(k.summa));
            td(tr, k.tips === 'kurss' ? (k.atlikums > 0 ? 'neizmantota' : 'izmantota') : eurS(k.atlikums));
            var st = DK_ST[k.redzamais] || DK_ST.gaida; td(tr, el('span', 'badge ' + st[1], st[0]));
            var pg = el('div'); pg.appendChild(el('span', '', DK_PIEG[k.piegade] || k.piegade));
            var pinf = k.piegade === 'velak' ? (k.sanemeja_epasts + ' · ' + fmt(k.sutit_at, true)) : k.piegade === 'epasts' ? k.sanemeja_epasts : k.piegade === 'pasts' ? k.adrese : '';
            if (pinf) pg.appendChild(el('div', 'muted', pinf));
            if (k.nosutita_at) pg.appendChild(el('div', 'muted', 'Nosūtīta ' + fmt(k.nosutita_at, true)));
            else if (k.statuss === 'aktiva') pg.appendChild(el('div', 'muted', 'Vēl nav nosūtīta'));
            td(tr, pg);
            td(tr, k.statuss === 'gaida' ? '—' : k.kods);
            td(tr, lvD(k.derigs_lidz));
            if (k.rekins_id) { var ra = el('a', 'btn-link', 'Nr. ' + (k.rekins_nr || k.rekins_id)); ra.href = 'rekins.html?id=' + k.rekins_id; td(tr, ra); } else td(tr, 'bez rēķina');
            var act = el('div', 'summary-chips');
            var o = el('a', 'btn-link', 'Karte'); o.href = 'davanu-karte.html?k=' + k.token; o.target = '_blank'; o.rel = 'noopener'; act.appendChild(o);
            if (k.statuss === 'aktiva' && k.piegade === 'pasts' && !k.nosutita_at) {
                var ns = el('button', 'btn-link', 'Nosūtīta'); ns.type = 'button'; ns.title = 'Atzīmē, kad aploksne nosūtīta';
                ns.addEventListener('click', function() { api('PATCH', '/api/admin/davanas/' + k.id, { nosutita: true }).then(load).catch(err); });
                act.appendChild(ns);
            }
            if (k.statuss === 'aktiva' && k.piegade !== 'pasts' && k.rekins_id) {
                var sv = el('button', 'btn-link', k.piegade === 'velak' && !k.nosutita_at ? 'Sūtīt tagad' : 'Sūtīt vēlreiz'); sv.type = 'button';
                sv.addEventListener('click', function() { api('POST', '/api/admin/davanas/' + k.id + '/sutit').then(function() { L.toast('Karte nosūtīta.'); return load(); }).catch(err); });
                act.appendChild(sv);
            }
            if (k.statuss === 'aktiva') {
                var pag = el('button', 'btn-link', 'Pagarināt'); pag.type = 'button';
                pag.addEventListener('click', function() {
                    var v = prompt('Jauns derīguma datums (GGGG-MM-DD):', k.derigs_lidz || '');
                    if (v) api('PATCH', '/api/admin/davanas/' + k.id, { derigs_lidz: v.trim() }).then(load).catch(err);
                });
                act.appendChild(pag);
            }
            if ((k.statuss === 'gaida' || k.statuss === 'aktiva') && Number(k.atlikums) === Number(k.summa) && !k.izmantojumi) {
                var at = el('button', 'btn-link btn-danger', 'Atcelt'); at.type = 'button';
                at.addEventListener('click', function() {
                    if (!confirm('Atcelt dāvanu karti (' + (k.kam || '') + ')? Kodu vairs nevarēs izmantot. Rēķins paliek — to izdzēs vai labo atsevišķi.')) return;
                    api('PATCH', '/api/admin/davanas/' + k.id, { statuss: 'atcelta' }).then(load).catch(err);
                });
                act.appendChild(at);
            }
            td(tr, act);
            t.body.appendChild(tr);
        });
        wrap.appendChild(t.wrap);
        return wrap;
    }

    // ---------- E-KURSI: iestatījumi + dalībnieki ----------
    function ekDienas(iso) { return iso ? Math.ceil((Date.parse(iso) - Date.now()) / 86400000) : null; }
    function ekTab() {
        var wrap = el('div', 'ek-admin');
        if (!state.ek.kursi.length) { wrap.appendChild(el('p', 'register-intro', 'E-kursu vēl nav. Saturu augšupielādē ar node riki/ek-augsupladet.mjs <kurss> --remote.')); return wrap; }
        state.ek.kursi.forEach(function(c) {
            var bloks = el('section', 'ek-iest'); bloks.style.marginBottom = 'var(--sp-7)';
            var f = el('form', 'ek-karte ek-forma');
            f.appendChild(el('h3', '', c.name)).style.cssText = 'margin:0;font-size:1.1rem';
            f.appendChild(el('p', 'muted', (c.nodarbibas || 0) + ' nodarbības augšupielādētas' + (c.versija ? ' · ' + fmt(c.versija, true) : ''))).style.margin = '0';
            var lauki = {};
            [['price_eur', 'Cena', 'EUR', 0.01], ['ek_dienas', 'Piekļuves ilgums', 'dienas', 1], ['ek_meginajumi', 'Eksāmena mēģinājumi', 'reizes', 1],
             ['ek_pauze_h', 'Pauze starp mēģinājumiem', 'h', 1], ['ek_papildu_cena', 'Konsultācijas / papildu mēģinājumu cena', 'EUR', 0.01]].forEach(function(x) {
                var l = el('label', '', x[1]); var s = el('span', 'ar-vien');
                var i = el('input', 'lauks'); i.type = 'number'; i.step = String(x[3]); i.min = '0'; i.value = c[x[0]] == null ? '' : c[x[0]];
                lauki[x[0]] = i; s.appendChild(i); s.appendChild(document.createTextNode(' ' + x[2])); l.appendChild(s); f.appendChild(l);
            });
            var al = el('label'); al.style.cssText = 'display:flex;gap:10px;align-items:center;font-weight:400';
            var ac = el('input'); ac.type = 'checkbox'; ac.checked = !!c.active; ac.style.cssText = 'width:20px;height:20px';
            al.appendChild(ac); al.appendChild(document.createTextNode('Kurss redzams lapā «Kursi» un pērkams')); f.appendChild(al);
            f.appendChild(el('small', 'muted', 'Piekļuves ilgums attiecas uz jaunām apmaksām; esošajiem dalībniekiem termiņu maini tabulā.'));
            var sv = el('button', 'btn-cta', 'Saglabāt'); sv.type = 'submit'; f.appendChild(sv);
            var sa = el('div', 'ek-pogas');
            var pv = el('a', 'btn-link', 'Priekšskatīt kursu'); pv.href = 'macibas.html?k=' + c.id; pv.target = '_blank'; sa.appendChild(pv);
            var ap = el('a', 'btn-link', 'Apraksta lapa'); ap.href = 'ek-kurss.html?k=' + c.id; ap.target = '_blank'; sa.appendChild(ap);
            f.appendChild(sa);
            f.addEventListener('submit', function(e) {
                e.preventDefault();
                var b = { active: ac.checked };
                Object.keys(lauki).forEach(function(k) { if (lauki[k].value !== '') b[k] = Number(lauki[k].value); });
                api('PATCH', '/api/admin/ek/kursi/' + c.id, b).then(function() { L.toast('Saglabāts.'); return load(); }).catch(err);
            });
            bloks.appendChild(f);

            var k2 = el('div', 'ek-karte');
            var dal = state.ek.dalibnieki.filter(function(d) { return d.course_id === c.id; });
            k2.appendChild(el('h3', '', 'Dalībnieki (' + dal.length + ')')).style.cssText = 'margin:0 0 10px;font-size:1.1rem';
            var t = tableWrap(['Dalībnieks', 'Apmaksāts', 'Piekļuve līdz', 'Progress', 'Eksāmens', 'Sertifikāts']);
            dal.forEach(function(d) {
                var tr = el('tr');
                var who = el('div'); who.appendChild(el('strong', '', d.name || '')); who.appendChild(el('div', 'muted', d.email)); td(tr, who);
                var cb = el('input'); cb.type = 'checkbox'; cb.checked = !!d.paid;
                cb.addEventListener('change', function() {
                    if (!confirm(cb.checked ? 'Atzīmēt apmaksu? Piekļuve sāksies šodien (' + (c.ek_dienas || 90) + ' dienas).' : 'Noņemt apmaksas atzīmi?')) { cb.checked = !cb.checked; return; }
                    api('PATCH', '/api/admin/enrollments/' + d.id, { paid: cb.checked }).then(function() { L.toast('Saglabāts.'); return load(); }).catch(function(x) { err(x); cb.checked = !cb.checked; });
                });
                td(tr, cb, 'center');
                var lc = el('div');
                if (d.ek_lidz) {
                    var di = el('input'); di.type = 'date'; di.value = d.ek_lidz.slice(0, 10); di.setAttribute('aria-label', 'Piekļuve līdz');
                    di.addEventListener('change', function() { api('PATCH', '/api/admin/ek/dalibnieki/' + d.id, { ek_lidz: di.value }).then(function() { L.toast('Termiņš saglabāts.'); return load(); }).catch(err); });
                    lc.appendChild(di);
                    var dn = ekDienas(d.ek_lidz);
                    if (dn < 0) lc.appendChild(el('span', 'ek-statuss ek-statuss--err', 'Beidzies'));
                    else if (dn <= 7) lc.appendChild(el('span', 'ek-statuss ek-statuss--warn', 'Beidzas pēc ' + dn + ' d.'));
                } else lc.appendChild(el('span', 'ek-statuss ek-statuss--warn', 'Gaida apmaksu'));
                td(tr, lc);
                var pr = el('div'); var pb = el('span', 'ek-progress'); var ps = el('span'); ps.style.width = (c.nodarbibas ? Math.round(d.nokartotas / c.nodarbibas * 100) : 0) + '%'; pb.appendChild(ps); pr.appendChild(pb); pr.appendChild(document.createTextNode(d.nokartotas + '/' + (c.nodarbibas || 0))); td(tr, pr);
                var limits = d.ek_eks_limits != null ? d.ek_eks_limits : (c.ek_meginajumi || 3);
                var ek = el('div');
                ek.appendChild(el('span', d.eks_izmantoti >= limits && !d.sertifikats && (d.eks_labakais || 0) < 80 ? 'ek-statuss ek-statuss--err' : '', d.eks_izmantoti + '/' + limits + (d.eks_labakais != null ? ' · ' + d.eks_labakais + ' %' : '')));
                if (d.ek_pieprasijums) ek.appendChild(el('div', 'ek-statuss ek-statuss--warn', 'Pieprasa: ' + (d.ek_pieprasijums === 'konsultacija' ? 'konsultāciju' : 'mēģinājumus') + ' · ' + fmt(d.ek_pieprasijums_at)));
                if (d.eks_izmantoti >= limits || d.ek_pieprasijums) {
                    var plus = el('button', 'btn-link', '+' + (c.ek_meginajumi || 3) + ' mēģinājumi (apmaksāts)'); plus.type = 'button';
                    plus.addEventListener('click', function() {
                        if (!confirm('Pievienot ' + (c.ek_meginajumi || 3) + ' eksāmena mēģinājumus (' + (d.name || d.email) + ')?')) return;
                        api('PATCH', '/api/admin/ek/dalibnieki/' + d.id, { papildu_meginajumi: true }).then(function() { L.toast('Pievienots.'); return load(); }).catch(err);
                    });
                    ek.appendChild(plus);
                }
                td(tr, ek);
                if (d.sertifikats) { var sa2 = el('a', '', d.sertifikats); sa2.href = 'sertifikats.html?kods=' + d.sertifikats; sa2.target = '_blank'; td(tr, sa2); } else td(tr, '—');
                t.body.appendChild(tr);
            });
            k2.appendChild(t.wrap);
            bloks.appendChild(k2);
            wrap.appendChild(bloks);
        });
        return wrap;
    }

    // ---------- ADVENTE: dalībnieki, kodu izmantošana, izloze ----------
    function advTab() {
        var A = state.adv || { dalibnieki: [], kodi: [] };
        var wrap = el('div', 'ek-admin');
        var cemp = A.dalibnieki.filter(function(d) { return d.laika === 24; });
        var k1 = el('div', 'ek-karte');
        k1.appendChild(el('h3', '', 'Izloze (' + cemp.length + ' atvēruši visas 24 savā dienā)')).style.cssText = 'margin:0 0 10px;font-size:1.1rem';
        if (A.izloze) {
            k1.appendChild(el('p', '', 'Uzvarētājs: ' + (A.izloze.name || '') + ' <' + A.izloze.email + '> · izlozēts ' + fmt(A.izloze.at) + ' no ' + A.izloze.dalibnieki + ' dalībniekiem.'));
            var at = el('button', 'btn-link btn-danger', 'Atcelt izlozi (testam)'); at.type = 'button';
            at.addEventListener('click', function() {
                if (!confirm('Dzēst izlozes rezultātu?')) return;
                api('DELETE', '/api/admin/advente/izloze').then(function(d) { state.adv = d; render(); }).catch(err);
            });
            k1.appendChild(at);
        } else {
            var iz = el('button', 'btn-cta', 'Veikt izlozi'); iz.type = 'button';
            iz.addEventListener('click', function() {
                if (!confirm('Izlozēt galveno balvu starp ' + cemp.length + ' dalībniekiem? Rezultātu saglabās.')) return;
                api('POST', '/api/admin/advente/izloze' + location.search.replace(/^\?advente=/, '?diena=')).then(function(d) { state.adv = d; render(); }).catch(err);
            });
            k1.appendChild(iz);
            k1.appendChild(el('p', 'muted', 'Pieejama pēc 24. decembra. Piedalās tikai tie, kas katras durvis atvēra tieši savā dienā (administratori netiek skaitīti). Uzvarētāju izvēlas serveris nejauši.'));
        }
        wrap.appendChild(k1);
        var k2 = el('div', 'ek-karte');
        k2.appendChild(el('h3', '', 'Izmantotie kodi pieteikumos')).style.cssText = 'margin:0 0 10px;font-size:1.1rem';
        k2.appendChild(el('p', '', A.kodi.length ? A.kodi.map(function(k) { return k.kods + ': ' + k.skaits; }).join(' · ') : 'Vēl nav.'));
        wrap.appendChild(k2);
        var t = tableWrap(['Dalībnieks', 'Atvērtas durvis', 'Savā dienā', 'Pēdējoreiz']);
        var q = state.q.toLowerCase();
        A.dalibnieki.filter(function(d) { return !q || ((d.name || '') + ' ' + d.email).toLowerCase().indexOf(q) >= 0; }).forEach(function(d) {
            var tr = el('tr');
            var who = el('div'); who.appendChild(el('strong', '', d.name || '')); who.appendChild(el('div', 'muted', d.email)); td(tr, who);
            td(tr, d.atvertas + '/24');
            td(tr, d.laika + '/24' + (d.laika === 24 ? ' ★' : ''));
            td(tr, fmt(d.pedeja));
            t.body.appendChild(tr);
        });
        wrap.appendChild(t.wrap);
        return wrap;
    }

    // ---------- APTAUJA: kopsavilkums pa jautājumiem, CSV, izloze ----------
    function aptOpc(q, v) {
        var o = (q.opc || []).filter(function(x) { return x.v === v; })[0];
        return o ? o.t : v;
    }
    function aptVertiba(q, a) {
        var v = a[q.id];
        if (v === undefined) return '';
        if (Array.isArray(v)) return v.map(function(x) { return aptOpc(q, x); }).join('; ');
        if (q.opc) return aptOpc(q, v);
        return String(v);
    }
    function aptCsv() {
        var A = state.apt.atbildes, J = AJ.JAUTAJUMI.filter(function(q) { return q.tips !== 'info' && q.tips !== 'epasts'; });
        var kol = [['id', 'ID'], ['datums', 'Datums'], ['epasts', 'E-pasts'], ['izloze', 'Izloze'], ['jaunumi', 'Jaunumi']];
        J.forEach(function(q) {
            kol.push([q.id, q.nr + ' ' + q.teksts]);
            if ((q.opc || []).some(function(o) { return o.cits; })) kol.push([q.id + '_cits', q.nr + ' (cits)']);
            if (q.komentars) kol.push([q.id + '_k', q.nr + ' (komentārs)']);
        });
        function sun(x) { x = String(x == null ? '' : x); return /[";\n\r]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }
        var rindas = [kol.map(function(k) { return sun(k[1]); }).join(';')];
        A.slice().reverse().forEach(function(r) {
            rindas.push(kol.map(function(k) {
                if (k[0] === 'id') return r.id;
                if (k[0] === 'datums') return sun(fmt(r.created_at, true));
                if (k[0] === 'epasts') return sun(r.epasts || '');
                if (k[0] === 'izloze' || k[0] === 'jaunumi') return r[k[0]] ? 'jā' : '';
                var q = J.filter(function(x) { return x.id === k[0]; })[0];
                return sun(q ? aptVertiba(q, r.atbildes) : (r.atbildes[k[0]] || ''));
            }).join(';'));
        });
        var blob = new Blob(['﻿' + rindas.join('\r\n')], { type: 'text/csv;charset=utf-8' });
        var a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'libertas-aptauja-' + new Date().toISOString().slice(0, 10) + '.csv';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function() { URL.revokeObjectURL(a.href); }, 1000);
    }
    function aptJosla(teksts, n, kopa) {
        var w = el('div', 'apt-adm-rinda');
        var pct = kopa ? Math.round(n / kopa * 100) : 0;
        w.appendChild(el('span', 'apt-adm-nos', teksts));
        var b = el('span', 'apt-adm-josla'); var f = el('span'); f.style.width = pct + '%'; b.appendChild(f);
        w.appendChild(b);
        w.appendChild(el('span', 'apt-adm-sk', n + ' · ' + pct + '%'));
        return w;
    }
    function aptTeksti(virs, arr) {
        if (!arr.length) return null;
        var d = el('details', 'apt-adm-teksti');
        d.appendChild(el('summary', '', virs + ' (' + arr.length + ')'));
        var ul = el('ul');
        arr.forEach(function(t) { ul.appendChild(el('li', '', t)); });
        d.appendChild(ul);
        return d;
    }
    // Viena jautājuma kopsavilkuma kartīte (Aptauja un Kursu anketas)
    function aptJautajums(q, A) {
        var ar = A.filter(function(r) { var v = r.atbildes[q.id]; return v !== undefined && v !== '' && !(Array.isArray(v) && !v.length); });
        var k = el('div', 'ek-karte apt-adm-jaut');
        k.appendChild(el('h4', '', q.nr + ' ' + q.teksts));
        k.appendChild(el('p', 'muted', 'Atbildēja: ' + ar.length));
        if (q.opc) {
            q.opc.forEach(function(o) {
                var n = ar.filter(function(r) { var v = r.atbildes[q.id]; return Array.isArray(v) ? v.indexOf(o.v) >= 0 : v === o.v; }).length;
                k.appendChild(aptJosla(o.t, n, ar.length));
            });
            var c = aptTeksti('Citas atbildes / paskaidrojumi', A.map(function(r) { return r.atbildes[q.id + '_cits']; }).filter(Boolean));
            if (c) k.appendChild(c);
        } else if (q.tips === 'skala' || q.tips === 'zvaigznes' || q.tips === 'nps') {
            var sk = ar.map(function(r) { return r.atbildes[q.id]; });
            var vid = sk.length ? (sk.reduce(function(s, x) { return s + x; }, 0) / sk.length) : 0;
            var t = 'Vidēji: ' + vid.toFixed(1).replace('.', ',');
            if (q.tips === 'nps' && sk.length) {
                var pr = sk.filter(function(x) { return x >= 9; }).length, de = sk.filter(function(x) { return x <= 6; }).length;
                t += ' · NPS: ' + Math.round((pr - de) / sk.length * 100) + ' (ieteicēji ' + pr + ', kritiķi ' + de + ')';
            }
            k.appendChild(el('p', 'apt-adm-vid', t));
            for (var n = q.tips === 'nps' ? 0 : 1; n <= (q.tips === 'nps' ? 10 : 5); n++) {
                k.appendChild(aptJosla(String(n), sk.filter(function(x) { return x === n; }).length, sk.length));
            }
            var km = aptTeksti('Komentāri', A.map(function(r) { return r.atbildes[q.id + '_k']; }).filter(Boolean));
            if (km) k.appendChild(km);
        } else {
            var tx = aptTeksti('Atbildes', ar.map(function(r) { return r.atbildes[q.id]; }));
            if (tx) { tx.open = true; k.appendChild(tx); }
        }
        return k;
    }
    function aptTab() {
        var P = state.apt || { atbildes: [], izloze: [] }, A = P.atbildes;
        var wrap = el('div', 'ek-admin');
        if (!AJ) { wrap.appendChild(el('p', 'muted', 'Neizdevās ielādēt jautājumus.')); return wrap; }

        // Izloze
        var dal = A.filter(function(r) { return r.epasts && r.izloze; }).length;
        var k1 = el('div', 'ek-karte');
        k1.appendChild(el('h3', '', 'Izloze: 3 dāvanas no Tenerifes · dalībnieki ar e-pastu: ' + dal)).style.cssText = 'margin:0 0 10px;font-size:1.1rem';
        if (P.izloze.length) {
            var ol = el('ol');
            P.izloze.forEach(function(u) {
                var li = el('li', '', u.epasts + ' · ' + (u.nosutits === 1 ? '✓ vēstule nosūtīta' : u.nosutits === 0 ? '✗ vēstule netika nosūtīta' : 'vēstule nav sūtīta'));
                if (u.nosutits !== 1) {
                    var sv = el('button', 'btn-link', 'Nosūtīt vēstuli'); sv.type = 'button'; sv.style.marginLeft = '8px';
                    sv.addEventListener('click', function() {
                        sv.disabled = true;
                        api('POST', '/api/admin/aptauja/izloze/' + u.vieta + '/sutit').then(function(d) { state.apt = d; render(); }).catch(err);
                    });
                    li.appendChild(sv);
                }
                ol.appendChild(li);
            });
            k1.appendChild(ol);
            k1.appendChild(el('p', 'muted', 'Izlozēts ' + fmt(P.izloze[0].at, true) + ' no ' + P.izloze[0].dalibnieki + ' dalībniekiem.'));
            var at = el('button', 'btn-link btn-danger', 'Atcelt izlozi'); at.type = 'button';
            at.addEventListener('click', function() {
                if (!confirm('Dzēst izlozes rezultātu?')) return;
                api('DELETE', '/api/admin/aptauja/izloze').then(function(d) { state.apt = d; render(); }).catch(err);
            });
            k1.appendChild(at);
        } else {
            var iz = el('button', 'btn-cta', 'Izlozēt 3 uzvarētājus'); iz.type = 'button';
            iz.disabled = !dal;
            iz.addEventListener('click', function() {
                var agri = Date.now() < Date.parse(AJ.BEIGAS) ? '\n\nUZMANĪBU: aptauja vēl nav beigusies (' + fmt(AJ.BEIGAS) + ').' : '';
                if (!confirm('Izlozēt 3 uzvarētājus starp ' + dal + ' dalībniekiem? Rezultātu saglabās, un uzvarētājiem uzreiz aizies e-pasts ar lūgumu atsūtīt pakomātu uz edgars.libertas@gmail.com.' + agri)) return;
                api('POST', '/api/admin/aptauja/izloze').then(function(d) { state.apt = d; render(); }).catch(err);
            });
            k1.appendChild(iz);
            k1.appendChild(el('p', 'muted', 'Piedalās tie, kas norādīja e-pastu un piekrita izlozei (viens e-pasts = viena dalība). Uzvarētājus izvēlas serveris nejauši. Aptauja beidzas ' + fmt(AJ.BEIGAS)));
        }
        wrap.appendChild(k1);

        // Kopsavilkums
        var k2 = el('div', 'ek-karte');
        var galva = el('div', 'apt-adm-galva');
        galva.appendChild(el('h3', '', 'Atbildes: ' + A.length + ' · jaunumus vēlas: ' + A.filter(function(r) { return r.jaunumi; }).length));
        var csv = el('button', 'btn-secondary', 'Lejupielādēt CSV (Excel)'); csv.type = 'button';
        csv.disabled = !A.length;
        csv.addEventListener('click', aptCsv);
        galva.appendChild(csv);
        k2.appendChild(galva);
        if (!A.length) k2.appendChild(el('p', 'muted', 'Vēl nav atbilžu.'));
        wrap.appendChild(k2);

        if (A.length) AJ.JAUTAJUMI.forEach(function(q) {
            if (q.tips !== 'info' && q.tips !== 'epasts') wrap.appendChild(aptJautajums(q, A));
        });

        // Atsevišķas atbildes (piem., testa ierakstu dzēšanai)
        var tb = tableWrap(['Datums', 'E-pasts', 'Izloze', 'Jaunumi', 'Dzirdējis', '']);
        var qq = state.q.toLowerCase();
        A.filter(function(r) { return !qq || (r.epasts || '').toLowerCase().indexOf(qq) >= 0; }).forEach(function(r) {
            var tr = el('tr');
            td(tr, fmt(r.created_at, true));
            td(tr, r.epasts || '—');
            td(tr, r.izloze ? 'jā' : '');
            td(tr, r.jaunumi ? 'jā' : '');
            td(tr, r.atbildes.dzirdejis === 'ja' ? 'jā' : r.atbildes.dzirdejis === 'ne' ? 'nē' : '');
            var del = el('button', 'btn-link btn-danger', 'Dzēst'); del.type = 'button';
            del.addEventListener('click', function() {
                if (!confirm('Dzēst šo atbildi' + (r.epasts ? ' (' + r.epasts + ')' : '') + '? To nevarēs atjaunot.')) return;
                api('DELETE', '/api/admin/aptauja/' + r.id).then(function(d) { state.apt = d; render(); }).catch(err);
            });
            td(tr, del);
            tb.body.appendChild(tr);
        });
        wrap.appendChild(tb.wrap);
        return wrap;
    }

    // ---------- KURSU ANKETAS: saites, kopsavilkums pa kursiem, CSV ----------
    function kaSaite(id) { return 'https://libertas.study/kursa-anketa?k=' + id; }
    function kaVestule(id) {
        return 'Labdien!\n\nApsveicam ar kursa “' + KA.KURSI[id].nosaukums + '” noslēguma eksāmena nokārtošanu!\n\nLūdzu, aizpildiet kursa novērtēšanas anketu. Tā ir anonīma un aizņems aptuveni 10–15 minūtes:\n' + kaSaite(id) + '\n\nPaldies, un lai veiksmīga turpmāka valodas apguve!\nEdgars, Libertas';
    }
    function kaKopet(nos, teksts) {
        var b = el('button', 'btn-secondary', nos); b.type = 'button';
        b.addEventListener('click', function() {
            navigator.clipboard.writeText(teksts).then(function() { L.toast('Nokopēts'); }).catch(function() { prompt('Kopējiet:', teksts); });
        });
        return b;
    }
    function kaCsv(id, A) {
        var J = KA.visiJautajumi(id);
        // =, +, -, @ sākumā: apostrofs, lai Excel atbildi neuztver kā formulu
        function sun(x) { x = String(x == null ? '' : x); if (/^[=+\-@]/.test(x)) x = "'" + x; return /[";\n\r]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }
        var rindas = [['ID', 'Datums'].concat(J.map(function(q) { return q.nr + ' ' + q.teksts; })).map(sun).join(';')];
        A.slice().reverse().forEach(function(r) {
            rindas.push([r.id, r.diena].concat(J.map(function(q) { return aptVertiba(q, r.atbildes); })).map(sun).join(';'));
        });
        var a = el('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rindas.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
        a.download = 'libertas-kursa-anketa-' + id + '.csv';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function() { URL.revokeObjectURL(a.href); }, 1000);
    }
    function kaTab() {
        var wrap = el('div', 'ek-admin');
        if (!KA) { wrap.appendChild(el('p', 'muted', 'Neizdevās ielādēt jautājumus.')); return wrap; }
        var ids = Object.keys(KA.KURSI);
        if (ids.indexOf(state.kaKurss) < 0) state.kaKurss = ids.filter(function(id) { return state.ka.some(function(r) { return r.course_id === id; }); })[0] || ids[0];
        var k1 = el('div', 'ek-karte');
        var h = el('div', 'apt-adm-galva'); h.appendChild(el('h3', '', 'Saites studentiem, kas nokārtojuši eksāmenu')); k1.appendChild(h);
        k1.appendChild(el('p', 'muted', 'Anketa ir anonīma: atbildēm nav redzams, kurš tās iesniedza.'));
        ids.forEach(function(id) {
            var r = el('div', 'ka-adm-saite');
            r.appendChild(el('strong', '', KA.KURSI[id].isais));
            var s = el('a', '', kaSaite(id)); s.href = '/kursa-anketa?k=' + id; s.target = '_blank'; s.rel = 'noopener'; r.appendChild(s);
            r.appendChild(kaKopet('Kopēt saiti', kaSaite(id)));
            r.appendChild(kaKopet('Kopēt vēstuli', kaVestule(id)));
            k1.appendChild(r);
        });
        wrap.appendChild(k1);

        var id = state.kaKurss, A = state.ka.filter(function(r) { return r.course_id === id; });
        var k2 = el('div', 'ek-karte'), g = el('div', 'apt-adm-galva');
        g.appendChild(el('h3', '', 'Atbildes: ' + A.length));
        var sel = select(ids.map(function(x) { return [x, KA.KURSI[x].isais + ' (' + state.ka.filter(function(r) { return r.course_id === x; }).length + ')']; }), id, function(v) { state.kaKurss = v; render(); });
        sel.setAttribute('aria-label', 'Kurss'); g.appendChild(sel);
        var csv = el('button', 'btn-secondary', 'Lejupielādēt CSV (Excel)'); csv.type = 'button'; csv.disabled = !A.length;
        csv.addEventListener('click', function() { kaCsv(id, A); });
        g.appendChild(csv); k2.appendChild(g);
        if (!A.length) k2.appendChild(el('p', 'muted', 'Vēl nav atbilžu.'));
        wrap.appendChild(k2);
        if (!A.length) return wrap;

        var J = KA.visiJautajumi(id);
        J.forEach(function(q) { wrap.appendChild(aptJautajums(q, A)); });
        // Atsevišķas anketas: piekrišana publicēt attiecas uz konkrēto anketu
        A.forEach(function(r) {
            var d = el('details', 'ek-karte apt-adm-teksti');
            d.appendChild(el('summary', '', 'Anketa Nr. ' + r.id + ' · ' + lvD(r.diena) + ' · ' + (r.atbildes.publicet === 'ja' ? 'drīkst publicēt' : 'NEDRĪKST publicēt')));
            var ul = el('ul'); ul.style.maxHeight = 'none';
            J.forEach(function(q) { var v = aptVertiba(q, r.atbildes); if (v) { var li = el('li'); li.appendChild(el('strong', '', q.nr + ' ' + q.teksts + ' ')); li.appendChild(document.createTextNode(v)); ul.appendChild(li); } });
            d.appendChild(ul);
            var del = el('button', 'btn-link btn-danger', 'Dzēst'); del.type = 'button';
            del.addEventListener('click', function() {
                if (!confirm('Dzēst anketu Nr. ' + r.id + '? To nevarēs atjaunot.')) return;
                api('DELETE', '/api/admin/kursa-anketa/' + r.id).then(function(x) { state.ka = x.anketas; render(); }).catch(err);
            });
            d.appendChild(del);
            wrap.appendChild(d);
        });
        return wrap;
    }

    function render() {
        root.textContent = '';
        root.appendChild(summary());
        root.appendChild(addForm());

        var tabs = el('div', 'admin-tabs');
        [['enr', 'Pieteikumi (' + state.enr.filter(irPiet).length + ')'], ['dal', 'Kursu dalībnieki (' + state.enr.filter(irDal).length + ')'], ['pasn', 'Pasniedzēji (' + state.enr.filter(function(e) { return irPasn(e) && e.status !== 'atteicies'; }).length + ')'], ['users', 'Lietotāji (' + state.users.length + ')'], ['ek', 'E-kursi (' + state.ek.kursi.length + ')'], ['adv', 'Advente (' + ((state.adv && state.adv.dalibnieki) || []).length + ')'], ['rek', 'Rēķini (' + state.rek.rekini.length + ')'], ['dk', 'Dāvanu kartes (' + state.dk.kartes.length + ')'], ['apl', 'Apliecības (' + state.apl.length + ')'], ['apt', 'Aptauja (' + ((state.apt && state.apt.atbildes) || []).length + ')'], ['ka', 'Kursu anketas (' + state.ka.length + ')']].forEach(function(x) {
            var b = el('button', 'admin-tab' + (state.tab === x[0] ? ' active' : ''), x[1]); b.type = 'button';
            b.addEventListener('click', function() {
                if (state.tab !== x[0]) state.fs = '';
                state.tab = x[0];
                history.replaceState(null, '', x[0] === 'apl' ? '#apliecibas' : x[0] === 'dk' ? '#davanas' : x[0] === 'rek' ? '#rekini' : x[0] === 'apt' ? '#aptauja' : x[0] === 'ka' ? '#kursu-anketas' : x[0] === 'dal' ? '#dalibnieki' : x[0] === 'pasn' ? '#pasniedzeji' : location.pathname + location.search);
                render();
            });
            tabs.appendChild(b);
        });
        root.appendChild(tabs);

        var bar = el('div', 'admin-filters');
        var q = el('input'); q.type = 'search'; q.placeholder = 'Meklēt pēc vārda vai e-pasta'; q.value = state.q;
        q.addEventListener('input', function() {
            state.q = q.value;
            var pos = q.selectionStart; render();
            var nq = root.querySelector('input[type=search]'); nq.focus(); nq.setSelectionRange(pos, pos);
        });
        bar.appendChild(q);
        if (state.tab === 'enr' || state.tab === 'dal') {
            var dalT = state.tab === 'dal';
            bar.appendChild(select([['', 'Visi kursi']].concat(state.courses.map(function(c) { return [c.id, c.name]; })), state.fc, function(v) { state.fc = v; render(); }));
            bar.appendChild(select([['', 'Visi statusi']].concat(tabST(state.tab).map(function(s) { return [s, L.STATUSI[s]]; })), state.fs, function(v) { state.fs = v; render(); }));
            // Grupu filtrs: periodi, kuriem ir pieteikumi (izvēlētajam kursam vai visiem)
            var redzami = {};
            state.enr.forEach(function(e) {
                if (!irPasn(e) && irDal(e) === dalT && (!state.fc || e.course_id === state.fc) && e.period_start) redzami[e.period_start] = periodaNos(e.period_start, e.period_end, e.period_days);
            });
            var popts = [['', 'Visas grupas'], ['-', 'Bez grupas']].concat(Object.keys(redzami).sort().map(function(k) { return [k, redzami[k]]; }));
            bar.appendChild(select(popts, state.fp, function(v) { state.fp = v; render(); }));
        }
        if (state.tab === 'pasn') bar.appendChild(select([['', 'Visi kursi']].concat(state.courses.map(function(c) { return [c.id, c.name]; })), state.fc, function(v) { state.fc = v; render(); }));
        if (state.tab === 'ek') { root.appendChild(ekTab()); return; }
        if (state.tab === 'ka') { root.appendChild(kaTab()); return; }
        root.appendChild(bar);
        root.appendChild(state.tab === 'enr' ? enrTab(false) : state.tab === 'dal' ? enrTab(true) : state.tab === 'pasn' ? pasnTab() : state.tab === 'adv' ? advTab() : state.tab === 'apt' ? aptTab() : state.tab === 'rek' ? rekTab() : state.tab === 'dk' ? dkTab() : state.tab === 'apl' ? aplTab() : usersTab());
    }

    function start(me) {
        if (!me || !me.user) {
            root.textContent = '';
            root.appendChild(el('p', 'register-intro', 'Lai piekļūtu administrācijai, lūdzu, ienāciet.'));
            var a = el('a', 'btn-cta btn-signin', 'Ienākt ar Google'); a.href = L.signInUrl('/admin.html');
            var w = el('div', 'center'); w.appendChild(a); root.appendChild(w);
            return;
        }
        if (!me.user.is_admin) { root.textContent = ''; root.appendChild(el('p', 'register-intro', 'Nav piekļuves')); return; }
        load().catch(function(e) {
            root.textContent = '';
            root.appendChild(el('p', 'register-intro', e.status === 403 ? 'Nav piekļuves' : (e.message || 'Kļūda')));
        });
    }

    if (L.me) start(L.me);
    else document.addEventListener('lib:me', function(e) { start(e.detail); });
})();
