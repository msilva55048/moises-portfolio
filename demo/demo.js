/* Modo demonstração: o "banco" é um objeto no navegador de quem visita. Nada sai daqui. */
(function () {
  "use strict";
  var API = "https://demo.invalid";
  var params = new URLSearchParams(location.search);
  var role = params.get("perfil") === "adm" ? "adm" : "cliente";
  window.__demoAdmin = role === "adm";
  var KEY = "demo-mirian-v1";

  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
  function mins(t) { return Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5)); }
  function uid() { return "d" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }
  function br(date) { return date.slice(8, 10) + "/" + date.slice(5, 7); }
  function now() { return new Date().toISOString(); }

  function anchors(date) {
    var d = new Date(date + "T12:00:00"), w = d.getDay();
    if (w === 0) return [];
    if (w === 6) return ["07:00", "09:00", "11:00", "13:00"];
    if (w === 2 && date >= "2027-01-05") return ["08:30", "10:30", "13:30", "15:30", "17:30", "19:30"];
    return ["07:00", "09:00", "11:00", "13:00", "17:00", "19:00"];
  }

  function seed() {
    var names = ["Helena Duarte", "Laura Mendonça", "Beatriz Antunes", "Sofia Brandão", "Clarice Vidal", "Marina Lopes", "Isadora Fontes", "Lívia Prado", "Cecília Rocha", "Antonella Reis", "Valentina Sales", "Melissa Torres"];
    var clients = names.map(function (n, i) {
      return { id: "c" + i, full_name: n, phone: "(48) 90000-00" + pad(i), phone_digits: "489000000" + pad(i), email: "cliente" + i + "@exemplo.com", user_id: "u" + i, musical_taste: null, profile_photo_path: null, created_at: "2026-01-10T12:00:00Z", updated_at: "2026-01-10T12:00:00Z" };
    });
    var services = [
      { id: 1, name: "Esmaltação em Gel com Blindagem", description: "", duration_minutes: 120, price_cents: 7000, display_order: 1, is_active: true },
      { id: 2, name: "Gel no Pé", description: "", duration_minutes: 120, price_cents: 7000, display_order: 2, is_active: true },
      { id: 3, name: "Reparo (unitário)", description: "", duration_minutes: 20, price_cents: 1000, display_order: 3, is_active: true }
    ];
    var appointments = [], n = 1;
    for (var off = -35; off <= 21; off++) {
      var date = iso(addDays(off));
      var times = anchors(date);
      if (off === 0 && !times.length) times = ["09:00", "11:00", "13:00"];
      times.forEach(function (time, k) {
        if (off !== 0 && (off * 7 + k * 3 + 700) % 5 < 2) return;
        var c = clients[1 + (n % (clients.length - 1))], s = services[n % 7 === 0 ? 1 : 0];
        var past = off < 0 || (off === 0 && mins(time) + 120 < new Date().getHours() * 60);
        appointments.push(row(c, s, date, time, past ? "completed" : n % 3 === 0 ? "pending" : "confirmed"));
        n++;
      });
    }
    var next = 2; while (!anchors(iso(addDays(next))).length) next++;
    var mine = iso(addDays(next)), t = anchors(mine)[2];
    appointments = appointments.filter(function (a) { return !(a.appointment_date === mine && a.start_time === t); });
    appointments.push(row(clients[0], services[0], mine, t, "confirmed"));
    var free = 1; while (!anchors(iso(addDays(free))).length) free++;
    return {
      client_profiles: clients, services: services, appointments: appointments,
      schedule_blocks: [{ id: "b1", block_date: iso(addDays(free + 2)), start_time: "17:00", end_time: "19:00", reason: "Consulta", created_at: now(), is_personal_commitment: false }],
      schedule_time_overrides: [], client_notifications: [], nail_records: [], nail_record_photos: [], client_anamnesis: [],
      waitlist: [{ id: "w1", client_id: "c4", service_id: 1, service_name_snapshot: services[0].name, selected_date: iso(addDays(3)), week_start: iso(addDays(1)), week_end: iso(addDays(7)), preferred_times: ["17:00", "19:00"], source: "client", status: "active", created_at: now() }]
    };
  }
  function row(c, s, date, time, status) {
    return { id: uid(), client_id: c.id, client_name: c.full_name, client_phone: c.phone, client_email: c.email, musical_taste: null, service_name: s.name, appointment_date: date, start_time: time, duration_minutes: s.duration_minutes, price_cents: s.price_cents, original_price_cents: s.price_cents, referral_discount_percent: null, referral_reward_id: null, is_referred_first_appointment: false, is_paid: status === "completed", client_hidden: false, status: status, confirmation_sent_at: status === "confirmed" ? now() : null, anticipated_from_date: null, anticipated_from_time: null, completion_recorded_without_time: false, created_at: now() };
  }

  var db, today = iso(new Date());
  try { var saved = JSON.parse(sessionStorage.getItem(KEY)); if (saved && saved.day === today) db = saved.db; } catch (e) { /* sem armazenamento */ }
  if (!db) db = seed();
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify({ day: today, db: db })); } catch (e) { /* segue só na memória */ } }
  save();

  var user = role === "adm"
    ? { id: "adm-demo", email: "adm@exemplo.com", role: "authenticated", aud: "authenticated", user_metadata: {} }
    : { id: "u0", email: "cliente0@exemplo.com", role: "authenticated", aud: "authenticated", user_metadata: {} };
  var token = "eyJhbGciOiJIUzI1NiJ9." + btoa(JSON.stringify({ sub: user.id, exp: 2200000000, role: "authenticated" })) + ".demo";
  var session = { access_token: token, refresh_token: "demo", expires_at: 2200000000, expires_in: 3600, token_type: "bearer", user: user };
  localStorage.setItem("sb-demo-auth-token", JSON.stringify(session));

  function Problem(message, code) { this.body = { message: message, code: code || "P0001" }; }
  function live(a) { return a.status !== "cancelled" && a.status !== "no-show"; }
  function overlaps(date, time, duration, ignore) {
    var start = mins(time), end = start + duration;
    return db.appointments.some(function (a) { return a.id !== ignore && a.appointment_date === date && live(a) && start < mins(a.start_time) + a.duration_minutes && end > mins(a.start_time); }) ||
      db.schedule_blocks.some(function (b) { return b.block_date === date && start < mins(b.end_time) && end > mins(b.start_time); });
  }
  function find(list, id) { var item = db[list].filter(function (x) { return x.id === id; })[0]; if (!item) throw new Problem("Registro não encontrado."); return item; }
  function serviceBy(name) { return db.services.filter(function (s) { return s.name === name; })[0] || db.services[0]; }
  function book(client, service, date, time, status, ignore) {
    if (overlaps(date, time, service.duration_minutes, ignore)) throw new Problem("Horário ocupado.", "23P01");
    var a = row(client, service, date, time, status); db.appointments.push(a); return a;
  }
  function freeSlots(days) {
    var out = [], nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    for (var off = 0; off <= days; off++) {
      var date = iso(addDays(off));
      anchors(date).forEach(function (time) { if ((off > 0 || mins(time) > nowMin) && !overlaps(date, time, 120)) out.push({ slot_date: date, slot_time: time }); });
    }
    return out;
  }
  function weekOf(date) {
    var d = new Date(date + "T12:00:00"), m = new Date(d); m.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    var f = new Date(m); f.setDate(m.getDate() + 6); return [iso(m), iso(f)];
  }
  function wait(clientId, serviceId, date, times, source) {
    var s = db.services.filter(function (x) { return x.id === Number(serviceId); })[0], w = weekOf(date);
    db.waitlist.push({ id: uid(), client_id: clientId, service_id: s.id, service_name_snapshot: s.name, selected_date: date, week_start: w[0], week_end: w[1], preferred_times: times, source: source, status: "active", created_at: now() });
  }
  function active() { return db.waitlist.filter(function (w) { return w.status === "active"; }); }
  function mine() { return db.appointments.filter(function (a) { return a.client_id === "c0"; }); }

  var rpc = {
    is_admin: function () { return role === "adm"; },
    get_my_client_profile: function () { return [db.client_profiles[0]]; },
    claim_client_profile: function () { return [db.client_profiles[0]]; },
    get_my_client_appointments_v3: mine,
    get_my_client_appointments_v2: mine,
    create_my_appointment: function (p) { return [book(db.client_profiles[0], serviceBy(p.p_service_name), p.p_appointment_date, p.p_start_time.slice(0, 5), "pending")]; },
    reschedule_my_appointment: function (p) {
      var a = find("appointments", p.p_appointment_id);
      if (overlaps(p.p_new_date, p.p_new_time.slice(0, 5), a.duration_minutes, a.id)) throw new Problem("Horário ocupado.", "23P01");
      a.appointment_date = p.p_new_date; a.start_time = p.p_new_time.slice(0, 5); a.status = "pending"; a.confirmation_sent_at = null; return [a];
    },
    cancel_my_appointment: function (p) { find("appointments", p.p_appointment_id).status = "cancelled"; return true; },
    admin_create_client_appointment: function (p) {
      var client = find("client_profiles", p.p_client_profile_id);
      return [book(client, serviceBy(p.p_service_name), p.p_appointment_date, p.p_start_time.slice(0, 5), "pending")];
    },
    admin_reschedule_appointment: function (p) {
      var a = find("appointments", p.p_appointment_id);
      if (overlaps(p.p_new_date, p.p_new_time.slice(0, 5), p.p_new_duration_minutes, a.id)) throw new Problem("Horário ocupado.", "23P01");
      Object.assign(a, { client_name: p.p_client_name, client_phone: p.p_client_phone, client_email: p.p_client_email, musical_taste: p.p_musical_taste, service_name: p.p_service_name, appointment_date: p.p_new_date, start_time: p.p_new_time.slice(0, 5), duration_minutes: p.p_new_duration_minutes });
      if (p.p_new_status) a.status = p.p_new_status;
      return [a];
    },
    admin_delete_appointment: function (p) { db.appointments = db.appointments.filter(function (a) { return a.id !== p.p_appointment_id; }); return true; },
    admin_restore_cancelled_appointment_as_completed: function (p) { find("appointments", p.p_appointment_id).status = "completed"; return true; },
    admin_list_schedule_blocks: function () { return db.schedule_blocks; },
    admin_create_personal_schedule_block: function (p) { var b = { id: uid(), block_date: p.p_block_date, start_time: p.p_start_time, end_time: p.p_end_time, reason: p.p_reason, created_at: now(), is_personal_commitment: true }; db.schedule_blocks.push(b); return [b]; },
    admin_update_personal_schedule_block: function (p) { var b = find("schedule_blocks", p.p_block_id); Object.assign(b, { block_date: p.p_block_date, start_time: p.p_start_time, end_time: p.p_end_time, reason: p.p_reason }); return [b]; },
    admin_delete_personal_schedule_block: function (p) { db.schedule_blocks = db.schedule_blocks.filter(function (b) { return b.id !== p.p_block_id; }); return true; },
    admin_list_free_slots: function () { return freeSlots(7); },
    admin_list_waitlist_requests: active,
    admin_list_waitlist_matches: function () {
      var out = [], slots = freeSlots(21);
      active().forEach(function (w) { slots.forEach(function (s) { if (s.slot_date >= w.week_start && s.slot_date <= w.week_end && (w.preferred_times || []).indexOf(s.slot_time) >= 0) out.push({ request_id: w.id, slot_date: s.slot_date, slot_time: s.slot_time }); }); });
      return out;
    },
    admin_create_waitlist_request: function (p) { wait(p.p_client_id, p.p_service_id, p.p_selected_date, p.p_preferred_times, "admin"); return true; },
    admin_set_waitlist_times: function (p) { find("waitlist", p.p_request_id).preferred_times = p.p_preferred_times; return true; },
    admin_cancel_waitlist_request: function (p) { find("waitlist", p.p_request_id).status = "cancelled"; return true; },
    get_my_waitlist_requests: function () { return active().filter(function (w) { return w.client_id === "c0"; }); },
    create_my_waitlist_request: function (p) { wait("c0", p.p_service_id, p.p_selected_date, p.p_preferred_times, "client"); return true; },
    cancel_my_waitlist_request: function (p) { find("waitlist", p.p_request_id).status = "cancelled"; return true; },
    get_my_birth_date: function () { return "1995-05-10"; },
    set_my_birth_date: function () { return true; },
    should_ask_whatsapp_opt_in: function () { return false; },
    get_my_referral_summary: function () { return [{ referral_code: "DEMO", pending_referrals: 1, successful_referrals: 1, reward_status: "available", discount_percent: 30, discounted_appointment_id: null, original_price_cents: null, discounted_price_cents: null }]; },
    get_my_active_referrals: function () { return [{ referral_id: "r1", referred_name: "Lívia Prado", referral_status: "AGENDADA", reward_id: null, reward_status: null, discount_percent: null }]; },
    get_admin_referrals: function () { return []; },
    register_my_referral: function () { return "ok"; },
    mark_client_notification_read: function () { return true; }
  };

  function table(name) {
    if (name === "occupied_appointments") return db.appointments.filter(live).map(function (a) { return { id: a.id, appointment_date: a.appointment_date, start_time: a.start_time, duration_minutes: a.duration_minutes, status: a.status }; });
    if (name === "client_schedule_blocks") return db.schedule_blocks;
    return db[name] || (db[name] = []);
  }
  function matches(item, filters) {
    return filters.every(function (f) {
      var value = item[f[0]], op = f[1], arg = f[2];
      if (op === "eq") return String(value) === arg;
      if (op === "neq") return String(value) !== arg;
      if (op === "gte") return String(value) >= arg;
      if (op === "lte") return String(value) <= arg;
      if (op === "gt") return String(value) > arg;
      if (op === "lt") return String(value) < arg;
      if (op === "is") return String(value === undefined ? null : value) === arg;
      if (op === "in") return arg.replace(/^\(|\)$/g, "").split(",").map(function (x) { return x.replace(/^"|"$/g, ""); }).indexOf(String(value)) >= 0;
      return true;
    });
  }
  function query(rows, url) {
    var filters = [], order = [];
    url.searchParams.forEach(function (value, key) {
      if (key === "order") order = value.split(",").map(function (x) { return x.split("."); });
      else if (["select", "limit", "offset", "on_conflict", "columns"].indexOf(key) < 0) { var dot = value.indexOf("."); filters.push([key, value.slice(0, dot), value.slice(dot + 1)]); }
    });
    var out = rows.filter(function (r) { return matches(r, filters); }).sort(function (a, b) {
      for (var i = 0; i < order.length; i++) {
        var k = order[i][0], x = a[k], y = b[k]; if (x === y) continue;
        return (x > y ? 1 : -1) * (order[i][1] === "desc" ? -1 : 1);
      }
      return 0;
    });
    var offset = Number(url.searchParams.get("offset") || 0), limit = url.searchParams.get("limit");
    return { filtered: rows.filter(function (r) { return matches(r, filters); }), page: out.slice(offset, limit ? offset + Number(limit) : undefined) };
  }

  /* Mirian IA de exemplo: poucas perguntas, respondidas com os dados inventados. */
  var pending = null;
  function assistant(body) {
    if (body.mode === "confirm" && pending) { db.schedule_blocks.push(pending); var p = pending; pending = null; save(); return { reply: "Pronto, bloqueei " + br(p.block_date) + " das " + p.start_time + " às " + p.end_time + ". Toque em Bloqueios para conferir." }; }
    if (body.mode !== "chat") { pending = null; return { reply: "Ação descartada." }; }
    var text = String((body.messages || []).slice(-1)[0].content || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    var week = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"], offset = /amanha/.test(text) ? 1 : 0;
    week.forEach(function (w, i) { if (text.indexOf(w) >= 0) offset = (i - new Date().getDay() + 7) % 7 || 7; });
    var date = iso(addDays(offset));
    var day = db.appointments.filter(function (a) { return a.appointment_date === date && live(a); }).sort(function (a, b) { return mins(a.start_time) - mins(b.start_time); });
    var hour = text.match(/(\d{1,2})\s*(?:h|:)\s*(\d{2})?/);
    if (/bloque/.test(text)) {
      if (!hour) return { reply: "Diga o dia e o horário. Exemplo: bloqueia quarta às 13h." };
      var start = pad(Number(hour[1])) + ":" + (hour[2] || "00"), end = pad(Number(hour[1]) + 2) + ":" + (hour[2] || "00");
      if (overlaps(date, start, 120)) return { reply: "Esse horário em " + br(date) + " já está ocupado." };
      pending = { id: uid(), block_date: date, start_time: start, end_time: end, reason: "Bloqueio", created_at: now(), is_personal_commitment: false };
      return { reply: "Confira antes de eu gravar:", proposals: [{ id: "p" + pending.id, tool_name: "create_schedule_block", summary: "Bloquear " + br(date) + ", das " + start + " às " + end + ".", expires_at: "2099-01-01T00:00:00Z" }] };
    }
    if (/quanto|receber|fatur/.test(text)) return { reply: "Previsto para " + br(date) + ": R$ " + (day.reduce(function (t, a) { return t + a.price_cents; }, 0) / 100).toFixed(2).replace(".", ",") + " em " + day.length + " atendimentos." };
    if (/livre|vaga/.test(text)) { var f = freeSlots(offset).filter(function (s) { return s.slot_date === date; }); return { reply: f.length ? "Horários livres em " + br(date) + ": " + f.map(function (s) { return s.slot_time; }).join(", ") + "." : "Não há horários livres em " + br(date) + "." }; }
    if (/quem|agenda|cliente|proxim/.test(text)) return { reply: day.length ? "Agenda de " + br(date) + ":\n\n" + day.map(function (a) { return a.start_time + " " + a.client_name; }).join("\n") : "Ninguém marcado em " + br(date) + "." };
    return { reply: "Na demonstração eu respondo: quem vem amanhã, quanto vou receber hoje, horários livres na sexta e bloqueia quarta às 13h." };
  }

  function reply(body, status) { return Promise.resolve(new Response(body === null ? null : JSON.stringify(body), { status: status || 200, headers: { "Content-Type": "application/json" } })); }
  function handle(url, method, body, headers) {
    var path = url.pathname, name = path.split("/").pop();
    if (path.indexOf("/auth/v1/") === 0) {
      if (name === "user") return reply(user);
      if (name === "logout") return reply(null, 204);
      return reply(session);
    }
    if (path.indexOf("/functions/v1/") === 0) return name === "mirian-ai" ? reply(assistant(body)) : reply({ ok: true });
    if (path.indexOf("/storage/v1/") === 0) return reply({ message: "Fotos ficam desligadas na demonstração." }, 400);
    if (path.indexOf("/rest/v1/rpc/") === 0) {
      if (!rpc[name]) return reply({ message: "Essa ação fica desligada na demonstração.", code: "P0001" }, 400);
      var args = method === "GET" || method === "HEAD" ? {} : body || {};
      var result = rpc[name](args); save();
      if (Array.isArray(result) && result.length && typeof result[0] === "object") result = query(result, url).page;
      return reply(result);
    }
    var rows = table(name), out;
    if (method === "GET" || method === "HEAD") out = query(rows, url).page;
    else if (method === "POST") {
      out = [].concat(body).map(function (item) { var r = Object.assign({ id: name === "services" ? Date.now() : uid(), created_at: now(), is_active: true, display_order: rows.length + 1 }, item); rows.push(r); return r; });
    } else {
      out = query(rows, url).filtered;
      if (method === "DELETE") db[name] = rows.filter(function (r) { return out.indexOf(r) < 0; });
      else out.forEach(function (r) { Object.assign(r, body); });
    }
    save();
    if ((headers.get("Accept") || "").indexOf("vnd.pgrst.object") >= 0) return out.length ? reply(out[0]) : reply({ code: "PGRST116", message: "Sem resultado." }, 406);
    return reply(out);
  }

  var realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var address = typeof input === "string" ? input : input.url || String(input);
    if (address.indexOf(API) !== 0) return realFetch(input, init);
    init = init || {};
    var body = null;
    try { body = init.body ? JSON.parse(init.body) : null; } catch (e) { body = null; }
    try { return handle(new URL(address), (init.method || "GET").toUpperCase(), body, new Headers(init.headers)); }
    catch (error) { return reply(error instanceof Problem ? error.body : { message: "Não disponível na demonstração." }, 400); }
  };
  var RealSocket = window.WebSocket;
  window.WebSocket = function (address, protocols) {
    if (String(address).indexOf("demo.invalid") < 0) return new RealSocket(address, protocols);
    return { readyState: 0, send: function () {}, close: function () {}, addEventListener: function () {}, removeEventListener: function () {} };
  };
  Object.assign(window.WebSocket, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
  try { delete window.PushManager; } catch (e) { /* navegador sem suporte */ }

  /* Nenhum contato real é aberto a partir da demonstração. */
  var external = /wa\.me|whatsapp|instagram\.com/i;
  function blocked() { notice("Na demonstração, WhatsApp e Instagram não são abertos."); }
  var realOpen = window.open.bind(window);
  window.open = function (address) { if (external.test(String(address))) { blocked(); return null; } return realOpen.apply(window, arguments); };
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (link && external.test(link.href)) { event.preventDefault(); event.stopPropagation(); blocked(); }
  }, true);

  var toast;
  function notice(text) {
    if (!toast) { toast = document.createElement("p"); toast.className = "demo-toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast); }
    toast.textContent = text; toast.hidden = false;
    clearTimeout(toast.timer); toast.timer = setTimeout(function () { toast.hidden = true; }, 3500);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.createElement("nav");
    bar.className = "demo-bar"; bar.setAttribute("aria-label", "Demonstração");
    bar.innerHTML = '<a href="/#projeto">‹ Portfólio</a><span>Dados inventados</span><a class="demo-switch" href="?perfil=' + (role === "adm" ? "cliente" : "adm") + '">Ver como ' + (role === "adm" ? "cliente" : "ADM") + "</a>";
    document.body.appendChild(bar);
    /* Sair volta para o portfólio em vez de cair numa tela de login. */
    document.addEventListener("click", function (event) {
      var button = event.target.closest && event.target.closest("button");
      if (button && button.textContent.trim() === "Sair") { event.preventDefault(); event.stopPropagation(); location.href = "/#projeto"; }
    }, true);
  });
})();
