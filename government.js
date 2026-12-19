/* GigaValues generated-government panel. Uses local quiz answers; no answers are uploaded. */
var HVGovernment = (function () {
    let people = [];
    let loaded = false;
    const offices = [
        { title: 'Head of Government', categories: [], kind: 'leader' },
        { title: 'Minister of Economy', categories: ['economics'] },
        { title: 'Minister of Defence & Foreign Affairs', categories: ['foreign'] },
        { title: 'Minister of Technology', categories: ['technology'] },
        { title: 'Minister of Culture', categories: ['culture'] },
        { title: 'Minister of the Interior', categories: ['authority', 'social_control'] },
        { title: 'Minister of Infrastructure & Resources', categories: ['territorial_organization', 'resource_management'] }
    ];
    function bestEntry(answers, cats) {
        const entries = [];
        cats.forEach(cat => (answers[cat] || []).forEach(item => {
            const agree = Number(item.agree) || 0;
            if (agree > 0) entries.push({ category: cat, value: item.value, agree });
        }));
        entries.sort((a, b) => b.agree - a.agree);
        return entries[0] || null;
    }
    function personForValue(value) { return people.find(p => (p.values || []).includes(value)) || null; }
    function personForIdeology(label) { return people.find(p => (p.ideologies || []).includes(label)) || null; }
    function personForCategories(categories, used) {
        const pool = people.filter(p => p.candidatePool && !used.has(p.id) &&
            (p.categories || []).some(category => categories.includes(category)));
        return pool.length ? pool[0] : null;
    }
    function addStyles() {
        if (document.getElementById('hv-government-style')) return;
        const style = document.createElement('style');
        style.id = 'hv-government-style';
        style.textContent = `
          #hv-government { width:100%; margin:22px 0 10px; }
          #hv-government .hv-gov-heading { margin:0 0 5px; font-size:1.55rem; text-align:center; }
          #hv-government .hv-gov-note { margin:0 auto 16px; max-width:760px; text-align:center; color:var(--text-dim); font-size:.86rem; line-height:1.55; }
          #hv-government .hv-gov-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
          #hv-government .hv-gov-card { display:flex; align-items:center; gap:13px; min-width:0; padding:13px; border:1px solid var(--card-border); border-radius:17px; background:var(--card-bg); box-shadow:var(--soft-shadow); }
          #hv-government .hv-gov-card:first-child { grid-column:1/-1; }
          #hv-government .hv-gov-portrait,#hv-government .hv-gov-placeholder { width:82px; height:94px; flex:none; object-fit:cover; object-position:center 25%; border-radius:12px; background:var(--accent-soft); }
          #hv-government .hv-gov-placeholder { display:grid; place-items:center; color:var(--text-dim); font-size:1.7rem; font-weight:700; }
          #hv-government .hv-gov-copy { min-width:0; }
          #hv-government .hv-gov-office { color:var(--neon-cyan,var(--accent-primary)); font-size:.72rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; }
          #hv-government .hv-gov-person { margin-top:3px; font-size:1rem; font-weight:700; overflow-wrap:anywhere; }
          #hv-government .hv-gov-movement { margin-top:3px; color:var(--text-dim); font-size:.78rem; }
          #hv-government .hv-gov-card p { margin:6px 0 0; color:var(--text-dim); font-size:.78rem; line-height:1.4; }
          #hv-government .hv-gov-card small { display:block; margin-top:5px; color:var(--text-dim); font-size:.65rem; overflow-wrap:anywhere; }
          #hv-government .hv-gov-associates { margin:18px 0 9px; font-size:1.05rem; }
          #hv-government .hv-gov-footnote { margin:12px 4px 0; color:var(--text-dim); font-size:.72rem; line-height:1.5; }
          @media(max-width:650px) { #hv-government .hv-gov-grid { grid-template-columns:1fr; } #hv-government .hv-gov-card:first-child { grid-column:auto; } }
        `;
        document.head.appendChild(style);
    }
    async function loadPeople() {
        if (loaded) return;
        loaded = true;
        try {
            const response = await fetch('data/government_people.json', { cache: 'no-cache' });
            if (response.ok) {
                const data = await response.json();
                people = Array.isArray(data.people) ? data.people : [];
            }
        } catch (e) { console.warn('Government people database could not be loaded.', e); }
    }
    async function findCommonsPortrait(person, img) {
        if (!person || !person.commonsSearch || img.dataset.remoteTried) return;
        img.dataset.remoteTried = '1';
        try {
            const params = new URLSearchParams({
                action:'query', generator:'search', gsrsearch:'filetype:bitmap ' + person.commonsSearch,
                gsrnamespace:'6', gsrlimit:'10', prop:'imageinfo', iiprop:'url|extmetadata',
                iiurlwidth:'480', format:'json', origin:'*'
            });
            const response = await fetch('https://commons.wikimedia.org/w/api.php?' + params.toString());
            if (!response.ok) return;
            const data = await response.json();
            const pages = Object.values((data.query && data.query.pages) || {});
            const valid = pages.find(page => {
                const info = (page.imageinfo || [])[0] || {};
                const meta = info.extmetadata || {};
                const license = ((meta.LicenseShortName || {}).value || '').toLowerCase();
                return info.thumburl && license && license !== 'unknown' && license !== 'fair use';
            });
            if (valid) {
                const info = valid.imageinfo[0];
                img.src = info.thumburl;
                img.dataset.portraitSource = info.descriptionurl || '';
                img.title = 'Portrait source: Wikimedia Commons — ' + valid.title;
                const copy = img.parentNode.querySelector('.hv-gov-copy');
                if (copy && !copy.querySelector('.hv-gov-attribution')) {
                    const credit = document.createElement('small');
                    credit.className = 'hv-gov-attribution';
                    const license = ((info.extmetadata || {}).LicenseShortName || {}).value || 'licence details';
                    const artist = ((info.extmetadata || {}).Artist || {}).value || 'Wikimedia Commons contributor';
                    credit.textContent = 'Portrait: ' + artist + ' · ' + license;
                    if (info.descriptionurl) {
                        const link = document.createElement('a');
                        link.href = info.descriptionurl;
                        link.target = '_blank';
                        link.rel = 'noopener noreferrer';
                        link.textContent = 'Source';
                        credit.append(' · ', link);
                    }
                    copy.appendChild(credit);
                }
            }
        } catch (e) { /* local asset remains the fallback */ }
    }
    function makeCard(office, person, movement, reason) {
        const article = document.createElement('article');
        article.className = 'hv-gov-card';
        if (person) {
            const img = document.createElement('img');
            img.className = 'hv-gov-portrait';
            img.loading = 'lazy';
            img.alt = 'Portrait of ' + person.name;
            img.src = person.image || 'images/government/' + person.id + '.jpg';
            img.onerror = () => findCommonsPortrait(person, img);
            article.appendChild(img);
        } else {
            const placeholder = document.createElement('div');
            placeholder.className = 'hv-gov-placeholder';
            placeholder.textContent = '?';
            article.appendChild(placeholder);
        }
        const copy = document.createElement('div');
        copy.className = 'hv-gov-copy';
        const officeEl = document.createElement('div'); officeEl.className = 'hv-gov-office'; officeEl.textContent = office;
        const nameEl = document.createElement('div'); nameEl.className = 'hv-gov-person'; nameEl.textContent = person ? person.name : 'No figure mapped yet';
        const movementEl = document.createElement('div'); movementEl.className = 'hv-gov-movement'; movementEl.textContent = movement || 'Movement association not yet mapped';
        const description = document.createElement('p'); description.textContent = person ? person.association : (reason || 'No curated historical association is stored for this result yet.');
        copy.append(officeEl, nameEl, movementEl, description);
        if (person && person.sourceUrl) {
            const attribution = document.createElement('small');
            attribution.className = 'hv-gov-attribution';
            attribution.textContent = 'Portrait licence: ' + (person.license || 'see source') + ' · ' + (person.artist || 'Wikimedia Commons') + ' · ';
            const sourceLink = document.createElement('a');
            sourceLink.href = person.sourceUrl;
            sourceLink.target = '_blank';
            sourceLink.rel = 'noopener noreferrer';
            sourceLink.textContent = 'Original source';
            attribution.appendChild(sourceLink);
            copy.appendChild(attribution);
        }
        article.appendChild(copy);
        return article;
    }
    async function update(answers) {
        const box = document.getElementById('hv-government');
        if (!box) return;
        const touched = Object.keys(answers || {}).some(cat => answers[cat] && answers[cat].length);
        box.style.display = touched ? 'block' : 'none';
        if (!touched) return;
        await loadPeople();
        let ranked = [];
        try { ranked = HV.closestIdeologies(answers, null, 20); } catch (e) {}
        const leadingIdeology = ranked[0] ? ranked[0].label : 'No clear ideological match';
        const used = new Set();
        const grid = document.createElement('div');
        grid.className = 'hv-gov-grid';
        offices.forEach((office, index) => {
            const entry = index === 0 ? null : bestEntry(answers, office.categories);
            let person = index === 0 ? personForIdeology(leadingIdeology) : (entry ? personForValue(entry.value) : null);
            if (!person) {
                const fallbackCategories = index === 0 ? ['philosophy', 'authority', 'culture'] : office.categories;
                person = personForCategories(fallbackCategories, used);
            }
            if (person && used.has(person.id)) {
                person = people.find(p => !used.has(p.id) && (p.values || []).some(v => office.categories.some(cat => HV.categoryOf[v] === cat))) || person;
            }
            if (person) used.add(person.id);
            const movement = index === 0 ? leadingIdeology : (entry ? HV.nameOf(entry.category, entry.value) : 'No positive answer in this portfolio');
            const reason = entry ? 'Selected because this was your strongest positive answer in this portfolio.' :
                (index === 0 ? 'The leading ideological match is shown above; no person has been curated for it yet.' : 'Add a positive answer in this area to personalise this portfolio.');
            grid.appendChild(makeCard(office.title, person, movement, reason));
        });
        const associates = [];
        ranked.forEach(match => {
            const p = personForIdeology(match.label);
            if (p && !used.has(p.id) && !associates.some(x => x.id === p.id)) associates.push(p);
        });
        if (associates.length < 2) {
            people.forEach(p => {
                if (!used.has(p.id) && associates.length < 2 && (p.ideologies || []).some(label => ranked.slice(0, 5).some(r => r.label === label))) associates.push(p);
            });
        }
        box.innerHTML = '';
        const heading = document.createElement('h2'); heading.className = 'hv-gov-heading'; heading.textContent = 'Your Ideal Government';
        const note = document.createElement('p'); note.className = 'hv-gov-note'; note.textContent = 'A playful cabinet assembled from your strongest positive answers. Historical associations are descriptive, not endorsements; broad portfolio candidates are labelled separately from specific ideological matches.';
        box.append(heading, note, grid);
        if (associates.length) {
            const subheading = document.createElement('h3'); subheading.className = 'hv-gov-associates'; subheading.textContent = 'Other figures associated with your closest movements';
            const row = document.createElement('div'); row.className = 'hv-gov-grid';
            associates.slice(0, 2).forEach(p => row.appendChild(makeCard('Movement associate', p, (p.ideologies || []).join(' · '), 'A documented association in the curated people database.')));
            box.append(subheading, row);
        }
        const foot = document.createElement('p'); foot.className = 'hv-gov-footnote';
        foot.textContent = 'This is a fictional results visualisation, not a recommendation for real-world appointments or policies. Historical figures may have held views that differ substantially from yours.';
        box.appendChild(foot);
    }
    return { update };
})();