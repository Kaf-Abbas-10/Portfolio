(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = value => /^(https?:\/\/|mailto:|assets\/)/i.test(value || '') ? value : '#';
  const external = link => `<a href="${escape(safeUrl(link.url))}" target="_blank" rel="noopener noreferrer">${escape(link.label)}</a>`;
  const tags = values => `<div class="tags">${values.map(v => `<span class="tag">${escape(v)}</span>`).join('')}</div>`;
  const p = data.profile;
  $('#availability').textContent = p.availability;
  $('#brand-name').textContent = p.name;
  $('#role').textContent = p.role;
  $('#hero-title').innerHTML = `${escape(p.headline[0])}<span>${escape(p.headline[1])}</span>`;
  $('#intro').textContent = p.intro;
  $('#about-text').textContent = p.about;
  $('#about-extra').textContent = p.aboutExtra;
  $('#education').textContent = p.education;
  document.title = `${p.name} — ${p.role}`;
  document.querySelectorAll('.resume-link').forEach(a => { a.href = safeUrl(p.resume); a.hidden = !p.resume; });
  $('#about-links').innerHTML = [['GitHub',p.github],['LinkedIn',p.linkedin],['Upwork',p.upwork]].filter(([,url])=>url).map(([label,url])=>external({label,url})).join('');
  $('#email-link').href = `mailto:${p.email}`;
  $('#upwork-link').href = safeUrl(p.upwork);
  $('#upwork-link').hidden = !p.upwork;
  $('#copy-email').textContent = `${p.email} · Copy email`;
  $('#copy-email').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(p.email); $('#copy-status').textContent = 'Email address copied.'; }
    catch { $('#copy-status').textContent = `Select and copy: ${p.email}`; }
  });
  $('#copyright').textContent = `© ${new Date().getFullYear()} ${p.name}`;
  const icons = ['⌘','◎','▦'];
  $('#expertise-grid').innerHTML = data.expertise.map((item,i)=>`<article class="expertise-card"><div class="expertise-icon" aria-hidden="true">${icons[i%icons.length]}</div><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p>${tags(item.skills)}</article>`).join('');
  $('#timeline').innerHTML = data.experience.map(item=>`<article class="experience-item"><div class="job-heading"><h3>${escape(item.role)}</h3><span>${escape(item.dates)}</span></div><div class="company">${escape(item.company)}</div><p>${escape(item.description)}</p></article>`).join('');
  const art = {
    chat: `<rect x="61" y="30" width="237" height="166" rx="13" fill="white" stroke="#c6d7fb"/><path d="M61 61h237" stroke="#e7edfa"/><circle cx="78" cy="46" r="3" fill="#aec6ff" stroke="none"/><circle cx="89" cy="46" r="3" fill="#dbe5fb" stroke="none"/><circle cx="100" cy="46" r="3" fill="#dbe5fb" stroke="none"/><text x="180" y="50" text-anchor="middle" fill="#6d80a6" stroke="none" font-size="10">HELPDESK / ASSISTANT</text><rect x="128" y="77" width="151" height="29" rx="8" fill="#eff4ff" stroke="none"/><text x="141" y="95" fill="#607aa9" stroke="none" font-size="10">Can I return my order?</text><rect x="80" y="118" width="178" height="57" rx="8" fill="#2863ed" stroke="none"/><path d="M94 132h143M94 140h130M94 148h93" stroke="#afc8ff" stroke-width="3" stroke-linecap="round"/><rect x="94" y="157" width="68" height="10" rx="3" fill="#eff4ff" stroke="none"/><text x="98" y="165" fill="#4774cb" stroke="none" font-size="6">SOURCE VERIFIED</text><circle cx="300" cy="173" r="21" fill="white" stroke="#bdd2fb"/><path d="m291 173 6 6 12-13" stroke="#4a7bea" stroke-width="2.5"/>`,
    invoice: `<g transform="rotate(-7 151 116)"><rect x="78" y="27" width="151" height="178" rx="7" fill="white" stroke="#d7d2f0"/><text x="96" y="55" fill="#6c618e" stroke="none" font-size="12" font-weight="bold">INVOICE</text><path d="M96 69h69M96 76h44" stroke="#d9d4e9" stroke-width="3"/><rect x="93" y="94" width="121" height="67" rx="3" stroke="#b6a2ed" fill="#f5f1ff" stroke-dasharray="4 3"/><path d="M103 108h44m27 0h28M103 122h55m16 0h28M103 136h39m32 0h28M103 150h49m22 0h28" stroke="#b8a9d5" stroke-width="3"/><path d="M153 180h49" stroke="#9c86c8" stroke-width="4"/></g><rect x="207" y="70" width="97" height="91" rx="10" fill="white" stroke="#d9d0f0"/><text x="221" y="92" fill="#8871bb" stroke="none" font-size="10">EXTRACTED</text><path d="m220 110 4 4 7-8m-11 25 4 4 7-8m-11 25 4 4 7-8" stroke="#8d73c4"/><path d="M240 110h49M240 131h38M240 152h45" stroke="#d3c6eb" stroke-width="3"/>`,
    flow: `<path d="M67 112h226M180 112V63M180 112v50" stroke="#95c7b7" stroke-dasharray="5 5"/><rect x="41" y="84" width="83" height="59" rx="11" fill="white" stroke="#bcded2"/><rect x="142" y="84" width="83" height="59" rx="11" fill="#398d73" stroke="none"/><rect x="244" y="84" width="83" height="59" rx="11" fill="white" stroke="#bcded2"/><text x="82" y="119" text-anchor="middle" fill="#568976" stroke="none" font-size="11">Discover</text><text x="183" y="119" text-anchor="middle" fill="white" stroke="none" font-size="11">Research</text><text x="285" y="119" text-anchor="middle" fill="#568976" stroke="none" font-size="11">Review</text><rect x="142" y="29" width="83" height="30" rx="7" fill="white" stroke="#c4dfd5"/><text x="183" y="48" text-anchor="middle" fill="#6d9b8a" stroke="none" font-size="9">Evidence</text><rect x="136" y="168" width="95" height="29" rx="7" fill="white" stroke="#c4dfd5"/><text x="183" y="187" text-anchor="middle" fill="#6d9b8a" stroke="none" font-size="9">Human approval</text>`,
    face: `<path d="M94 67V40h30m112 0h30v27M94 162v27h30m112 0h30v-27" stroke="currentColor" opacity=".5"/><ellipse cx="180" cy="112" rx="56" ry="76" stroke="currentColor" opacity=".5"/><path d="m142 77 38-23 38 23 18 36-18 44-38 29-38-29-18-44 18-36 38 35 38-35M124 113l56-1 56 1M142 157l38-45 38 45M180 54v132M142 77v80h76V77zM142 157l38 13 38-13M142 77l38 13 38-13" stroke="currentColor" opacity=".5"/><path d="m155 100 8-4 8 4m18 0 8-4 8 4m-37 45q12 10 24 0" stroke="currentColor" stroke-width="2.5"/><g fill="white" stroke="currentColor"><circle cx="180" cy="54" r="3"/><circle cx="142" cy="77" r="3"/><circle cx="218" cy="77" r="3"/><circle cx="180" cy="112" r="3"/><circle cx="124" cy="113" r="3"/><circle cx="236" cy="113" r="3"/><circle cx="142" cy="157" r="3"/><circle cx="218" cy="157" r="3"/><circle cx="180" cy="186" r="3"/></g><rect x="235" y="136" width="76" height="28" rx="6" fill="white" stroke="#e8c6d6"/><text x="273" y="154" text-anchor="middle" font-size="9" fill="#b47a97" stroke="none">LANDMARKS</text>`,
    gpu: `<g stroke="currentColor" opacity=".35"><path d="M113 73H62V42M113 96H41M113 124H67v45H35M113 150H82v43M247 73h45V42M247 96h52M247 124h38v45h43M247 150h31v43M147 44V15M180 44V15M213 44V15M147 180v31M180 180v31M213 180v31"/></g><rect x="112" y="44" width="136" height="136" rx="14" fill="currentColor" fill-opacity=".07" stroke="currentColor" stroke-opacity=".5"/><rect x="126" y="58" width="108" height="108" rx="9" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".3"/><g fill="currentColor" stroke="none" opacity=".65">${Array.from({length:16},(_,i)=>`<rect x="${139+(i%4)*22}" y="${71+Math.floor(i/4)*22}" width="16" height="16" rx="3" opacity="${.4+(i%4)*.15}"/>`).join('')}</g><text x="180" y="204" text-anchor="middle" font-size="9" letter-spacing="2" fill="currentColor" stroke="none">PARALLEL BY DESIGN</text>`,
    room: `<path d="m70 151 112 55 114-59-114-55z" fill="#e3e4ef" stroke="#bdc1d4"/><path d="M70 151V51l112-32v73z" fill="#fdfdff" stroke="#c7cad9"/><path d="M182 19 296 60v87L182 92z" fill="#e9eaf3" stroke="#c7cad9"/><path d="m202 50 54 18v43l-54-19z" fill="#cfdbf4" stroke="white" stroke-width="4"/><path d="m92 136 61 26 49-25-63-23z" fill="#a7b5d2" stroke="#7b8eae"/><path d="M92 136v-25l61 25v26z" fill="#bac6de" stroke="#8294b5"/><path d="m153 136 49-25v26l-49 25z" fill="#8b9fbf" stroke="#8294b5"/><path d="m92 111 48-24 62 24-49 25z" fill="#ced8e9" stroke="#96a8c5"/><path d="m204 159 30 13 32-17-31-12z" fill="white" stroke="#b3bacc"/><path d="M210 162v15m49-18v14" stroke="#b3bacc"/><path d="M266 128v-32" stroke="#8ca4a0" stroke-width="3"/><ellipse cx="262" cy="95" rx="12" ry="17" fill="#9cbdb3" stroke="#8aaca1"/><path d="m255 123 23 7-5 17-14-5z" fill="white" stroke="#bdc3d3"/>`
  };
  function visual(project) {
    if (project.image) return `<div class="project-art ${escape(project.color)}"><img src="${escape(safeUrl(project.image))}" alt="${escape(project.imageAlt || project.title)}" style="width:100%;height:100%;object-fit:cover" loading="lazy"></div>`;
    return `<div class="project-art ${escape(project.color || 'blue')}" aria-hidden="true"><svg viewBox="0 0 360 225">${art[project.visual] || art.gpu}</svg></div>`;
  }
  let category = 'All projects', expanded = false;
  const projects = data.projects.filter(project => project.visible !== false);
  const categories = ['All projects', ...new Set(projects.map(project => project.category))];
  $('#filters').innerHTML = categories.map(c=>`<button class="filter" type="button" data-category="${escape(c)}" aria-pressed="${c === category}">${escape(c)}</button>`).join('');
  function renderProjects() {
    const matching = projects.filter(project=>category === 'All projects' || project.category === category);
    const visible = expanded ? matching : matching.slice(0,6);
    $('#project-grid').innerHTML = visible.map(project=>`<article class="project-card">${visual(project)}<div class="project-body"><div class="eyebrow">${escape(project.eyebrow || project.category)}</div><h3>${escape(project.title)}</h3><p>${escape(project.description)}</p>${tags(project.tags || [])}<div class="project-bottom"><button type="button" class="project-open" data-project="${escape(project.id)}" aria-label="Explore ${escape(project.title)}">Explore project <span aria-hidden="true">+</span></button><span>${escape(project.category)}</span></div></div></article>`).join('');
    $('#project-count').textContent = `${visible.length} of ${matching.length} projects`;
    $('#show-more').hidden = matching.length <= 6;
    $('#show-more').textContent = expanded ? 'Show fewer projects' : `Show all ${matching.length} projects`;
  }
  $('#filters').addEventListener('click', event=>{
    const button=event.target.closest('[data-category]'); if(!button)return;
    category=button.dataset.category;expanded=false;
    document.querySelectorAll('.filter').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    renderProjects();
  });
  $('#show-more').addEventListener('click',()=>{expanded=!expanded;renderProjects();if(!expanded)$('#work').scrollIntoView();});
  const dialog=$('#project-dialog');
  $('#project-grid').addEventListener('click',event=>{
    const button=event.target.closest('[data-project]');if(!button)return;
    const project=projects.find(item=>item.id===button.dataset.project);
    $('#dialog-content').innerHTML=`<h2 id="dialog-title">${escape(project.title)}</h2><p>${escape(project.description)}</p>${tags(project.tags || [])}<h3>The challenge</h3><p>${escape(project.challenge)}</p><h3>The approach</h3><p>${escape(project.approach)}</p><h3>What’s built</h3><p>${escape(project.result)}</p><div class="dialog-links">${(project.links || []).map(link=>`<a class="button secondary" href="${escape(safeUrl(link.url))}" target="_blank" rel="noopener noreferrer">${escape(link.label)}</a>`).join('')}<a class="button" href="mailto:${escape(p.email)}?subject=${encodeURIComponent('Let’s discuss '+project.title)}">Discuss this project</a></div>`;
    dialog.showModal();document.body.style.overflow='hidden';
  });
  $('#close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.style.overflow='';});
  $('.menu-toggle').addEventListener('click',()=>{const open=$('#nav-links').classList.toggle('open');$('.menu-toggle').setAttribute('aria-expanded',String(open));});
  $('#nav-links').addEventListener('click',event=>{if(event.target.closest('a')){$('#nav-links').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');}});
  renderProjects();
})();
