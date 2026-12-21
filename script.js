document.addEventListener('DOMContentLoaded', () => {
    const translations = {
        fr: {
            nav_about:'À propos', nav_journey:'Parcours', nav_credentials:'Certifications', nav_skills:'Compétences', nav_projects:'Projets', nav_contact:'Contact',
            theme_light:'Mode clair', theme_dark:'Mode sombre', hero_eyebrow:'Étudiant · développeur · curieux', hero_title:'Anbid Salifou', hero_text:"Étudiant en classe préparatoire à l'IMSP, je construis des projets en C, Python, web et intelligence artificielle.", hero_projects:'Découvrir mes projets', hero_cv:'Télécharger mon CV', hero_location:'Basé au Bénin', portrait_placeholder:'Portrait à ajouter', portrait_note:'Un espace volontairement laissé libre pour une photo professionnelle.', portrait_caption:'Espace réservé · pas de photo intégrée',
            proof_average:'moyenne en première année de CPGE', proof_studies:'mathématiques & informatique', proof_club:'membre du club IA de l’IMSP', proof_goal:'objectif école d’ingénieurs', about_kicker:'Profil', about_title:'Apprendre sérieusement.<br><em>Construire concrètement.</em>', about_lead:"Je m'appelle Soule Salifou Ola Anbid. Je développe un profil à la rencontre des mathématiques, de la programmation et de l'intelligence artificielle.", about_text:"Lauréat d'une bourse d'excellence au Bénin et étudiant à l'IMSP, j'aime comprendre les systèmes en profondeur avant de les transformer en projets utiles. Ce portfolio rassemble mes expériences, mes apprentissages et les réalisations qui montrent mon évolution.", detail_name_label:'Nom', detail_languages_label:'Langues', detail_languages:'Français · Anglais B1', detail_focus_label:'Focus actuel', detail_focus:'Maths · Python · IA', detail_availability_label:'Échange', detail_availability:'Ouvert aux projets',
            journey_kicker:'Parcours', journey_title:'Une trajectoire fondée<br>sur la <em>rigueur.</em>', achievement_label:'Résultat marquant', achievement_title:'Première année de CPGE réussie sans rattrapage', achievement_text:'Une année exigeante en mathématiques, physique et informatique, menée avec régularité.', timeline_bac_title:'Baccalauréat — Mention Très Bien', timeline_bac_text:'Moyenne de 15 en classe de terminale et troisième place au niveau national.', timeline_cpge_title:'IMSP — Classe préparatoire', timeline_cpge_text:'Spécialisation progressive en mathématiques, informatique et résolution de problèmes.', timeline_now_date:"Aujourd'hui", timeline_now_title:'Construire la suite', timeline_now_text:"Préparer une école d'ingénieurs en intelligence artificielle tout en développant des projets personnels.", engagements_label:'Aussi', engagements_text:"Club d'intelligence artificielle · club de football · apprentissage autonome",
            credentials_kicker:'Certifications', credentials_title:'Les preuves de<br><em>ce que j’apprends.</em>', credentials_intro:'Une certification déjà obtenue, avec les attestations et distinctions qui viendront compléter ce parcours.', credential_nasa_status:'Obtenue · novembre 2026', credential_nasa_title:'NASA Space Apps Challenge', credential_nasa_text:'Distinction « Galactic Problem Solver » pour une participation exceptionnelle au challenge NASA Space Apps des 14–15 novembre 2026.', credential_nasa_link:'Voir l’attestation ↗', credential_nasa_project:'Explorer ASTRA sur GitHub ↗', credential_to_add:'À compléter', credential_cert_title:'Certifications techniques', credential_cert_text:"Titre de la certification, organisme émetteur, date d'obtention et lien vers le document.", credential_training_title:'Attestations de formation', credential_training_text:'Formations suivies en programmation, data, intelligence artificielle ou outils numériques.', credential_awards_title:'Distinctions & engagements', credential_awards_text:'Bourses, concours, responsabilités associatives et autres attestations importantes.', skills_kicker:'Compétences', skills_title:'Des bases solides,<br>une <em>curiosité active.</em>', skill_python:'Machine learning, Flask, Django (débutant), traitement de données.', skill_c:'Logique, structures, algorithmique et développement d’un jeu Snake.', skill_web:'HTML, CSS, JavaScript et interfaces statiques responsive.', skill_ai:'LangChain, Ollama, RAG, SQL, Matplotlib et expérimentation ML.', level_intermediate:'Intermédiaire', level_learning:'En progression', level_exploring:'Exploration',
            projects_kicker:'Sélection', projects_title:'Les projets en disent<br><em>plus que les promesses.</em>', projects_note:"Une sélection de travaux qui documentent mon apprentissage, de l'IA locale aux interfaces web.", project_build:'Projet personnel', project_collab:'Collaboration', project_ai_title:'Tuteur IA de mathématiques & code', project_ai_text:'Un assistant local basé sur Ollama et RAG pour accompagner les exercices, avec historique et analyse de documents.', project_ml_title:'Cahier de vacances', project_ml_text:'Sept mini-projets de machine learning et deep learning construits de A à Z dans une formation collaborative.', project_school_title:'Site du Collège Jean Piaget', project_school_text:"Un site complet conçu avec un collaborateur pour présenter un établissement scolaire.", project_shop_title:'Boutique en ligne', project_shop_text:"Une première expérience de conception d'une interface de commerce avec panier et interactions côté client.", project_portal_title:'Portail scolaire multi-établissements', project_portal_text:'Une application métier pour directions, enseignants, élèves et parents : notes, absences, bulletins PDF et actualités.', project_tasks_title:'Gestionnaire de tâches pour internat', project_tasks_text:'Gestion des résidents, bâtiments, absences et rotations hebdomadaires avec affectation automatique.', project_quiz_title:'QuizLab — entraînement interactif à Python', project_quiz_text:'Un quiz local avec progression, correction immédiate, score final et ajout de questions personnalisées.', project_snake_title:'Snake en C — jeu de console', project_snake_text:'Un jeu Snake en ligne de commande avec déplacement au clavier, score, accélération progressive et collisions.',
            contact_kicker:'Contact', contact_title:'Un projet, une question,<br><em>une idée à partager ?</em>', contact_text:"Le plus simple est de m'écrire. Je réponds avec plaisir aux échanges autour de la programmation, de l'IA et des projets web.", form_name:'Nom complet', form_email:'Adresse e-mail', form_message:'Votre message', form_send:'Préparer le message', form_mailto:'Votre application de messagerie va s’ouvrir avec le message prérempli.', footer_note:'Portfolio personnel · conçu avec intention', footer_top:'Retour en haut ↑', assistant_title:"À propos d'Anbid", assistant_welcome:'Je peux répondre rapidement sur le parcours, les compétences, les projets ou le contact.', assistant_placeholder:'Posez une question…', assistant_unknown:'Je n’ai pas trouvé la réponse. Essayez une suggestion ou écrivez directement à Anbid.'
        },
        en: {
            nav_about:'About', nav_journey:'Journey', nav_credentials:'Credentials', nav_skills:'Skills', nav_projects:'Projects', nav_contact:'Contact', theme_light:'Light mode', theme_dark:'Dark mode', hero_eyebrow:'Student · developer · curious mind', hero_title:'Anbid Salifou', hero_text:'Preparatory-class student at IMSP, building projects in C, Python, web development and artificial intelligence.', hero_projects:'Explore my projects', hero_cv:'Download my CV', hero_location:'Based in Benin', portrait_placeholder:'Portrait to add', portrait_note:'A deliberately open space for a professional photograph.', portrait_caption:'Reserved space · no photo included', proof_average:'first-year CPGE average', proof_studies:'mathematics & computer science', proof_club:'IMSP AI club member', proof_goal:'engineering school goal', about_kicker:'Profile', about_title:'Learn seriously.<br><em>Build concretely.</em>', about_lead:'My name is Soule Salifou Ola Anbid. I am building a profile at the intersection of mathematics, programming and artificial intelligence.', about_text:'A scholarship recipient in Benin and an IMSP student, I like understanding systems deeply before turning them into useful projects. This portfolio gathers my experiences, learning and the work that shows my progress.', detail_name_label:'Name', detail_languages_label:'Languages', detail_languages:'French · English B1', detail_focus_label:'Current focus', detail_focus:'Maths · Python · AI', detail_availability_label:'Conversation', detail_availability:'Open to projects', journey_kicker:'Journey', journey_title:'A path built on<br><em>rigour.</em>', achievement_label:'Key result', achievement_title:'Completed my first CPGE year without resits', achievement_text:'A demanding year in mathematics, physics and computer science, approached with consistency.', timeline_bac_title:'Baccalauréat — High Honors', timeline_bac_text:'A 15/20 final-year average and third place at national level.', timeline_cpge_title:'IMSP — Preparatory class', timeline_cpge_text:'Progressive focus on mathematics, computer science and problem solving.', timeline_now_date:'Now', timeline_now_title:'Building what comes next', timeline_now_text:'Preparing for an AI engineering school while developing personal projects.', engagements_label:'Also', engagements_text:'AI club · football club · self-directed learning', credentials_kicker:'Credentials', credentials_title:'Proof of<br><em>what I learn.</em>', credentials_intro:'One certification already earned, with further certificates and distinctions to complete the story.', credential_nasa_status:'Earned · November 2026', credential_nasa_title:'NASA Space Apps Challenge', credential_nasa_text:'“Galactic Problem Solver” distinction for outstanding participation in the NASA Space Apps Challenge on November 14–15, 2026.', credential_nasa_link:'View certificate ↗', credential_nasa_project:'Explore ASTRA on GitHub ↗', credential_to_add:'To complete', credential_cert_title:'Technical certifications', credential_cert_text:'Certification title, issuing organisation, date and link to the document.', credential_training_title:'Training certificates', credential_training_text:'Courses completed in programming, data, artificial intelligence or digital tools.', credential_awards_title:'Awards & involvement', credential_awards_text:'Scholarships, competitions, community responsibilities and other important records.', skills_kicker:'Skills', skills_title:'Solid foundations,<br>an <em>active curiosity.</em>', skill_python:'Machine learning, Flask, beginner Django and data processing.', skill_c:'Logic, data structures, algorithms and a Snake game.', skill_web:'HTML, CSS, JavaScript and responsive static interfaces.', skill_ai:'LangChain, Ollama, RAG, SQL, Matplotlib and ML experiments.', level_intermediate:'Intermediate', level_learning:'Developing', level_exploring:'Exploring', projects_kicker:'Selected work', projects_title:'Projects say<br><em>more than promises.</em>', projects_note:'A selection of work documenting my learning, from local AI to web interfaces.', project_build:'Personal project', project_collab:'Collaboration', project_ai_title:'Math & code AI tutor', project_ai_text:'A local assistant using Ollama and RAG to support exercises, with history and document analysis.', project_ml_title:'Summer notebook', project_ml_text:'Seven machine-learning and deep-learning mini-projects built from scratch in a collaborative course.', project_school_title:'Collège Jean Piaget website', project_school_text:'A complete website designed with a collaborator to present a school.', project_shop_title:'Online shop', project_shop_text:'An early experience designing a commerce interface with a cart and client-side interactions.', contact_kicker:'Contact', contact_title:'A project, a question,<br><em>an idea to share?</em>', contact_text:'The simplest way is to write to me. I enjoy conversations around programming, AI and web projects.', form_name:'Full name', form_email:'Email address', form_message:'Your message', form_send:'Prepare message', form_mailto:'Your mail app will open with a pre-filled message.', footer_note:'Personal portfolio · made with intention', footer_top:'Back to top ↑', assistant_title:'About Anbid', assistant_welcome:'I can quickly answer questions about the journey, skills, projects or contact.', assistant_placeholder:'Ask a question…', assistant_unknown:'I could not find that answer. Try a suggestion or email Anbid directly.'
        }
    };

    let language = localStorage.getItem('langue') || 'fr';
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);
    const langToggle = $('#lang-toggle');
    const themeToggle = $('#theme-toggle');
    const titleEl = $('#typewriter-title');
    const textEl = $('#typewriter-text');
    let typingRun = 0;

    function applyLanguage(nextLanguage, animate = false) {
        language = nextLanguage;
        localStorage.setItem('langue', language);
        document.documentElement.lang = language;
        langToggle.textContent = language === 'fr' ? 'EN' : 'FR';
        $$('[data-i18n]').forEach((element) => {
            const value = translations[language][element.dataset.i18n];
            if (value === undefined) return;
            element.innerHTML = value.includes('<') ? value : value;
        });
        $$('[data-i18n-placeholder]').forEach((element) => { element.placeholder = translations[language][element.dataset.i18nPlaceholder]; });
        updateThemeLabel();
        setTimeout(() => renderSuggestions(), 0);
        if (animate) startTyping(); else { titleEl.textContent = translations[language].hero_title; textEl.textContent = translations[language].hero_text; }
    }

    function startTyping() {
        const run = ++typingRun;
        const title = translations[language].hero_title;
        const text = translations[language].hero_text;
        const titleTypeDelay = 1000;
        const textTypeDelay = 45;
        const titleDeleteDelay = 1000;
        const textDeleteDelay = 24;
        const holdDelay = 1800;
        titleEl.textContent = '';
        textEl.textContent = '';
        let i = 0;
        let j = 0;

        const typeTitle = () => {
            if (run !== typingRun) return;
            titleEl.textContent = title.slice(0, ++i);
            if (i < title.length) setTimeout(typeTitle, titleTypeDelay);
            else setTimeout(typeText, 420);
        };
        const typeText = () => {
            if (run !== typingRun) return;
            textEl.textContent = text.slice(0, ++j);
            if (j < text.length) setTimeout(typeText, textTypeDelay);
            else setTimeout(eraseText, holdDelay);
        };
        const eraseText = () => {
            if (run !== typingRun) return;
            if (j > 0) {
                textEl.textContent = text.slice(0, --j);
                setTimeout(eraseText, textDeleteDelay);
            } else setTimeout(eraseTitle, 320);
        };
        const eraseTitle = () => {
            if (run !== typingRun) return;
            if (i > 0) {
                titleEl.textContent = title.slice(0, --i);
                setTimeout(eraseTitle, titleDeleteDelay);
            } else setTimeout(typeTitle, 650);
        };
        setTimeout(typeTitle, 260);
    }

    function updateThemeLabel() { themeToggle.textContent = translations[language][document.body.classList.contains('dark') ? 'theme_light' : 'theme_dark']; }
    if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
    langToggle.addEventListener('click', () => applyLanguage(language === 'fr' ? 'en' : 'fr', true));
    themeToggle.addEventListener('click', () => { document.body.classList.toggle('dark'); localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light'); updateThemeLabel(); });
    applyLanguage(language, false); startTyping();

    const menuToggle = $('#menu-toggle'); const navPanel = $('#nav-panel');
    menuToggle.addEventListener('click', () => { const open = navPanel.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); });
    $$('#nav-panel a').forEach((link) => link.addEventListener('click', () => { navPanel.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }));

    const backTop = $('#back-to-top');
    window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500), { passive:true });
    backTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

    $$('.project-slideshow').forEach((slideshow) => {
        const slides = [...slideshow.querySelectorAll('.project-slide')];
        const dots = slideshow.querySelector('.slide-dots');
        slides.forEach((slide, index) => {
            const dot = document.createElement('span');
            dot.className = `slide-dot${index === 0 ? ' is-active' : ''}`;
            dots.appendChild(dot);
        });
        if (slides.length < 2) return;
        let current = 0;
        setInterval(() => {
            slides[current].classList.remove('is-active');
            dots.children[current].classList.remove('is-active');
            current = (current + 1) % slides.length;
            slides[current].classList.add('is-active');
            dots.children[current].classList.add('is-active');
        }, 5000);
    });

    $('#contactForm').addEventListener('submit', (event) => { event.preventDefault(); const form = event.currentTarget; const data = new FormData(form); const subject = encodeURIComponent(`Portfolio — ${data.get('name')}`); const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`); window.location.href = `mailto:salifouanbid@gmail.com?subject=${subject}&body=${body}`; $('#formStatus').textContent = translations[language].form_mailto; });

    const faq = [
        { keys:['parcours','cpge','études','journey','school','studies'], fr:'Anbid est en classe préparatoire à l’IMSP au Bénin, spécialisé en mathématiques et informatique. Sa première année a été réussie sans rattrapage.', en:'Anbid is studying in a preparatory class at IMSP in Benin, focusing on mathematics and computer science. He completed his first year without resits.' },
        { keys:['compétence','python','javascript','html','css','skill'], fr:'Ses compétences couvrent C, Python, le web, Flask, LangChain, Ollama, SQL et la visualisation de données.', en:'His skills cover C, Python, web development, Flask, LangChain, Ollama, SQL and data visualisation.' },
        { keys:['projet','github','agent','project'], fr:'Ses projets incluent un tuteur IA local, sept mini-projets de machine learning, un site scolaire et une boutique en ligne.', en:'His projects include a local AI tutor, seven machine-learning mini-projects, a school website and an online shop.' },
        { keys:['contact','email','mail','joindre','reach'], fr:'Vous pouvez lui écrire à salifouanbid@gmail.com ou utiliser le formulaire de contact.', en:'You can reach him at salifouanbid@gmail.com or use the contact form.' },
        { keys:['cv','curriculum','download','télécharger'], fr:'Le CV est disponible dans le bouton de téléchargement en haut de page.', en:'The CV is available through the download button near the top of the page.' }
    ];
    const suggestions = { fr:['Son parcours ?','Ses compétences ?','Ses projets ?','Le contacter ?'], en:['His journey?','His skills?','His projects?','Contact him?'] };
    const assistant = $('#assistant'); const messages = $('#assistant-messages'); const input = $('#assistant-input');
    function addMessage(text, kind) { const message = document.createElement('p'); message.className = `assistant-msg ${kind}`; message.textContent = text; messages.appendChild(message); messages.scrollTop = messages.scrollHeight; }
    function answer(question) { const normalized = question.toLowerCase(); const match = faq.map(item => ({ item, score:item.keys.filter(key => normalized.includes(key)).length })).sort((a,b) => b.score-a.score)[0]; return match && match.score ? match.item[language] : translations[language].assistant_unknown; }
    function askQuestion(question) { if (!question.trim()) return; addMessage(question, 'user'); input.value = ''; setTimeout(() => addMessage(answer(question), 'bot'), 220); }
    function renderSuggestions() { const container = $('#assistant-suggestions'); container.innerHTML = ''; suggestions[language].forEach((suggestion) => { const button = document.createElement('button'); button.textContent = suggestion; button.addEventListener('click', () => askQuestion(suggestion)); container.appendChild(button); }); }
    $('#assistant-toggle').addEventListener('click', () => assistant.classList.toggle('open')); $('#assistant-close').addEventListener('click', () => assistant.classList.remove('open')); $('#assistant-send').addEventListener('click', () => askQuestion(input.value)); input.addEventListener('keydown', (event) => { if (event.key === 'Enter') askQuestion(input.value); }); renderSuggestions();

    setTimeout(() => { const button = document.createElement('a'); button.href = 'https://wa.me/2290155873800?text=' + encodeURIComponent(language === 'fr' ? 'Bonjour Anbid, j’ai vu ton portfolio et j’aimerais échanger avec toi.' : 'Hello Anbid, I saw your portfolio and would like to get in touch.'); button.target = '_blank'; button.rel = 'noopener'; button.className = 'whatsapp-link'; button.textContent = 'WhatsApp'; button.style.cssText = 'position:fixed;left:22px;bottom:24px;z-index:12;padding:10px 13px;border:1px solid #2c9d61;background:#1f7e4d;color:#fff;text-decoration:none;font:500 .62rem var(--mono);letter-spacing:.04em;box-shadow:var(--shadow)'; document.body.appendChild(button); }, 700);

    // Interactive CSS 3D scene: pointer parallax and project-card tilt.
    const heroScene = document.querySelector('[data-tilt-scene]');
    const heroStage = document.querySelector('#hero-3d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (heroScene && heroStage && !reducedMotion) {
        heroStage.addEventListener('pointermove', (event) => {
            if (event.pointerType === 'touch') return;
            const bounds = heroStage.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            heroScene.style.setProperty('--scene-y', (x * 13).toFixed(2) + 'deg');
            heroScene.style.setProperty('--scene-x', (-y * 11).toFixed(2) + 'deg');
        });
        heroStage.addEventListener('pointerleave', () => {
            heroScene.style.setProperty('--scene-y', '0deg');
            heroScene.style.setProperty('--scene-x', '0deg');
        });
    }
    if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.project-card').forEach((card) => {
            card.addEventListener('pointermove', (event) => {
                const bounds = card.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                card.style.transform = 'perspective(1000px) rotateX(' + (-y * 3.5).toFixed(2) + 'deg) rotateY(' + (x * 4.5).toFixed(2) + 'deg) translateY(-3px)';
            });
            card.addEventListener('pointerleave', () => { card.style.transform = ''; });
        });
    }

});
