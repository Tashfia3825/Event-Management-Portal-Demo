/* ===== Auth (wireframe) ===== */
(function(){
  const isAuthPage = document.body.classList.contains('auth');
  const protectedPage = document.body.classList.contains('protected');

  if(isAuthPage){
    // Google SSO (wireframe redirect)
    document.getElementById('googleBtn')?.addEventListener('click', ()=>{
      alert('Wireframe: would redirect to /auth/google then back here.');
      // location.href = '/auth/google';
    });

    const passInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePass');
    toggleBtn?.addEventListener('click', () => {
      const showing = passInput.type === 'text';
      passInput.type = showing ? 'password' : 'text';
      toggleBtn.textContent = showing ? 'Show' : 'Hide';
      toggleBtn.setAttribute('aria-pressed', (!showing).toString());
      passInput.focus();
    });

    document.getElementById('signinForm')?.addEventListener('submit',(e)=>{
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const role = document.getElementById('role').value;
      const remember = document.getElementById('remember').checked;
      const session = { email, role, ts:Date.now() };
      if(remember){
        localStorage.setItem('DEMO_SESSION', JSON.stringify(session));
      }else{
        sessionStorage.setItem('DEMO_SESSION', JSON.stringify(session));
      }
      location.href = 'dashboard.html';
    });
  }

  if(protectedPage){
    const ses = JSON.parse(localStorage.getItem('DEMO_SESSION') || sessionStorage.getItem('DEMO_SESSION') || 'null');
    if(!ses){ location.href='index.html'; return; }
    const who = document.getElementById('whoami');
    if(who) who.textContent = `${ses.email} · ${ses.role}`;
    document.getElementById('logoutBtn')?.addEventListener('click',()=>{
      localStorage.removeItem('DEMO_SESSION'); sessionStorage.removeItem('DEMO_SESSION');
      location.href='index.html';
    });
  }
})();

/* ===== Utilities ===== */
const pad = (n)=> n.toString().padStart(2,'0');
const z = (n)=> n.toString().padStart(2,'0');
const parseHM = (hhmm)=>{ const [h,m]=hhmm.split(':').map(Number); return {h,m}; };
const cmpTime = (a,b)=> (a.h-b.h)|| (a.m-b.m);

/* ===== Vendors Page (list/table with event names) ===== */
(function vendorsInit(){
  if(!document.getElementById('vendorsTable')) return;

  const base = window.DEMO_DATA?.vendors || [];
  const stored = JSON.parse(localStorage.getItem('DEMO_VENDORS')||'[]');
  let vendors = [...base, ...stored];

  let page=1, pageSize=5, filterText='', alpha='';

  const body = document.getElementById('vendorsBody');
  const pageInfo = document.getElementById('pageInfo');
  const prevBtn = document.getElementById('prevPage');
  const nextBtn = document.getElementById('nextPage');
  const pageSizeSel = document.getElementById('pageSize');
  const search = document.getElementById('vendorSearch');
  const alphaRail = document.getElementById('alphaRail');

  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(ch=>{
    const b=document.createElement('button'); b.textContent=ch;
    b.addEventListener('click',()=>{
      alpha = (alpha===ch?'':ch);
      [...alphaRail.children].forEach(x=>x.classList.toggle('active', x===b && alpha));
      page=1; render();
    });
    alphaRail.appendChild(b);
  });

  pageSizeSel.addEventListener('change', ()=>{pageSize=parseInt(pageSizeSel.value,10);page=1;render();});
  search.addEventListener('input', ()=>{filterText=search.value.trim().toLowerCase();page=1;render();});
  prevBtn.addEventListener('click', ()=>{if(page>1){page--;render();}});
  nextBtn.addEventListener('click', ()=>{page++;render();});

  function filtered(){
    let rows = vendors.slice().sort((a,b)=> String(a.name).localeCompare(String(b.name)));
    if(alpha) rows = rows.filter(v=>v.name.toUpperCase().startsWith(alpha));
    if(filterText){
      rows = rows.filter(v=>
        v.name.toLowerCase().includes(filterText)
        || v.category.toLowerCase().includes(filterText)
        || (v.tags||[]).join(',').toLowerCase().includes(filterText)
      );
    }
    return rows;
  }

  function makeStars(v){
    const wrap = document.createElement('div'); wrap.className='rating';
    for(let i=1;i<=5;i++){
      const s = document.createElement('span'); s.className='star'+(i<=(+v.rating||0)?' on':''); s.textContent='★';
      s.title = `Set ${i} star(s)`;
      s.addEventListener('click', ()=>{
        v.rating=i;
        const store = JSON.parse(localStorage.getItem('DEMO_VENDORS')||'[]');
        const idx = store.findIndex(x=>x.id===v.id);
        if(idx>-1){ store[idx].rating=i; localStorage.setItem('DEMO_VENDORS', JSON.stringify(store)); }
        render();
      });
      wrap.appendChild(s);
    }
    return wrap;
  }

  function render(){
    const rows = filtered();
    const total = rows.length;
    const maxPage = Math.max(1, Math.ceil(total/pageSize));
    if(page>maxPage) page=maxPage;
    const start=(page-1)*pageSize;
    const slice=rows.slice(start, start+pageSize);

    body.innerHTML='';
    slice.forEach(v=>{
      const tr=document.createElement('tr');

      const imgTd = document.createElement('td'); imgTd.className='img-cell';
      const box = document.createElement('div'); box.className='vendor-img';
      if(v.img){ const im = document.createElement('img'); im.src=v.img; im.alt=v.name; box.appendChild(im); }
      else { box.textContent = (v.name.match(/\b[A-Z]/g)||['?']).slice(0,2).join(''); }
      imgTd.appendChild(box);

      const nameTd=document.createElement('td'); nameTd.innerHTML = `<strong>${v.name}</strong><div class="badge">${v.category}</div>`;

      const tagsTd=document.createElement('td'); tagsTd.textContent = (v.tags||[]).join(', ');

      const contactTd=document.createElement('td');
      contactTd.innerHTML = `${v.phone||''}<br><a href="mailto:${v.email||''}">${v.email||''}</a>`;

      const schedTd=document.createElement('td');
      const sched = (v.scheduled||[]).map(s=>`${s.date}${s.event?` (${s.event})`:''}`).join(', ');
      schedTd.textContent = sched;

      const recTd=document.createElement('td'); recTd.textContent = (v.recommendations||[]).join(' • ');

      const perfTd=document.createElement('td'); perfTd.appendChild(makeStars(v));

      const actTd=document.createElement('td'); actTd.innerHTML = `<a href="vendor-form.html">Edit</a>`;

      [imgTd,nameTd,tagsTd,contactTd,schedTd,recTd,perfTd,actTd].forEach(td=>tr.appendChild(td));
      body.appendChild(tr);
    });

    pageInfo.textContent = `Page ${page} of ${Math.max(1, Math.ceil(total/pageSize))} — ${total} vendors`;
    prevBtn.disabled = page<=1;
    nextBtn.disabled = start+pageSize>=total;
  }

  render();
})();

/* ===== Private Events (3-dots menu + Edit/Delete + inline editor) ===== */
(function privateEventsInit(){
  const tbody = document.getElementById('privateEventsBody');
  if(!tbody) return;

  const typeSel = document.getElementById('eventTypeFilter');
  const locInput = document.getElementById('locationFilter');

  // --- localStorage helpers for edits/deletes (wireframe persistence) ---
  const EDIT_KEY = 'DEMO_PRIV_EDITS';   // {id: editedEventObj}
  const DEL_KEY  = 'DEMO_PRIV_DELETES'; // [id, id, ...]

  const getEdits   = () => JSON.parse(localStorage.getItem(EDIT_KEY)||'{}');
  const setEdits   = (obj) => localStorage.setItem(EDIT_KEY, JSON.stringify(obj));
  const getDeletes = () => JSON.parse(localStorage.getItem(DEL_KEY)||'[]');
  const setDeletes = (arr) => localStorage.setItem(DEL_KEY, JSON.stringify(arr));

  function mergedEvents(){
    const base = (window.DEMO_DATA?.privateEvents||[]).map(e=>({...e}));
    const edits = getEdits();
    const dels  = new Set(getDeletes());
    return base
      .filter(e=>!dels.has(e.id))
      .map(e=> edits[e.id] ? {...e, ...edits[e.id]} : e)
      .sort((a,b)=> a.date.localeCompare(b.date));
  }

  // --- filters ---
  typeSel.addEventListener('change', render);
  locInput.addEventListener('input', render);

  // --- confirm dialog refs ---
  const overlay = document.getElementById('confirmOverlay');
  const yesBtn  = document.getElementById('confirmYes');
  const noBtn   = document.getElementById('confirmNo');
  let pendingDeleteId = null;

  yesBtn?.addEventListener('click', ()=>{
    if(pendingDeleteId){
      const dels = getDeletes();
      if(!dels.includes(pendingDeleteId)){
        dels.push(pendingDeleteId);
        setDeletes(dels);
      }
      pendingDeleteId = null;
      overlay.style.display='none';
      render();
    }
  });
  noBtn?.addEventListener('click', ()=>{
    pendingDeleteId = null;
    overlay.style.display='none';
  });

  // --- render table ---
  function render(){
    const type = typeSel.value;
    const loc  = (locInput.value||'').toLowerCase();
    tbody.innerHTML = '';

    mergedEvents()
      .filter(e=>!type || e.type===type)
      .filter(e=>!loc || e.location.toLowerCase().includes(loc))
      .forEach(e=>{
        // main row
        const tr=document.createElement('tr');
        tr.innerHTML = `
          <td>${e.date}</td>
          <td><strong>${e.name}</strong><div class="badge priv">${e.type}</div></td>
          <td>${e.location}</td>
          <td>${(e.vendors||[]).join(', ')}</td>
          <td>${e.guests ?? ''}</td>
          <td>${e.status ?? ''}</td>
          <td>
            <div class="menu-wrap">
              <button class="menu-btn" aria-haspopup="true" aria-expanded="false">…</button>
              <div class="menu" role="menu">
                <button data-act="edit"   role="menuitem">Edit</button>
                <button data-act="delete" role="menuitem">Delete</button>
              </div>
            </div>
          </td>
          <td><button class="btn-ghost small md-btn" aria-expanded="false">More Details</button></td>
        `;

        // details row
        const details = document.createElement('tr');
        details.style.display='none';
        details.innerHTML = `<td colspan="8">
          <div class="panel">
            <div class="view-mode">
              <strong>Notes:</strong> ${e.notes||'—'}
              <div class="legend" style="margin-top:8px">
                <span class="dot mus">Musicians</span>
                <span class="dot food">Food Trucks</span>
                <span class="dot deco">Decor/Flowers</span>
                <span class="dot priv">Private Event</span>
              </div>
            </div>

            <form class="edit-mode" style="display:none;">
              <div class="edit-grid">
                <label>Date
                  <input name="date" type="date" value="${e.date}">
                </label>
                <label>Type
                  <select name="type">
                    ${['Wedding','Birthday','Corporate','Workshop','Private'].map(t=>`<option ${t===e.type?'selected':''}>${t}</option>`).join('')}
                  </select>
                </label>
                <label class="full">Event Name
                  <input name="name" value="${escapeHtml(e.name)}">
                </label>
                <label>Location
                  <input name="location" value="${escapeHtml(e.location)}">
                </label>
                <label>Guests
                  <input name="guests" type="number" min="0" value="${e.guests ?? ''}">
                </label>
                <label>Status
                  <input name="status" value="${escapeHtml(e.status||'')}">
                </label>
                <label class="full">Vendors (comma separated)
                  <input name="vendors" value="${escapeHtml((e.vendors||[]).join(', '))}">
                </label>
                <label class="full">Notes
                  <textarea name="notes" rows="3">${escapeHtml(e.notes||'')}</textarea>
                </label>
              </div>
              <div style="margin-top:10px; display:flex; gap:8px; justify-content:flex-end;">
                <button class="btn-primary" data-save>Save</button>
                <button class="btn-ghost"  data-cancel>Cancel</button>
              </div>
            </form>
          </div>
        </td>`;

        // wire "More Details"
        const mdBtn = tr.querySelector('.md-btn');
        mdBtn.addEventListener('click', ()=>{
          const open = details.style.display !== 'none';
          details.style.display = open ? 'none' : 'table-row';
          mdBtn.setAttribute('aria-expanded', String(!open));
        });

        // menu show/hide
        const wrap = tr.querySelector('.menu-wrap');
        const btn  = wrap.querySelector('.menu-btn');
        const menu = wrap.querySelector('.menu');
        btn.addEventListener('click', (ev)=>{
          ev.stopPropagation();
          const open = menu.classList.contains('open');
          closeAllMenus();
          if(!open){
            menu.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
          }else{
            menu.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          }
        });
        menu.addEventListener('click', ev=>{
          ev.stopPropagation();
          const act = ev.target?.dataset?.act;
          if(!act) return;
          if(act==='delete'){
            pendingDeleteId = e.id;
            overlay.style.display='grid';
            closeAllMenus();
          }
          if(act==='edit'){
            // open details + toggle to edit mode
            details.style.display='table-row';
            mdBtn.setAttribute('aria-expanded','true');
            details.querySelector('.view-mode').style.display='none';
            details.querySelector('.edit-mode').style.display='block';
            closeAllMenus();
          }
        });

        // Edit form save/cancel
        const form = details.querySelector('.edit-mode');
        form.addEventListener('submit', (ev)=>{
          ev.preventDefault();
          const fd = new FormData(form);
          const updated = {
            id: e.id,
            date: (fd.get('date')||'').toString(),
            name: (fd.get('name')||'').toString().trim(),
            type: (fd.get('type')||'').toString(),
            location: (fd.get('location')||'').toString().trim(),
            vendors: (fd.get('vendors')||'').toString().split(',').map(s=>s.trim()).filter(Boolean),
            guests: Number(fd.get('guests')) || 0,
            status: (fd.get('status')||'').toString().trim(),
            notes: (fd.get('notes')||'').toString()
          };
          const edits = getEdits();
          edits[e.id] = updated;
          setEdits(edits);
          render();
        });
        form.querySelector('[data-cancel]').addEventListener('click', (ev)=>{
          ev.preventDefault();
          // revert back to view mode
          details.querySelector('.edit-mode').style.display='none';
          details.querySelector('.view-mode').style.display='block';
        });

        tbody.appendChild(tr);
        tbody.appendChild(details);
      });

    // close menus when clicking outside
    document.addEventListener('click', closeAllMenus, {once:true});
  }

  function closeAllMenus(){
    tbody.querySelectorAll('.menu').forEach(m=>m.classList.remove('open'));
    tbody.querySelectorAll('.menu-btn').forEach(b=>b.setAttribute('aria-expanded','false'));
  }

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  }

  render();
})();

/* ===== Calendar (Year in Rows, business hours & overrides + CSV export) ===== */
(function calendarInit(){
  const cont = document.getElementById('calendarTable');
  if(!cont) return;

  const sel = document.getElementById('yearSelect');
  const now = new Date();
  const yearStart = now.getFullYear()-1;
  for(let y=yearStart; y<=yearStart+3; y++){
    const opt=document.createElement('option'); opt.value=y; opt.textContent=y; if(y===now.getFullYear()) opt.selected=true; sel.appendChild(opt);
  }
  sel.addEventListener('change', build);

  const BH = window.DEMO_DATA.businessHours;
  const openDays = new Set(BH.openDays);
  const closedDays = new Set(BH.closedDays);
  const {h:openH,m:openM} = parseHM(BH.openTime);
  const {h:closeH,m:closeM} = parseHM(BH.closeTime);
  const overridesOpen = new Set(window.DEMO_DATA.holidayOverridesOpen);

  // Labels
  const bhLabel = document.getElementById('bhLabel');
  const closedLabel = document.getElementById('closedLabel');
  const holLabel = document.getElementById('holLabel');
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  bhLabel.textContent = `${dayNames.filter((_,i)=>openDays.has(i)).join(', ')} ${z(openH)}:${z(openM)}–${z(closeH)}:${z(closeM)}`;
  closedLabel.textContent = dayNames.filter((_,i)=>closedDays.has(i)).join(', ');
  holLabel.textContent = [...overridesOpen].join(', ');

  const chips = window.DEMO_DATA.sampleEvents || [];
  const exportBtn = document.getElementById('exportCsvBtn');
  exportBtn?.addEventListener('click', exportCalendarCSV);

  function isOpen(dateObj){
    const wd = dateObj.getDay();
    const mmdd = `${pad(dateObj.getMonth()+1)}-${pad(dateObj.getDate())}`;
    if(overridesOpen.has(mmdd)) return true; // override open
    if(closedDays.has(wd)) return false;
    if(openDays.has(wd)) return true;
    return false;
  }

  function markAfterHours(event){
    if(!event?.start && !event?.end) return false;
    const s = event.start ? parseHM(event.start) : {h:openH,m:openM};
    const e = event.end ? parseHM(event.end) : {h:closeH,m:closeM};
    return cmpTime(s,{h:openH,m:openM})<0 || cmpTime(e,{h:closeH,m:closeM})>0;
  }

  function build(){
    cont.innerHTML='';
    const year = +sel.value;

    for(let m=0;m<12;m++){
      const row=document.createElement('div'); row.className='month-row';
      const name=document.createElement('div'); name.className='month-name'; name.textContent=new Date(year,m,1).toLocaleString(undefined,{month:'long'});
      row.appendChild(name);

      const daysInMonth = new Date(year,m+1,0).getDate();
      for(let d=1; d<=31; d++){
        const cell=document.createElement('div'); cell.className='day-cell';
        const num=document.createElement('div'); num.className='day-num'; num.textContent=d;
        cell.appendChild(num);

        if(d<=daysInMonth){
          const dt = new Date(year,m,d);
          const open = isOpen(dt);
          if(!open) cell.classList.add('closed');

          chips.filter(c=>c.date===`${year}-${pad(m+1)}-${pad(d)}`).forEach(c=>{
            const chip=document.createElement('span'); chip.className=`event-chip ${c.type}`; chip.textContent=c.label;
            cell.appendChild(chip);
            if(markAfterHours(c)) cell.classList.add('after-hours');
          });
        }else{
          cell.style.background='#fafafa';
        }

        row.appendChild(cell);
      }
      cont.appendChild(row);
    }
  }

  function exportCalendarCSV(){
    const year = +sel.value;
    const rows = [['Date','Open?','Labels (type)','After Hours?']];
    for(let m=0;m<12;m++){
      const dim = new Date(year,m+1,0).getDate();
      for(let d=1; d<=dim; d++){
        const dt = new Date(year,m,d);
        const ymd = `${year}-${pad(m+1)}-${pad(d)}`;
        const open = isOpen(dt);
        const dayChips = chips.filter(c=>c.date===ymd);
        const labels = dayChips.map(c=>`${c.label} (${c.type})`).join(' | ');
        const ah = dayChips.some(markAfterHours) ? 'YES' : 'NO';
        rows.push([ymd, open?'YES':'NO', labels, ah]);
      }
    }
    const csv = rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Demo_Calendar_${year}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
  }

  build();

  // NOTE (backend): when creating dates server-side, always allow an "overrideBusinessHours: true"
  // flag on an event so back office can schedule outside normal hours.
})();

/* ===== Add / Delete Vendor (wireframe with localStorage) ===== */
(function vendorFormInit(){
  const form = document.getElementById('addVendorForm');
  const delSel = document.getElementById('delSelect');
  const delBtn = document.getElementById('deleteVendorBtn');
  if(!form || !delSel) return;

  function merged(){
    const base = window.DEMO_DATA?.vendors || [];
    const extra = JSON.parse(localStorage.getItem('DEMO_VENDORS')||'[]');
    return [...base, ...extra].sort((a,b)=>a.name.localeCompare(b.name));
  }
  function refreshDeleteList(){
    delSel.innerHTML='';
    merged().forEach(v=>{
      const opt=document.createElement('option'); opt.value=v.id; opt.textContent=v.name;
      delSel.appendChild(opt);
    });
  }

  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const id = 'nv_'+Math.random().toString(36).slice(2,8);
    const v = {
      id,
      name: document.getElementById('vName').value.trim(),
      category: document.getElementById('vCategory').value,
      tags: (document.getElementById('vTags').value||'').split(',').map(s=>s.trim()).filter(Boolean),
      phone: document.getElementById('vPhone').value.trim(),
      email: document.getElementById('vEmail').value.trim(),
      img: "",
      rating: 0,
      recommendations: [],
      scheduled: [] // [{date:"YYYY-MM-DD", event:"Name", start:"HH:MM", end:"HH:MM"}]
    };
    const store = JSON.parse(localStorage.getItem('DEMO_VENDORS')||'[]');
    store.push(v);
    localStorage.setItem('DEMO_VENDORS', JSON.stringify(store));
    alert('Vendor created (wireframe). It will appear in Vendors and here.');
    form.reset();
    refreshDeleteList();
  });

  delBtn.addEventListener('click',()=>{
    const id = delSel.value;
    if(!id) return;
    let store = JSON.parse(localStorage.getItem('DEMO_VENDORS')||'[]');
    const before = store.length;
    store = store.filter(v=>v.id!==id);
    if(store.length !== before){
      localStorage.setItem('DEMO_VENDORS', JSON.stringify(store));
      alert('Deleted from local additions.');
    }else{
      alert('This is a built-in sample vendor and cannot be deleted in the wireframe.');
    }
    refreshDeleteList();
  });

  refreshDeleteList();
})();
// ===== Highlight active link in sidebar if present =====
(function highlightSideNav(){
  const nav = document.getElementById('sideNav');
  if(!nav) return;
  const here = location.pathname.split('/').pop() || 'dashboard.html';
  [...nav.querySelectorAll('a')].forEach(a=>{
    const file = a.getAttribute('href');
    a.classList.toggle('active', here === file);
  });
})();
