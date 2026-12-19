/* Interactive historical cabinet panel for GigaValues. */
var HVGovernment = (function () {
    var people = [];
    var loaded = false;
    var state = null;
    var offices = [
        { title: "Political leader", categories: [], kind: "leader" },
        { title: "Deputy political leader", categories: [], kind: "leader" },
        { title: "Minister of the economy", categories: ["economics", "resource_management"] },
        { title: "Foreign minister", categories: ["foreign", "nation"] },
        { title: "Minister of defence", categories: ["authority", "social_control"] },
        { title: "Minister of the interior", categories: ["authority", "territorial_organization"] },
        { title: "Minister of justice", categories: ["social_control", "culture"] },
        { title: "Minister of culture and education", categories: ["culture", "philosophy", "social_change"] },
        { title: "Minister of science and technology", categories: ["technology"] },
        { title: "Minister of infrastructure and resources", categories: ["territorial_organization", "resource_management"] }
    ];

    function esc(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
            return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
        });
    }
    function initials(name) {
        return String(name || "?").split(/\s+/).slice(0, 2).map(function (part) { return part.charAt(0); }).join("").toUpperCase();
    }
    function addStyles() {
        if (document.getElementById("hv-government-style")) return;
        var style = document.createElement("style");
        style.id = "hv-government-style";
        style.textContent = [
          "#hv-government{width:100%;margin:26px 0 12px;color:var(--text-primary);}",
          "#hv-government .hvg-head{display:flex;justify-content:space-between;align-items:end;gap:14px;flex-wrap:wrap;margin:0 0 14px;}",
          "#hv-government .hvg-title{margin:0;font-size:clamp(1.35rem,2.4vw,1.9rem);font-weight:800;}",
          "#hv-government .hvg-note{margin:5px 0 0;color:var(--text-dim);font-size:.82rem;line-height:1.5;max-width:760px;}",
          "#hv-government .hvg-actions{display:flex;gap:7px;flex-wrap:wrap;}",
          "#hv-government button{font:inherit;cursor:pointer;}",
          "#hv-government .hvg-actions button,#hv-government .hvg-detail-actions button{border:1px solid var(--card-border);border-radius:10px;padding:8px 13px;background:var(--card-bg);color:var(--text-primary);font-weight:700;font-size:.78rem;}",
          "#hv-government .hvg-actions button:first-child,#hv-government .hvg-detail-actions button:first-child{background:var(--accent-primary);border-color:var(--accent-primary);color:white;}",
          "#hv-government .hvg-actions button:hover,#hv-government .hvg-detail-actions button:hover{filter:brightness(1.08);}",
          "#hv-government .hvg-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:14px 0;}",
          "#hv-government .hvg-stat{display:grid;gap:2px;padding:12px 14px;border:1px solid var(--card-border);border-radius:13px;background:var(--card-bg);}",
          "#hv-government .hvg-stat small{font-size:.64rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-dim);font-weight:800;}",
          "#hv-government .hvg-stat b{font-size:1.35rem;line-height:1.25;}",
          "#hv-government .hvg-stat span{font-size:.68rem;color:var(--text-dim);}",
          "#hv-government .hvg-main{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(260px,.9fr);gap:14px;align-items:start;}",
          "#hv-government .hvg-cabinet{display:grid;gap:11px;min-width:0;}",
          "#hv-government .hvg-leaders{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}",
          "#hv-government .hvg-ministers{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;}",
          "#hv-government .hvg-card{position:relative;overflow:hidden;display:grid;grid-template-columns:52px minmax(0,1fr);grid-template-areas:'role role' 'face name' 'fit fit';gap:8px 10px;align-items:center;text-align:left;width:100%;min-width:0;padding:13px 11px 11px;border:1px solid var(--card-border);border-radius:14px;background:var(--card-bg);color:var(--text-primary);transition:transform .15s,border-color .15s,box-shadow .15s;}",
          "#hv-government .hvg-card:before{content:'';position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,var(--accent-primary),var(--neon-cyan,var(--accent-primary)));}",
          "#hv-government .hvg-card:hover{transform:translateY(-2px);box-shadow:var(--soft-shadow);}",
          "#hv-government .hvg-card[aria-pressed=true]{border-color:var(--accent-primary);box-shadow:0 0 0 2px var(--accent-soft);}",
          "#hv-government .hvg-role{grid-area:role;font-size:.62rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--text-dim);min-height:1.5em;}",
          "#hv-government .hvg-photo{grid-area:face;width:52px;height:60px;border-radius:10px;object-fit:cover;object-position:center 22%;background:var(--accent-soft);}",
          "#hv-government .hvg-initials{grid-area:face;width:52px;height:60px;border-radius:10px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent-primary);font-weight:900;font-size:1.05rem;}",
          "#hv-government .hvg-name{grid-area:name;display:grid;gap:3px;min-width:0;}",
          "#hv-government .hvg-name b{font-size:.83rem;line-height:1.2;overflow-wrap:anywhere;}",
          "#hv-government .hvg-name i{font-style:normal;font-size:.66rem;color:var(--text-dim);line-height:1.3;}",
          "#hv-government .hvg-fit{grid-area:fit;display:flex;align-items:center;gap:7px;font-size:.68rem;font-weight:800;}",
          "#hv-government .hvg-fit s{height:5px;flex:1;background:var(--card-border);border-radius:5px;overflow:hidden;}",
          "#hv-government .hvg-fit u{display:block;height:100%;background:var(--accent-primary);border-radius:5px;}",
          "#hv-government .hvg-card.leader{padding:16px 13px 12px;}",
          "#hv-government .hvg-card.leader .hvg-photo,#hv-government .hvg-card.leader .hvg-initials{width:66px;height:76px;}",
          "#hv-government .hvg-card.leader .hvg-name b{font-size:1rem;}",
          "#hv-government .hvg-detail{border:1px solid var(--card-border);border-radius:16px;background:var(--card-bg);padding:15px;min-width:0;box-shadow:var(--soft-shadow);}",
          "#hv-government .hvg-detail-label{font-size:.65rem;letter-spacing:.1em;text-transform:uppercase;color:var(--accent-primary);font-weight:900;}",
          "#hv-government .hvg-person{display:grid;grid-template-columns:68px minmax(0,1fr);gap:12px;align-items:center;margin:10px 0 12px;}",
          "#hv-government .hvg-person .hvg-photo,#hv-government .hvg-person .hvg-initials{width:68px;height:78px;}",
          "#hv-government .hvg-person h3{margin:0;font-size:1.02rem;line-height:1.2;}",
          "#hv-government .hvg-person p{margin:4px 0 0;color:var(--text-dim);font-size:.72rem;}",
          "#hv-government .hvg-association{font-size:.78rem;line-height:1.5;margin:8px 0;color:var(--text-primary);}",
          "#hv-government .hvg-meta{font-size:.67rem;line-height:1.5;color:var(--text-dim);overflow-wrap:anywhere;}",
          "#hv-government .hvg-meta a{color:var(--accent-primary);font-weight:700;}",
          "#hv-government .hvg-divider{border:0;border-top:1px solid var(--card-border);margin:13px 0;}",
          "#hv-government .hvg-alts-title{font-size:.64rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:var(--text-dim);margin:0 0 6px;}",
          "#hv-government .hvg-alt{display:flex;align-items:center;gap:8px;width:100%;padding:7px;border:0;border-radius:9px;background:transparent;color:var(--text-primary);text-align:left;font-size:.74rem;}",
          "#hv-government .hvg-alt:hover{background:var(--accent-soft);}",
          "#hv-government .hvg-alt .hvg-photo,#hv-government .hvg-alt .hvg-initials{width:30px;height:34px;border-radius:7px;}",
          "#hv-government .hvg-alt span{flex:1;min-width:0;}",
          "#hv-government .hvg-alt b{font-size:.73rem;}",
          "#hv-government .hvg-alt em{font-style:normal;font-weight:800;color:var(--accent-primary);}",
          "#hv-government .hvg-detail-actions{display:flex;gap:7px;margin-top:12px;}",
          "#hv-government .hvg-foot{margin:12px 2px 0;color:var(--text-dim);font-size:.68rem;line-height:1.5;}",
          "@media(max-width:980px){#hv-government .hvg-main{grid-template-columns:1fr;}#hv-government .hvg-detail{order:2;}#hv-government .hvg-stats{grid-template-columns:repeat(2,minmax(0,1fr));}}",
          "@media(max-width:650px){#hv-government .hvg-leaders{grid-template-columns:1fr;}#hv-government .hvg-ministers{grid-template-columns:repeat(2,minmax(0,1fr));}#hv-government .hvg-card{grid-template-columns:44px minmax(0,1fr);padding:11px 9px;}#hv-government .hvg-photo,#hv-government .hvg-initials{width:44px;height:52px;}#hv-government .hvg-card.leader .hvg-photo,#hv-government .hvg-card.leader .hvg-initials{width:58px;height:68px;}}",
          "@media(max-width:380px){#hv-government .hvg-ministers{grid-template-columns:1fr;}#hv-government .hvg-stats{grid-template-columns:1fr 1fr;}}",
          "#hv-government{max-width:1180px;margin:34px auto 18px;}#hv-government .hvg-head{padding:24px 26px;border:1px solid var(--card-border);border-radius:20px;background:linear-gradient(120deg,var(--card-bg),var(--accent-soft));align-items:center;}#hv-government .hvg-title{letter-spacing:-.04em;font-size:clamp(1.8rem,3vw,2.45rem);}#hv-government .hvg-note{max-width:720px;font-size:.86rem;}#hv-government .hvg-actions button{padding:10px 16px;border-radius:11px;}#hv-government .hvg-stats{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:16px 0 22px;}#hv-government .hvg-stat{padding:14px 16px;border-radius:14px;background:var(--card-bg);}#hv-government .hvg-stat b{font-size:1.55rem;}#hv-government .hvg-main{display:flex;flex-direction:column;gap:18px;}#hv-government .hvg-cabinet{gap:20px;}#hv-government .hvg-leaders{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;}#hv-government .hvg-card{grid-template-columns:76px minmax(0,1fr);grid-template-areas:'role role' 'face name' 'fit fit';gap:9px 14px;padding:16px;border-radius:16px;background:var(--card-bg);min-height:0;}#hv-government .hvg-card:before{height:3px;}#hv-government .hvg-role{font-size:.68rem;letter-spacing:.09em;}#hv-government .hvg-photo,#hv-government .hvg-initials{width:76px;height:88px;border-radius:11px;}#hv-government .hvg-name b{font-size:1rem;line-height:1.25;}#hv-government .hvg-name i{font-size:.74rem;}#hv-government .hvg-fit{font-size:.74rem;margin-top:2px;}#hv-government .hvg-card.leader{grid-template-columns:92px minmax(0,1fr);min-height:174px;padding:19px;border-radius:18px;}#hv-government .hvg-card.leader .hvg-photo,#hv-government .hvg-card.leader .hvg-initials{width:92px;height:108px;border-radius:12px;}#hv-government .hvg-card.leader .hvg-name b{font-size:1.18rem;}#hv-government .hvg-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:stretch;}#hv-government .hvg-group{min-width:0;padding:15px;border:1px solid var(--card-border);border-radius:17px;background:var(--card-bg);}#hv-government .hvg-group h3{margin:0 0 13px;font-size:.74rem;letter-spacing:.09em;line-height:1.35;text-transform:uppercase;color:var(--accent-primary);min-height:2em;}#hv-government .hvg-group-grid{display:grid;grid-template-columns:1fr;gap:8px;}#hv-government .hvg-group .hvg-card{height:100%;grid-template-columns:64px minmax(0,1fr);padding:13px;grid-template-areas:'role role' 'face name' 'fit fit';}#hv-government .hvg-group .hvg-photo,#hv-government .hvg-group .hvg-initials{width:64px;height:74px;border-radius:10px;}#hv-government .hvg-detail{position:static;width:auto;padding:20px 22px;border-radius:18px;box-shadow:none;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);column-gap:26px;align-items:start;}#hv-government .hvg-detail-label{grid-column:1/-1;font-size:.7rem;margin-bottom:4px;}#hv-government .hvg-person{grid-column:1;grid-row:2;grid-template-columns:92px minmax(0,1fr);gap:16px;margin:8px 0 14px;}#hv-government .hvg-person .hvg-photo,#hv-government .hvg-person .hvg-initials{width:92px;height:108px;border-radius:12px;}#hv-government .hvg-person h3{font-size:1.25rem;}#hv-government .hvg-person p{font-size:.78rem;}#hv-government .hvg-association,#hv-government .hvg-meta{grid-column:1;font-size:.78rem;}#hv-government .hvg-divider{grid-column:1/-1;width:100%;}#hv-government .hvg-alts-title{grid-column:2;}#hv-government .hvg-alt{grid-column:2;border-bottom:1px solid var(--card-border);border-radius:0;padding:9px 3px;}#hv-government .hvg-detail-actions{grid-column:2;}#hv-government .hvg-detail input,#hv-government datalist{grid-column:2;}#hv-government .hvg-foot{max-width:920px;margin:16px auto 0;text-align:center;font-size:.7rem;}@media(max-width:900px){#hv-government .hvg-groups{grid-template-columns:1fr;}#hv-government .hvg-group h3{min-height:0;}#hv-government .hvg-group .hvg-card{max-width:420px;}#hv-government .hvg-detail{grid-template-columns:1fr;}#hv-government .hvg-detail-label,#hv-government .hvg-person,#hv-government .hvg-association,#hv-government .hvg-meta,#hv-government .hvg-divider,#hv-government .hvg-alts-title,#hv-government .hvg-alt,#hv-government .hvg-detail-actions,#hv-government .hvg-detail input{grid-column:1;grid-row:auto;}}@media(max-width:650px){#hv-government .hvg-head{padding:19px;}#hv-government .hvg-stats{grid-template-columns:repeat(2,minmax(0,1fr));}#hv-government .hvg-leaders{grid-template-columns:1fr;}#hv-government .hvg-card.leader{min-height:0;}#hv-government .hvg-detail{padding:16px;}#hv-government .hvg-group .hvg-card{max-width:none;}}@media(max-width:420px){#hv-government .hvg-stats{gap:7px;}#hv-government .hvg-stat{padding:10px;}#hv-government .hvg-stat b{font-size:1.25rem;}#hv-government .hvg-group{padding:11px;}}",
          "#hv-government{max-width:1120px;margin:42px auto 28px;color:#f2eee5;font-family:inherit;}#hv-government .hvg-head{padding:0 0 22px;margin:0 0 22px;border:0;border-bottom:1px solid #343b49;border-radius:0;background:transparent;align-items:flex-end;}#hv-government .hvg-title{font-family:Georgia,serif;font-size:clamp(2rem,4vw,3.15rem);font-weight:500;letter-spacing:-.045em;color:#f3eee3;}#hv-government .hvg-note{max-width:620px;color:#a8adba;font-size:.88rem;}#hv-government .hvg-actions button,#hv-government .hvg-detail-actions button{border:1px solid #596174;border-radius:3px;background:#1a2130;color:#f2eee5;padding:10px 15px;font-size:.78rem;letter-spacing:.02em;}#hv-government .hvg-actions button:first-child,#hv-government .hvg-detail-actions button:first-child{background:#c5a66b;border-color:#c5a66b;color:#171923;}#hv-government .hvg-stats{display:none;}#hv-government .hvg-main{display:flex;flex-direction:column;gap:26px;}#hv-government .hvg-cabinet{gap:24px;}#hv-government .hvg-leaders{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;}#hv-government .hvg-card{background:#151b27;border:1px solid #394252;border-radius:5px;box-shadow:none;padding:17px;gap:11px 15px;transition:background .15s,border-color .15s;}#hv-government .hvg-card:before{display:none;}#hv-government .hvg-card:hover{transform:none;background:#1b2432;border-color:#b99a61;box-shadow:none;}#hv-government .hvg-card[aria-pressed=true]{border:1px solid #c5a66b;box-shadow:inset 0 0 0 1px #c5a66b;}#hv-government .hvg-role{color:#c5a66b;font-size:.68rem;letter-spacing:.12em;}#hv-government .hvg-photo,#hv-government .hvg-initials{border-radius:3px;background:#30394a;}#hv-government .hvg-name b{color:#f4efe5;font-family:Georgia,serif;font-size:1.12rem;font-weight:600;}#hv-government .hvg-name i{color:#a8adba;font-size:.75rem;}#hv-government .hvg-fit{color:#d9c69e;}#hv-government .hvg-fit s{background:#3a4352;}#hv-government .hvg-fit u{background:#c5a66b;}#hv-government .hvg-card.leader{min-height:164px;padding:20px;grid-template-columns:104px minmax(0,1fr);border-radius:5px;}#hv-government .hvg-card.leader .hvg-photo,#hv-government .hvg-card.leader .hvg-initials{width:104px;height:118px;border-radius:3px;}#hv-government .hvg-card.leader .hvg-name b{font-size:1.35rem;}#hv-government .hvg-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;}#hv-government .hvg-group{padding:17px;border:1px solid #394252;border-radius:5px;background:#101621;}#hv-government .hvg-group h3{color:#c5a66b;font-size:.7rem;letter-spacing:.13em;min-height:2.4em;margin-bottom:15px;}#hv-government .hvg-group .hvg-card{background:#1a2230;padding:14px;grid-template-columns:70px minmax(0,1fr);border-color:#3a4352;}#hv-government .hvg-group .hvg-photo,#hv-government .hvg-group .hvg-initials{width:70px;height:82px;border-radius:3px;}#hv-government .hvg-detail{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(280px,.9fr);gap:10px 28px;align-items:start;padding:24px;border:1px solid #424b5c;border-radius:5px;background:#151b27;box-shadow:none;}#hv-government .hvg-detail-label{grid-column:1/-1;color:#c5a66b;font-size:.68rem;letter-spacing:.13em;}#hv-government .hvg-person{grid-column:1;grid-row:2;grid-template-columns:112px minmax(0,1fr);gap:18px;margin:4px 0 12px;}#hv-government .hvg-person .hvg-photo,#hv-government .hvg-person .hvg-initials{width:112px;height:132px;border-radius:3px;}#hv-government .hvg-person h3{font-family:Georgia,serif;font-size:1.55rem;font-weight:500;color:#f3eee3;}#hv-government .hvg-person p,#hv-government .hvg-meta{color:#a8adba;font-size:.78rem;}#hv-government .hvg-association{color:#e0ddd5;font-size:.88rem;line-height:1.65;}#hv-government .hvg-meta a{color:#d4b77f;}#hv-government .hvg-divider{border-color:#394252;}#hv-government .hvg-alts-title{grid-column:2;color:#c5a66b;font-size:.68rem;letter-spacing:.12em;}#hv-government .hvg-alt{grid-column:2;padding:10px 4px;border-bottom:1px solid #343d4c;border-radius:0;color:#eee9df;font-size:.8rem;}#hv-government .hvg-alt:hover{background:#202a39;}#hv-government .hvg-alt em{color:#d4b77f;}#hv-government .hvg-detail-actions{grid-column:2;}#hv-government .hvg-foot{max-width:850px;margin:18px auto 0;text-align:center;color:#8f97a7;font-size:.72rem;line-height:1.6;}@media(max-width:850px){#hv-government .hvg-groups{grid-template-columns:1fr;}#hv-government .hvg-group h3{min-height:0;}#hv-government .hvg-group .hvg-card{max-width:none;}#hv-government .hvg-detail{grid-template-columns:1fr;}#hv-government .hvg-detail-label,#hv-government .hvg-person,#hv-government .hvg-association,#hv-government .hvg-meta,#hv-government .hvg-divider,#hv-government .hvg-alts-title,#hv-government .hvg-alt,#hv-government .hvg-detail-actions,#hv-government .hvg-detail input{grid-column:1;grid-row:auto;}}@media(max-width:600px){#hv-government .hvg-head{align-items:flex-start;padding-bottom:17px;}#hv-government .hvg-actions{width:100%;}#hv-government .hvg-leaders{grid-template-columns:1fr;}#hv-government .hvg-card.leader{min-height:0;}#hv-government .hvg-detail{padding:17px;}#hv-government .hvg-person{grid-template-columns:84px minmax(0,1fr);}#hv-government .hvg-person .hvg-photo,#hv-government .hvg-person .hvg-initials{width:84px;height:100px;}}",
        ].join("");
        document.head.appendChild(style);
    }
    function loadPeople() {
        if (loaded) return Promise.resolve();
        loaded = true;
        return Promise.all([
            fetch("data/government_people.json", { cache: "no-cache" }).then(function (response) {
                if (!response.ok) throw new Error("Could not load curated historical figure database");
                return response.json();
            }),
            fetch("data/neoaxes_people.json", { cache: "no-cache" }).then(function (response) {
                if (!response.ok) throw new Error("Could not load historical portrait collection");
                return response.json();
            })
        ]).then(function (datasets) {
            var curated = Array.isArray(datasets[0].people) ? datasets[0].people : [];
            var imported = Array.isArray(datasets[1].people) ? datasets[1].people : [];
            var names = new Set(curated.map(function (person) { return String(person.name || "").toLowerCase(); }));
            people = curated.concat(imported.filter(function (person) {
                var key = String(person.name || "").toLowerCase();
                if (names.has(key)) return false;
                names.add(key);
                return true;
            }));
        }).catch(function (error) {
            loaded = false;
            console.warn("Government figure database unavailable.", error);
        });
    }
    function allPositive(answers) {
        var list = [];
        Object.keys(answers || {}).forEach(function (category) {
            (answers[category] || []).forEach(function (item) {
                if (Number(item.agree) > 0) list.push({ category: category, value: item.value, agree: Number(item.agree) });
            });
        });
        return list;
    }
    // Crosswalk GigaValues answers to the imported 20-dimension historical profiles.
    // Only explicit directional terms are used; unrecognised answers do not invent a pole.
    var axisRules = [
        { id:"econ", categories:["economics","resource_management"], left:["socialis","communis","collectiv","cooperativ","solidarit","redistribut","parecon","mutual"], right:["market","capital","laissez","privat","voluntar","free_trade","corporat"] },
        { id:"state", categories:["authority","territorial_organization"], left:["decentral","local","confeder","federal","communal","autonom","anarch"], right:["central","unitary","hypercentral","centralis"] },
        { id:"auth", categories:["authority","social_control"], left:["libert","freedom","anarch","permissiv","civil_liberal"], right:["authoritarian","order","statism","total","autocrat","disciplin"] },
        { id:"social", categories:["culture"], left:["progress","reform","modern","secular_human","emancipat"], right:["tradition","conserv","reaction","religious_trad","perennial"] },
        { id:"world", categories:["foreign","nation"], left:["global","international","cosmopolitan","multicultural"], right:["national","nationalis","imperial","isolation","racial_national"] },
        { id:"faith", categories:["philosophy","culture"], left:["secular","atheis","laic"], right:["theocrat","religious","clerical"] },
        { id:"piety", categories:["philosophy"], left:["secular","atheis","agnostic"], right:["devout","religious","piet","faith"] },
        { id:"eco", categories:["resource_management","technology"], left:["green","ecolog","agrarian","primitiv","ludd"], right:["industrial","technocapital","acceleration","productiv"] },
        { id:"tech", categories:["technology"], left:["primitiv","ludd","cautious","degrowth"], right:["acceleration","technocapital","futur","transhuman","technocrat"] },
        { id:"rule", categories:["authority","philosophy"], left:["popular","democra","council","referendum"], right:["expert","technocra","meritocra","epistocra"] },
        { id:"force", categories:["foreign","authority"], left:["pacif","nonviol","antiwar"], right:["militar","imperial","expansion","hawk"] },
        { id:"praxis", categories:["social_change"], left:["reform","gradual","evolution"], right:["revolution","insurrection","rupture","general_strike"] },
        { id:"identity", categories:["nation"], left:["civic","citizen","civic_national"], right:["ethnic","racial","ancestr","blood"] },
        { id:"equality", categories:["social_control","economics"], left:["egalitar","equal","classless","redistribut"], right:["hierarch","aristocra","elit","social_darwin"] },
        { id:"regime", categories:["authority","social_control"], left:["plural","democra","multiparty","liberal"], right:["autocra","one_party","total","dictat"] },
        { id:"diversity", categories:["culture","nation"], left:["multicultural","plural","divers","cosmopolitan"], right:["assimilat","homogen","ethnonational","monoethnic"] },
        { id:"land", categories:["resource_management","economics"], left:["agrarian","rural","peasant","land_reform"], right:["urban","industrial","metropolitan"] },
        { id:"community", categories:["social_control","economics"], left:["individual","libert","voluntar","egoist"], right:["communit","collectiv","solidarit","communal"] },
        { id:"method", categories:["philosophy","social_change"], left:["pragmat","empiric","experimental","plural"], right:["doctrin","orthodox","dogmat","ideological"] },
        { id:"trade", categories:["economics","foreign","resource_management"], left:["free_trade","open_trade","cosmopolitan","international"], right:["protection","tariff","mercantil","autark"] }
    ];
    function axisProfileFit(person, relevant) {
        if (!person.neoAxesVector || !person.neoAxesAxes) return null;
        var weighted = 0, weightTotal = 0;
        axisRules.forEach(function (rule) {
            var axisIndex = person.neoAxesAxes.indexOf(rule.id);
            if (axisIndex < 0) return;
            var axisItems = relevant.filter(function (item) { return rule.categories.indexOf(item.category) >= 0; });
            axisItems.forEach(function (item) {
                var value = String(item.value || "").toLowerCase().replace(/-/g, "_");
                var label = "";
                try { label = HV.nameOf(item.category, item.value).toLowerCase(); } catch (error) {}
                var haystack = value + " " + label;
                var left = rule.left.some(function (term) { return haystack.indexOf(term) >= 0; });
                var right = rule.right.some(function (term) { return haystack.indexOf(term) >= 0; });
                if (left === right) return;
                var target = left ? 0 : 100;
                var fit = 100 - Math.abs(Number(person.neoAxesVector[axisIndex]) - target);
                weighted += fit * item.agree;
                weightTotal += item.agree;
            });
        });
        return weightTotal ? Math.round(weighted / weightTotal) : null;
    }
    function scorePerson(person, office, answers, ideologies) {
        var relevant = allPositive(answers).filter(function (item) {
            return office.kind === "leader" || office.categories.indexOf(item.category) >= 0;
        });
        var total = relevant.reduce(function (sum, item) { return sum + item.agree; }, 0);
        var matched = relevant.filter(function (item) { return (person.values || []).indexOf(item.value) >= 0; })
            .reduce(function (sum, item) { return sum + item.agree; }, 0);
        var valueFit = total ? Math.round(100 * matched / total) : 0;
        if (person.neoAxesVector && person.neoAxesAxes) {
            var axisFit = axisProfileFit(person, relevant);
            return axisFit == null ? 0 : axisFit;
        }
        if (office.kind === "leader") {
            var rank = ideologies.findIndex(function (match) {
                return (person.ideologies || []).indexOf(match.label) >= 0;
            });
            var ideologyFit = rank >= 0 ? Math.max(35, 100 - rank * 10) : 0;
            return Math.round(Math.max(ideologyFit, valueFit * 0.82));
        }
        var catHits = (person.categories || []).filter(function (category) {
            return office.categories.indexOf(category) >= 0;
        }).length;
        if (matched > 0) return Math.min(100, Math.round(35 + valueFit * 0.65));
        return Math.min(42, 10 + catHits * 10);
    }
    function rankedFor(office) {
        return people.map(function (person) {
            return { person: person, score: scorePerson(person, office, state.answers, state.ideologies) };
        }).sort(function (a, b) { return b.score - a.score || a.person.name.localeCompare(b.person.name); });
    }
    function bestCabinet() {
        var used = new Set();
        state.seats = offices.map(function (office) {
            var choice = rankedFor(office).find(function (entry) { return !used.has(entry.person.id); });
            if (choice) used.add(choice.person.id);
            return choice ? choice.person.id : null;
        });
        state.selected = 0;
    }
    function photo(person, small) {
        if (person && person.image) {
            return '<img class="hvg-photo" loading="lazy" src="' + esc(person.image) + '" alt="Portrait of ' + esc(person.name) + '">';
        }
        return '<span class="hvg-initials" aria-hidden="true">' + esc(initials(person && person.name)) + '</span>';
    }
    var portfolioGroups = [
        { title: "State & security", offices: [3, 4, 5, 6] },
        { title: "Society & knowledge", offices: [7, 8] },
        { title: "Economy & public works", offices: [2, 9] }
    ];
    function representativeIndex(indices) {
        var best = indices[0];
        indices.slice(1).forEach(function (index) {
            var candidate = people.find(function (p) { return p.id === state.seats[index]; });
            var current = people.find(function (p) { return p.id === state.seats[best]; });
            var candidateScore = candidate ? scorePerson(candidate, offices[index], state.answers, state.ideologies) : -1;
            var currentScore = current ? scorePerson(current, offices[best], state.answers, state.ideologies) : -1;
            if (candidateScore > currentScore) best = index;
        });
        return best;
    }
    function card(index, roleOverride) {
        var office = offices[index];
        var person = people.find(function (p) { return p.id === state.seats[index]; });
        if (!person) return "";
        var score = scorePerson(person, office, state.answers, state.ideologies);
        var tags = (person.ideologies || []).slice(0, 2).join(" · ") || (person.categories || []).join(" · ") || (person.neoAxesVector ? "Historical profile" : "Historical figure");
        return '<button type="button" class="hvg-card ' + (office.kind === "leader" ? "leader" : "") + '" data-seat="' + index + '" aria-pressed="' + (state.selected === index) + '">' +
            '<small class="hvg-role">' + esc(roleOverride || office.title) + '</small>' + photo(person) +
            '<span class="hvg-name"><b>' + esc(person.name) + '</b><i>' + esc(tags) + '</i></span>' +
            '<span class="hvg-fit">' + ('<s><u style="width:' + score + '%"></u></s>' + score + '%') + '</span></button>';
    }
    function render() {
        if (!state) return;
        var box = document.getElementById("hv-government");
        if (!box) return;
        var selected = people.find(function (p) { return p.id === state.seats[state.selected]; });
        var currentOffice = offices[state.selected];
        var shownIndices = [0, 1].concat(portfolioGroups.map(function (group) { return representativeIndex(group.offices); }));
        var shownSeats = shownIndices.map(function (index) { return state.seats[index]; });
        var scores = state.seats.map(function (id, index) {
            var p = people.find(function (x) { return x.id === id; });
            return p ? scorePerson(p, offices[index], state.answers, state.ideologies) : 0;
        });
        var scored = shownIndices.map(function (index) { var p = people.find(function (x) { return x.id === state.seats[index]; }); return p ? scorePerson(p, offices[index], state.answers, state.ideologies) : 0; });
        var avg = scored.length ? Math.round(scored.reduce(function (a, b) { return a + b; }, 0) / scored.length) : 0;
        var portraitCount = shownSeats.filter(function (id) {
            var p = people.find(function (x) { return x.id === id; });
            return p && p.image;
        }).length;
        var movementCount = new Set(shownSeats.reduce(function (arr, id) {
            var p = people.find(function (x) { return x.id === id; });
            return arr.concat(p ? (p.ideologies || []) : []);
        }, [])).size;
        var stats = '<div class="hvg-stat"><small>Average alignment</small><b>' + (scored.length ? avg + '%' : '—') + '</b><span>Estimated profile fit</span></div>' +
            '<div class="hvg-stat"><small>Portraits</small><b>' + portraitCount + '/5</b><span>Figures with an available image</span></div>' +
            '<div class="hvg-stat"><small>Cabinet size</small><b>' + shownSeats.filter(Boolean).length + '/5</b><span>Two leaders · three portfolio delegates</span></div>' +
            '<div class="hvg-stat"><small>Portfolios</small><b>3</b><span>Government areas represented</span></div>';
        var alternatives = selected ? rankedFor(currentOffice).filter(function (entry) {
            return entry.person.id !== selected.id && state.seats.indexOf(entry.person.id) < 0;
        }).slice(0, 4) : [];
        var detail = selected ? '<aside class="hvg-detail">' +
            '<div class="hvg-detail-label">' + esc(currentOffice.title) + '</div>' +
            '<div class="hvg-person">' + photo(selected) + '<div><h3>' + esc(selected.name) + '</h3><p>' + esc((selected.ideologies || []).join(" · ") || (selected.categories || []).join(" · ")) + '</p></div></div>' +
            '<p class="hvg-association">' + esc(selected.association || "Historical figure included in the curated database.") + '</p>' +
            '<div class="hvg-meta"><b>Associated values:</b> ' + esc((selected.values || []).join(", ") || "Not specified") + '</div>' +
            ('') +
            (selected.sourceUrl ? '<div class="hvg-meta" style="margin-top:7px"><b>Portrait:</b> ' + esc(selected.license || "licence details") + ' · ' + esc(selected.artist || "creator not listed") + ' · <a href="' + esc(selected.sourceUrl) + '" target="_blank" rel="noopener noreferrer">Original source</a></div>' : '') +
            '<hr class="hvg-divider"><p class="hvg-alts-title">Also in the running</p>' +
            (alternatives.length ? alternatives.map(function (entry) {
                return '<button type="button" class="hvg-alt" data-pick="' + esc(entry.person.id) + '">' + photo(entry.person, true) + '<span><b>' + esc(entry.person.name) + '</b></span><em>' + entry.score + '%</em></button>';
            }).join("") : '<p class="hvg-meta">No other unused figures are mapped to this portfolio yet.</p>') +
            '<div class="hvg-detail-actions"><button type="button" data-action="next">Next candidate ↻</button></div>' +
            '<hr class="hvg-divider"><p class="hvg-alts-title">Find a historical figure</p>' +
            '<input type="text" list="hvg-neoaxes-options" id="hvg-neoaxes-search" placeholder="Search all imported figures…" style="box-sizing:border-box;width:100%;padding:9px;border:1px solid var(--card-border);border-radius:9px;background:var(--card-bg);color:var(--text-primary);font:inherit;font-size:.78rem">' +
            '<datalist id="hvg-neoaxes-options">' + people.filter(function (p) { return p.neoAxesVector && p.neoAxesAxes; }).map(function (p) { return "<option value=\"" + esc(p.name) + "\"></option>"; }).join("") + '</datalist>' +
            '<div class="hvg-detail-actions"><button type="button" data-action="choose-search">Use selected figure</button></div></aside>' :
            '<aside class="hvg-detail"><p class="hvg-meta">No historical figures are available for this seat yet.</p></aside>';
        box.innerHTML = '<div class="hvg-head"><div><h2 class="hvg-title">Your Ideal Government</h2><p class="hvg-note">A fictional cabinet assembled from your quiz results. Historical associations are descriptive, not endorsements; the alignment scores are playful estimates.</p></div>' +
            '<div class="hvg-actions"><button type="button" data-action="best">Best cabinet</button><button type="button" data-action="shuffle">Shuffle</button></div></div>' +
            '<div class="hvg-stats">' + stats + '</div><div class="hvg-main"><div class="hvg-cabinet">' +
            '<div class="hvg-leaders">' + card(0) + card(1) + '</div>' +
            '<div class="hvg-groups">' + portfolioGroups.map(function (group) { var index = representativeIndex(group.offices); return '<section class="hvg-group"><h3>' + esc(group.title) + '</h3><div class="hvg-group-grid">' + card(index, group.title) + '</div></section>'; }).join("") +
            '</div></div>' +
            detail + '</div><p class="hvg-foot">This is a fictional results visualisation, not a recommendation for real-world appointments or policies. Historical figures may have held views that differ substantially from the values represented here. Historical profiles are compared using a cautious crosswalk between matching quiz themes and profile dimensions; unrecognised answers are left out rather than guessed. Scores are approximate, not historical verdicts.</p>';
        box.querySelectorAll("img.hvg-photo").forEach(function (img) {
            img.addEventListener("error", function () {
                var fallback = document.createElement("span");
                fallback.className = "hvg-initials";
                fallback.textContent = initials(img.alt.replace(/^Portrait of /, ""));
                img.replaceWith(fallback);
            }, { once: true });
        });
    }
    function bind(box) {
        if (box.dataset.hvgBound) return;
        box.dataset.hvgBound = "1";
        box.addEventListener("click", function (event) {
            var button = event.target.closest("button");
            if (!button || !box.contains(button)) return;
            if (button.dataset.seat !== undefined) state.selected = Number(button.dataset.seat);
            else if (button.dataset.pick) {
                state.seats[state.selected] = button.dataset.pick;
            } else if (button.dataset.action === "best") bestCabinet();
            else if (button.dataset.action === "choose-search") {
                var search = box.querySelector("#hvg-neoaxes-search");
                var query = search ? search.value.trim().toLowerCase() : "";
                var found = people.find(function (person) { return person.name.toLowerCase() === query; });
                if (found) state.seats[state.selected] = found.id;
            }
            else if (button.dataset.action === "shuffle") {
                var used = new Set();
                state.seats = offices.map(function (office) {
                    var choices = rankedFor(office).filter(function (entry) { return !used.has(entry.person.id); }).slice(0, 5);
                    if (!choices.length) return null;
                    var pick = choices[Math.floor(Math.random() * choices.length)].person.id;
                    used.add(pick);
                    return pick;
                });
                state.selected = 0;
            } else if (button.dataset.action === "next") {
                var choices = rankedFor(currentOfficeSafe()).filter(function (entry) {
                    return state.seats.indexOf(entry.person.id) < 0 || entry.person.id === state.seats[state.selected];
                });
                if (choices.length) {
                    var current = state.seats[state.selected];
                    var at = choices.findIndex(function (entry) { return entry.person.id === current; });
                    state.seats[state.selected] = choices[(at + 1) % choices.length].person.id;
                }
            }
            render();
        });
    }
    function currentOfficeSafe() { return offices[state.selected] || offices[0]; }

    function update(answers) {
        var box = document.getElementById("hv-government");
        if (!box) return;
        var touched = Object.keys(answers || {}).some(function (category) { return (answers[category] || []).length > 0; });
        box.style.display = touched ? "block" : "none";
        if (!touched) return;
        var token = String((Number(box.dataset.hvgToken) || 0) + 1);
        box.dataset.hvgToken = token;
        addStyles();
        loadPeople().then(function () {
            if (box.dataset.hvgToken !== token) return;
            var ideologies = [];
            try { ideologies = HV.closestIdeologies(answers, null, 20) || []; } catch (error) {}
            state = { answers: answers, ideologies: ideologies, seats: [], selected: 0 };
            bestCabinet();
            bind(box);
            render();
        });
    }
    return { update: update };
})();