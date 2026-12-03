const MAIL = 'junta@laplaceta.org';
const JUNIOR_APP = 'https://play.google.com/store/apps/details?id=org.laplaceta.junior';
// Origen de PlacetaID v27. Si cambia el dominio, actualiza también connect-src en vercel.json.
export const PLACETAID = (process.env.PLACETAID_URL || 'https://placetaid-web-plan2027.vercel.app').replace(/\/$/, '');

const btn = (href, label, ghost) => `<a class="btn${ghost ? ' ghost' : ''}" href="${href}">${label}</a>`;
const section = (title, inner) => `<section><div class="wrap">${title ? `<h2>${title}</h2>` : ''}${inner}</div></section>`;
const grid = cards => `<div class="grid">${cards.join('')}</div>`;
const card = ({ href, tile, dark, tag, title, text, more }) => {
  const el = href ? 'a' : 'article';
  return `<${el} class="card"${href ? ` href="${href}"` : ''}>${tile ? `<div class="tile${dark ? ' dark' : ''}">${tile}</div>` : ''}${tag ? `<span class="tag">${tag}</span>` : ''}<h3>${title}</h3><p>${text}</p>${more ? `<span class="more">${more} →</span>` : ''}</${el}>`;
};
const facts = list => `<dl class="facts">${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const img = (name, w, h, alt) => `<img src="/img/logo-${name}.webp" width="${w}" height="${h}" alt="${alt}">`;
const hero = ({ eyebrow, title, lead, actions = '', visual, dark }) => `<div class="page-hero"><div class="wrap${visual ? ' split' : ''}"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lead">${lead}</p>${actions ? `<div class="btns">${actions}</div>` : ''}</div>${visual ? `<div class="logo-box${dark ? ' dark' : ''}">${visual}</div>` : ''}</div></div>`;
const band = (title, text, actions) => section('', `<div class="band"><h2>${title}</h2><p>${text}</p><div class="btns">${actions}</div></div>`);

const logos = {
  pid: img('pid', 560, 195, 'PlacetaID'),
  nexe: img('nexe', 560, 202, 'Nexe'),
  vc: img('vc', 346, 360, 'Voley Club La Placeta'),
  junior: img('juniorcolor', 400, 187, 'Placeta Junior'),
  banco: img('banco', 560, 190, 'Banco de La Placeta'),
  edu: img('edu', 560, 173, 'PlacetaEDU'),
};

export function ui(t, url) {
  const nav = [
    ['proyectos', t('Proyectos', 'Projectes', 'Projects')],
    ['placetaid', 'PlacetaID'],
    ['contenidos', t('Contenidos', 'Continguts', 'Media')],
    ['asociacion', t('Asociación', 'Associació', 'Association')],
    ['colabora', t('Colabora', 'Col·labora', 'Get involved')],
  ];
  const link = (h, l) => `<a href="${h}">${l}</a>`;
  return {
    nav,
    skip: t('Saltar al contenido', 'Salta al contingut', 'Skip to content'),
    main: t('Principal', 'Principal', 'Main'),
    language: t('Idioma', 'Idioma', 'Language'),
    menu: t('Menú', 'Menú', 'Menu'),
    footer: `<footer><div class="wrap"><div class="cols">
<div><img src="/img/logo-main.webp" width="600" height="247" alt="Grupo de La Placeta" loading="lazy"><p>${t('Asociación española sin ánimo de lucro. Tarragona.', 'Associació espanyola sense ànim de lucre. Tarragona.', 'Spanish non-profit association. Tarragona.')}</p></div>
<div><b>${nav[0][1]}</b>${link(url('junior'), 'Placeta Junior')}${link(url('placetaid'), 'PlacetaID')}${link(url('nexe'), 'Nexe')}${link(url('banco'), 'Banco de La Placeta')}${link(url('voley'), 'Voley Club')}${link(url('placetaedu'), 'PlacetaEDU')}</div>
<div><b>${t('Gestiones', 'Gestions', 'Services')}</b>${link(url('placetaid') + '#alta', t('Alta en PlacetaID', 'Alta a PlacetaID', 'Sign up for PlacetaID'))}${link('https://bop.laplaceta.org/normativa', t('Normativa (BOP)', 'Normativa (BOP)', 'Regulations (BOP)'))}${link(url('asociacion'), t('Transparencia', 'Transparència', 'Transparency'))}</div>
<div><b>${t('Contacto', 'Contacte', 'Contact')}</b>${link('mailto:' + MAIL, MAIL)}${link(url('aviso-legal'), t('Aviso legal', 'Avís legal', 'Legal notice'))}${link(url('privacidad'), t('Privacidad', 'Privacitat', 'Privacy'))}${link(url('privacidad') + '#cookies', 'Cookies')}</div>
</div><p class="legal">© ${new Date().getFullYear()} Grupo de La Placeta · NIF G27566900</p></div></footer>`,
  };
}

export function pages(t, url) {
  const see = t('Ver proyecto', 'Veure projecte', 'View project');
  const projects = [
    card({ href: url('junior'), tile: logos.junior, tag: t('Educación', 'Educació', 'Education'), title: 'Placeta Junior', text: t('Actividades y juegos para que niños y niñas aprendan jugando.', 'Activitats i jocs perquè nens i nenes aprenguin jugant.', 'Activities and games that help children learn through play.'), more: see }),
    card({ href: url('placetaid'), tile: logos.pid, tag: t('Identidad', 'Identitat', 'Identity'), title: 'PlacetaID', text: t('La identidad digital para acceder a los servicios del ecosistema.', 'La identitat digital per accedir als serveis de l’ecosistema.', 'The digital identity used to access the ecosystem’s services.'), more: see }),
    card({ href: url('nexe'), tile: logos.nexe, tag: t('Gestión', 'Gestió', 'Management'), title: 'Nexe', text: t('Convocatorias, proyectos, tareas y complementos en un solo espacio.', 'Convocatòries, projectes, tasques i complements en un sol espai.', 'Calls, projects, tasks and add-ons in one place.'), more: see }),
    card({ href: url('banco'), tile: logos.banco, tag: t('Economía interna', 'Economia interna', 'Internal economy'), title: 'Banco de La Placeta', text: t('Cuentas, pagos y ahorro en placetas (Pz). No maneja dinero real.', 'Comptes, pagaments i estalvi en placetes (Pz). No gestiona diners reals.', 'Accounts, payments and savings in placetas (Pz). No real money.'), more: see }),
    card({ href: url('voley'), tile: logos.vc, tag: t('Deporte', 'Esport', 'Sport'), title: 'Voley Club La Placeta', text: t('El equipo de voleibol de la asociación, fundado en 2026 en Tarragona.', 'L’equip de voleibol de l’associació, fundat el 2026 a Tarragona.', 'The association’s volleyball team, founded in Tarragona in 2026.'), more: see }),
    card({ href: url('placetaedu'), tile: logos.edu, tag: t('Formación', 'Formació', 'Training'), title: 'PlacetaEDU', text: t('Cursos en línea gratuitos con Cisco Networking Academy y colaboración con centros.', 'Cursos en línia gratuïts amb Cisco Networking Academy i col·laboració amb centres.', 'Free online courses with Cisco Networking Academy, plus work with schools.'), more: see }),
  ];

  const areas = [
    [t('Educación', 'Educació', 'Education'), t('Actividades y recursos que despiertan la curiosidad.', 'Activitats i recursos que desperten la curiositat.', 'Activities and resources that spark curiosity.')],
    [t('Innovación', 'Innovació', 'Innovation'), t('Herramientas digitales para un ecosistema útil y conectado.', 'Eines digitals per a un ecosistema útil i connectat.', 'Digital tools for a useful, connected ecosystem.')],
    [t('Contenidos', 'Continguts', 'Content'), t('Producciones audiovisuales, podcasts y formatos propios.', 'Produccions audiovisuals, pòdcasts i formats propis.', 'Audiovisual productions, podcasts and original formats.')],
    [t('Comunidad', 'Comunitat', 'Community'), t('Encuentros y proyectos participativos.', 'Trobades i projectes participatius.', 'Meetups and participatory projects.')],
    [t('Cultura', 'Cultura', 'Culture'), t('Expresión creativa, juego y participación.', 'Expressió creativa, joc i participació.', 'Creative expression, play and participation.')],
    [t('Colaboración', 'Col·laboració', 'Collaboration'), t('Trabajo con empresas, centros educativos y entidades.', 'Treball amb empreses, centres educatius i entitats.', 'Work with companies, schools and organisations.')],
  ].map(([title, text]) => card({ title, text }));

  const collaborate = band(
    t('Tu idea puede ser el próximo proyecto', 'La teva idea pot ser el pròxim projecte', 'Your idea could be our next project'),
    t('Empresas, comercios, centros educativos y entidades: construyamos algo juntos.', 'Empreses, comerços, centres educatius i entitats: construïm alguna cosa junts.', 'Companies, shops, schools and organisations: let’s build something together.'),
    btn(url('colabora'), t('Quiero colaborar', 'Vull col·laborar', 'Work with us')));

  const detail = ({ slug, title, desc, eyebrow, lead, actions, visual, dark, paragraphs, items, data, extra = '' }) => ({
    slug, title, desc: desc || lead,
    body: hero({ eyebrow, title, lead, actions, visual, dark })
      + (paragraphs ? section('', `<div class="prose">${paragraphs.map(p => `<p>${p}</p>`).join('')}</div>`) : '')
      + (items ? section(t('Qué ofrece', 'Què ofereix', 'What it offers'), grid(items.map(([h, p]) => card({ title: h, text: p })))) : '')
      + extra
      + (data ? section(t('En breve', 'En resum', 'At a glance'), facts(data)) : ''),
  });

  const field = (name, label, attrs, help = '') => `<label class="field"><span>${label}</span><input name="${name}" required ${attrs}>${help ? `<small>${help}</small>` : ''}</label>`;
  const msg = (key, text) => ` data-msg-${key}="${text}"`;
  const errors = msg('invalid_personal_name', t('Revisa el nombre y los apellidos.', 'Revisa el nom i els cognoms.', 'Check your first and last names.'))
    + msg('invalid_birth_date', t('Revisa la fecha de nacimiento.', 'Revisa la data de naixement.', 'Check your date of birth.'))
    + msg('parental_control_required', t('Si tienes menos de 16 años, descarga Placeta Junior en Google Play.', 'Si tens menys de 16 anys, descarrega Placeta Junior a Google Play.', 'If you’re under 16, download Placeta Junior from Google Play.'))
    + msg('invalid_password', t('La contraseña necesita 8 caracteres o más, con letras y números, sin símbolos.', 'La contrasenya necessita 8 caràcters o més, amb lletres i números, sense símbols.', 'Use 8+ characters with letters and numbers, no symbols.'))
    + msg('invalid_document', t('El DNI o NIE no es válido. Revisa los números y la letra.', 'El DNI o NIE no és vàlid. Revisa els números i la lletra.', 'That DNI or NIE isn’t valid. Check the numbers and letter.'))
    + msg('document_already_registered', t('Ya existe una cuenta con ese DNI o NIE. Si es tuyo y no la creaste tú, escribe a la Junta.', 'Ja existeix un compte amb aquest DNI o NIE. Si és teu i no l’has creat tu, escriu a la Junta.', 'An account already exists for that DNI or NIE. If it’s yours and you didn’t create it, email the board.'))
    + msg('mismatch', t('Las contraseñas no coinciden.', 'Les contrasenyes no coincideixen.', 'Passwords don’t match.'))
    + msg('registration_rate_limited', t('Demasiados intentos. Prueba más tarde.', 'Massa intents. Prova-ho més tard.', 'Too many attempts. Try again later.'))
    + msg('registration_disabled', t('El alta está cerrada temporalmente.', 'L’alta està tancada temporalment.', 'Sign-up is temporarily closed.'))
    + msg('failed', t('No se pudo completar el alta. Inténtalo de nuevo en unos minutos.', 'No s’ha pogut completar l’alta. Torna-ho a provar d’aquí a uns minuts.', 'Sign-up failed. Please try again in a few minutes.'))
    + msg('network', t('No hay respuesta de PlacetaID. Antes de repetir el alta, comprueba tu conexión: puede que la cuenta se haya creado.', 'PlacetaID no respon. Abans de repetir l’alta, comprova la connexió: potser el compte s’ha creat.', 'No response from PlacetaID. Check your connection before retrying: the account may have been created.'));

  const signup = `<section id="alta"><div class="wrap">
<h2>${t('Crea tu cuenta PlacetaID', 'Crea el teu compte PlacetaID', 'Create your PlacetaID account')}</h2>
<p class="prose">${t('Para mayores de 16 años. La cuenta se activa al momento y recibes tu DIP en pantalla.', 'Per a majors de 16 anys. El compte s’activa a l’instant i reps el DIP a la pantalla.', 'For ages 16 and over. Your account is active immediately and your DIP appears on screen.')}</p>
<aside class="junior-box" id="juniorBox">
<div><h3>${t('¿Tienes menos de 16 años?', 'Tens menys de 16 anys?', 'Under 16?')}</h3><p>${t('Descarga Placeta Junior en Google Play.', 'Descarrega Placeta Junior a Google Play.', 'Download Placeta Junior from Google Play.')}</p></div>
${btn(JUNIOR_APP, t('Descargar en Google Play', 'Descarregar a Google Play', 'Get it on Google Play'))}
</aside>
<form class="signup" id="signup" method="post" action="${PLACETAID}/api/public/register"${errors}>
<div class="fields">
${field('name', t('Nombre', 'Nom', 'First name'), 'autocomplete="given-name" maxlength="80"')}
${field('surname', t('Apellidos', 'Cognoms', 'Last name'), 'autocomplete="family-name" maxlength="120"')}
${field('birthDate', t('Fecha de nacimiento', 'Data de naixement', 'Date of birth'), 'type="date" autocomplete="bday" min="1900-01-01"')}
${field('document', t('DNI o NIE', 'DNI o NIE', 'Spanish ID (DNI or NIE)'), 'autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12"', t('Se cifra en tu navegador. Solo guardamos una huella para evitar cuentas duplicadas.', 'Es xifra al navegador. Només en desem una empremta per evitar comptes duplicats.', 'Encrypted in your browser. We only keep a fingerprint to prevent duplicate accounts.'))}
${field('password', t('Contraseña', 'Contrasenya', 'Password'), 'type="password" autocomplete="new-password" minlength="8" maxlength="256" pattern="(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]+"', t('8 caracteres o más, con letras y números, sin símbolos.', '8 caràcters o més, amb lletres i números, sense símbols.', '8+ characters with letters and numbers, no symbols.'))}
${field('repeat', t('Repite la contraseña', 'Repeteix la contrasenya', 'Repeat password'), 'type="password" autocomplete="new-password" maxlength="256"')}
</div>
<label class="trap" aria-hidden="true">Web<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="check"><input type="checkbox" name="acceptPrivacy" required><span>${t('He leído y acepto la', 'He llegit i accepto la', 'I have read and accept the')} <a href="${url('privacidad')}" target="_blank" rel="noopener">${t('política de privacidad', 'política de privacitat', 'privacy policy')}</a>.</span></label>
<p class="error" role="alert" hidden></p>
<button class="btn" type="submit" disabled>${t('Crear cuenta', 'Crear el compte', 'Create account')}</button>
<noscript><p>${t('Activa JavaScript para darte de alta.', 'Activa JavaScript per donar-te d’alta.', 'Enable JavaScript to sign up.')}</p></noscript>
</form>
<div class="done" id="done" tabindex="-1" hidden>
<h3>${t('Cuenta creada', 'Compte creat', 'Account created')}</h3>
<p>${t('Este es tu DIP. Apúntalo ahora: no se envía por correo y lo necesitas para entrar.', 'Aquest és el teu DIP. Apunta’l ara: no s’envia per correu i el necessites per entrar.', 'This is your DIP. Write it down now: it isn’t emailed and you need it to sign in.')}</p>
<output class="dip"></output>
<div class="btns">${btn(PLACETAID, t('Entrar en PlacetaID', 'Entrar a PlacetaID', 'Sign in to PlacetaID'))}<button type="button" class="btn ghost" id="copyDip" data-copied="${t('Copiado', 'Copiat', 'Copied')}">${t('Copiar DIP', 'Copiar el DIP', 'Copy DIP')}</button></div>
</div>
<p class="note">${t('El DIP y PlacetaID son del ecosistema ficticio de La Placeta: no tienen validez jurídica ni sustituyen al DNI o NIE.', 'El DIP i PlacetaID són de l’ecosistema fictici de La Placeta: no tenen validesa jurídica ni substitueixen el DNI o NIE.', 'DIP and PlacetaID belong to La Placeta’s fictional ecosystem: they have no legal validity and do not replace official ID.')}</p>
</div></section>`;

  const video = (id, label) => `<button type="button" class="video" data-yt="${id}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><span>▶ ${label}</span></button>`;

  const legal = (slug, title, lead, blocks) => ({
    slug, title, desc: lead,
    body: hero({ eyebrow: 'Grupo de La Placeta', title, lead })
      + section('', `<div class="prose">${blocks.map(([id, h, p]) => `<h2${id ? ` id="${id}"` : ''}>${h}</h2><p>${p}</p>`).join('')}</div>`),
  });

  return [
    legal('privacidad', t('Privacidad y cookies', 'Privacitat i galetes', 'Privacy and cookies'),
      t('Qué datos se usan en esta web y en el alta en PlacetaID.', 'Quines dades s’usen en aquesta web i en l’alta a PlacetaID.', 'What data this site and PlacetaID sign-up use.'), [
      ['', t('Responsable', 'Responsable', 'Controller'), `Asociación Grupo de La Placeta · NIF G27566900 · Tarragona · <a href="mailto:${MAIL}">${MAIL}</a>`],
      ['', t('Datos del alta', 'Dades de l’alta', 'Sign-up data'), t('Nombre, apellidos, fecha de nacimiento y contraseña, que se guarda como resumen cifrado (hash) y no en texto legible. Al crear la cuenta se genera tu DIP y se registra la web desde la que se hizo el alta. La dirección IP se usa para limitar abusos.', 'Nom, cognoms, data de naixement i contrasenya, que es desa com a resum xifrat (hash) i no en text llegible. En crear el compte es genera el teu DIP i es registra la web des d’on s’ha fet l’alta. L’adreça IP s’usa per limitar abusos.', 'First and last names, date of birth and password, stored as a hash rather than readable text. Creating the account generates your DIP and records which website it came from. Your IP address is used to limit abuse.')],
      ['', 'DNI / NIE', t('Se cifra en tu navegador antes de enviarse. PlacetaID lo descifra solo para comprobar la letra de control, guarda una huella calculada con una clave secreta y descarta el número. La huella es un dato personal seudonimizado: sirve únicamente para impedir que una persona tenga varias cuentas y se borra junto con la cuenta. No se contrasta con ningún registro oficial.', 'Es xifra al navegador abans d’enviar-se. PlacetaID el desxifra només per comprovar la lletra de control, desa una empremta calculada amb una clau secreta i descarta el número. L’empremta és una dada personal pseudonimitzada: només serveix per impedir que una persona tingui diversos comptes i s’esborra amb el compte. No es contrasta amb cap registre oficial.', 'It is encrypted in your browser before being sent. PlacetaID decrypts it only to check the control letter, stores a fingerprint computed with a secret key and discards the number. The fingerprint is pseudonymised personal data: it is used only to stop one person holding several accounts and is deleted with the account. It is not checked against any official register.')],
      ['', t('Para qué y con qué base', 'Per a què i amb quina base', 'Purpose and legal basis'), t('Para crear y gestionar tu identidad en los servicios del Grupo, con tu consentimiento. El alta es para mayores de 16 años.', 'Per crear i gestionar la teva identitat als serveis del Grup, amb el teu consentiment. L’alta és per a majors de 16 anys.', 'To create and manage your identity across the Group’s services, based on your consent. Sign-up is for ages 16 and over.')],
      ['', t('Proveedores', 'Proveïdors', 'Providers'), t('El alojamiento usa Vercel y la base de datos de PlacetaID usa Supabase. Las aplicaciones a las que accedas con PlacetaID reciben los datos que su política permite.', 'L’allotjament usa Vercel i la base de dades de PlacetaID usa Supabase. Les aplicacions on entris amb PlacetaID reben les dades que la seva política permet.', 'Hosting uses Vercel and the PlacetaID database uses Supabase. Apps you sign in to with PlacetaID receive the data their policy allows.')],
      ['', t('Tus derechos', 'Els teus drets', 'Your rights'), `${t('Puedes pedir acceso, rectificación, supresión, oposición, limitación o portabilidad, y retirar tu consentimiento, escribiendo a', 'Pots demanar accés, rectificació, supressió, oposició, limitació o portabilitat, i retirar el consentiment, escrivint a', 'You can request access, correction, deletion, objection, restriction or portability, and withdraw consent, by writing to')} <a href="mailto:${MAIL}">${MAIL}</a>. ${t('También puedes reclamar ante la Agencia Española de Protección de Datos.', 'També pots reclamar davant l’Agència Espanyola de Protecció de Dades.', 'You may also complain to the Spanish Data Protection Agency.')}`],
      ['cookies', 'Cookies', t('Esta web no instala cookies propias ni analítica. Las miniaturas de los vídeos se cargan desde YouTube y el reproductor solo al pulsarlo; YouTube aplica entonces sus propias condiciones. Al entrar en PlacetaID se usa una cookie de sesión.', 'Aquesta web no instal·la galetes pròpies ni analítica. Les miniatures dels vídeos es carreguen des de YouTube i el reproductor només quan el prems; YouTube hi aplica les seves condicions. En entrar a PlacetaID s’usa una galeta de sessió.', 'This site sets no cookies of its own and uses no analytics. Video thumbnails load from YouTube and the player only when pressed; YouTube’s own terms then apply. Signing in to PlacetaID uses a session cookie.')],
    ]),
    legal('aviso-legal', t('Aviso legal', 'Avís legal', 'Legal notice'),
      t('Información sobre la titularidad de esta web.', 'Informació sobre la titularitat d’aquesta web.', 'Who owns this website.'), [
      ['', t('Titular', 'Titular', 'Owner'), `Asociación Grupo de La Placeta · NIF G27566900 · Tarragona, España · <a href="mailto:${MAIL}">${MAIL}</a>`],
      ['', t('Ecosistema de La Placeta', 'Ecosistema de La Placeta', 'La Placeta ecosystem'), t('El DIP, PlacetaID y la placeta (Pz) son de uso interno en un ecosistema ficticio. No tienen validez jurídica, fiscal ni bancaria, y no sustituyen a documentos oficiales ni a dinero real.', 'El DIP, PlacetaID i la placeta (Pz) són d’ús intern en un ecosistema fictici. No tenen validesa jurídica, fiscal ni bancària, i no substitueixen documents oficials ni diners reals.', 'The DIP, PlacetaID and the placeta (Pz) are for internal use within a fictional ecosystem. They have no legal, tax or banking validity and replace neither official documents nor real money.')],
    ]),
    {
      slug: '', title: t('Grupo de La Placeta · Asociación sin ánimo de lucro', 'Grup de La Placeta · Associació sense ànim de lucre', 'La Placeta Group · Non-profit association'),
      desc: t('Proyectos educativos, digitales, deportivos y culturales desde Tarragona.', 'Projectes educatius, digitals, esportius i culturals des de Tarragona.', 'Educational, digital, sports and cultural projects from Tarragona.'),
      body: `<div class="hero"><div class="wrap split"><div><p class="eyebrow">${t('Asociación sin ánimo de lucro · Tarragona', 'Associació sense ànim de lucre · Tarragona', 'Non-profit association · Tarragona')}</p><h1>${t('Un universo donde sentirte parte de algo.', 'Un univers on sentir-te part d’alguna cosa.', 'A universe where you belong.')}</h1><p class="lead">${t('Creamos proyectos educativos, digitales, deportivos y culturales para construir comunidad. La Placeta es el ecosistema donde todo cobra forma.', 'Creem projectes educatius, digitals, esportius i culturals per construir comunitat. La Placeta és l’ecosistema on tot pren forma.', 'We create educational, digital, sports and cultural projects to build community. La Placeta is the ecosystem where it all takes shape.')}</p><div class="btns">${btn(url('placetaid') + '#alta', t('Alta en PlacetaID', 'Alta a PlacetaID', 'Sign up for PlacetaID'))}${btn(url('proyectos'), t('Ver proyectos', 'Veure projectes', 'See projects'), true)}</div></div><div class="mosaic">${['junior', 'placetaid', 'nexe', 'voley'].map((k, i) => `<a href="${url(k)}">${[logos.junior, logos.pid, logos.nexe, logos.vc][i]}</a>`).join('')}</div></div></div>`
        + section(t('Nuestros proyectos', 'Els nostres projectes', 'Our projects'), grid(projects))
        + section(t('Actualidad', 'Actualitat', 'News'), grid([card({ href: url('junior'), more: t('Leer más', 'Llegir més', 'Read more'), tag: t('25 de agosto de 2026', '25 d’agost de 2026', '25 August 2026'), title: t('La Junta presenta Placeta Junior', 'La Junta presenta Placeta Junior', 'The board introduces Placeta Junior'), text: t('Un proyecto educativo y audiovisual que parte de preguntas cotidianas, como por qué el mar es azul. Candela acompaña cada descubrimiento.', 'Un projecte educatiu i audiovisual que parteix de preguntes quotidianes, com per què el mar és blau. La Candela acompanya cada descoberta.', 'An educational media project that starts from everyday questions, such as why the sea is blue. Candela guides each discovery.') })]))
        + section(t('Seis ámbitos', 'Sis àmbits', 'Six areas'), grid(areas).replace('class="grid"', 'class="grid areas"'))
        + collaborate,
    },
    { slug: 'proyectos', title: t('Proyectos', 'Projectes', 'Projects'), desc: t('Todos los proyectos del Grupo de La Placeta.', 'Tots els projectes del Grup de La Placeta.', 'All La Placeta Group projects.'),
      body: hero({ eyebrow: t('Ecosistema', 'Ecosistema', 'Ecosystem'), title: t('Muchas formas de participar', 'Moltes maneres de participar', 'Many ways to take part'), lead: t('Cada proyecto tiene su espacio y todos comparten una intención: crear algo útil y cercano.', 'Cada projecte té el seu espai i tots comparteixen una intenció: crear alguna cosa útil i propera.', 'Each project has its own space and all share one aim: to make something useful and close to people.') }) + section(t('Todos los proyectos', 'Tots els projectes', 'All projects'), grid(projects)) + collaborate },
    detail({ slug: 'placetaid', title: 'PlacetaID', eyebrow: t('Identidad digital', 'Identitat digital', 'Digital identity'),
      lead: t('Un solo acceso para los servicios del ecosistema, con control sobre tus datos personales.', 'Un sol accés per als serveis de l’ecosistema, amb control sobre les teves dades personals.', 'One sign-in for the ecosystem’s services, with control over your personal data.'),
      visual: logos.pid, actions: btn('#alta', t('Darme de alta', 'Donar-me d’alta', 'Sign up')) + btn(PLACETAID, t('Acceder', 'Accedir', 'Sign in'), true), extra: signup }),
    detail({ slug: 'nexe', title: 'Nexe', eyebrow: t('Gestión', 'Gestió', 'Management'), visual: logos.nexe,
      lead: t('El espacio de gestión del grupo para convocatorias, proyectos, tareas y complementos.', 'L’espai de gestió del grup per a convocatòries, projectes, tasques i complements.', 'The group’s management space for calls, projects, tasks and add-ons.'),
      actions: btn('https://nexe.laplaceta.org', t('Entrar en Nexe', 'Entrar a Nexe', 'Open Nexe')),
      items: [[t('Convocatorias', 'Convocatòries', 'Calls'), t('Gestión de las convocatorias del grupo.', 'Gestió de les convocatòries del grup.', 'Managing the group’s calls.')], [t('Proyectos y tareas', 'Projectes i tasques', 'Projects and tasks'), t('Qué se hace en cada proyecto y quién lo hace.', 'Què es fa a cada projecte i qui ho fa.', 'What each project is doing, and who does it.')], [t('Complementos', 'Complements', 'Add-ons'), t('Módulos para ampliar la gestión.', 'Mòduls per ampliar la gestió.', 'Modules that extend it.')]] }),
    detail({ slug: 'banco', title: 'Banco de La Placeta', eyebrow: t('Economía interna', 'Economia interna', 'Internal economy'), visual: logos.banco,
      lead: t('Cuentas, pagos y ahorro en placetas (Pz) para personas adultas y cuentas tuteladas de Placeta Junior.', 'Comptes, pagaments i estalvi en placetes (Pz) per a persones adultes i comptes tutelats de Placeta Junior.', 'Accounts, payments and savings in placetas (Pz) for adults, plus supervised Placeta Junior accounts.'),
      actions: btn('https://banco.laplaceta.org', t('Ir al Banco', 'Anar al Banc', 'Open the Bank')),
      extra: section('', `<p class="note">${t('No es una entidad bancaria ni gestiona dinero real. La placeta es una unidad de cuenta de uso interno.', 'No és una entitat bancària ni gestiona diners reals. La placeta és una unitat de compte d’ús intern.', 'This is not a bank and handles no real money. The placeta is an internal unit of account.')}</p>`),
      data: [[t('Unidad', 'Unitat', 'Unit'), 'Placeta (Pz)'], [t('Acceso', 'Accés', 'Access'), t('Web y app Android, con PlacetaID', 'Web i app Android, amb PlacetaID', 'Web and Android app, with PlacetaID')]] }),
    detail({ slug: 'voley', title: 'Voley Club La Placeta', eyebrow: t('Deporte', 'Esport', 'Sport'), visual: logos.vc,
      lead: t('El equipo oficial de voleibol de la asociación: equipo, participación y actividad compartida.', 'L’equip oficial de voleibol de l’associació: equip, participació i activitat compartida.', 'The association’s official volleyball team: teamwork, participation and shared activity.'),
      actions: btn('https://voleyclub.laplaceta.org', t('Web del club', 'Web del club', 'Club website')),
      paragraphs: [t('Se fundó en 2026 en Tarragona y compite con un único equipo. Sus jugadores ya practicaban voleibol antes de la fundación.', 'Es va fundar el 2026 a Tarragona i competeix amb un únic equip. Els seus jugadors ja practicaven voleibol abans de la fundació.', 'It was founded in Tarragona in 2026 and competes with a single team. Its players were already playing volleyball before then.')],
      data: [[t('Fundación', 'Fundació', 'Founded'), '2026'], [t('Ciudad', 'Ciutat', 'City'), 'Tarragona'], [t('Equipos', 'Equips', 'Teams'), '1']] }),
    detail({ slug: 'junior', title: 'Placeta Junior', eyebrow: t('Aprendizaje digital', 'Aprenentatge digital', 'Digital learning'), visual: logos.junior,
      lead: t('Aprender jugando: contenidos, actividades interactivas y pequeños retos para niños y niñas.', 'Aprendre jugant: continguts, activitats interactives i petits reptes per a nens i nenes.', 'Learning through play: content, interactive activities and small challenges for children.'),
      actions: btn('https://junior.laplaceta.org', t('Entrar al portal', 'Entrar al portal', 'Open the portal')) + btn(JUNIOR_APP, t('App para Android', 'App per a Android', 'Android app'), true),
      items: [[t('Preguntas cotidianas', 'Preguntes quotidianes', 'Everyday questions'), t('¿Cómo funciona un ascensor? ¿Cómo encuentran su camino las aves?', 'Com funciona un ascensor? Com troben el camí els ocells?', 'How does a lift work? How do birds find their way?')], [t('Candela te acompaña', 'La Candela t’acompanya', 'Candela is your guide'), t('Una protagonista digital guía cada descubrimiento y reto.', 'Una protagonista digital guia cada descoberta i repte.', 'A digital character guides every discovery and challenge.')], [t('En el navegador', 'Al navegador', 'In the browser'), t('Funciona en móviles, tabletas y ordenadores.', 'Funciona en mòbils, tauletes i ordinadors.', 'Works on phones, tablets and computers.')]],
      extra: section(t('Cuadernillo', 'Quadern', 'Workbook'), grid([card({ href: 'https://www.amazon.es/dp/B0HN4PJ68L', tag: t('6–7 años · 80 páginas · en español', '6–7 anys · 80 pàgines · en castellà', 'Ages 6–7 · 80 pages · in Spanish'), title: 'Cálculo Mental: Piensa, calcula y descubre', text: t('Ejercicios breves y progresivos de sumas, restas, comparación de números y retos. Redacción: Mikel Alegre Marcos. Colaboración: Candela Valle García. ISBN 979-8178114179.', 'Exercicis breus i progressius de sumes, restes, comparació de nombres i reptes. Redacció: Mikel Alegre Marcos. Col·laboració: Candela Valle García. ISBN 979-8178114179.', 'Short, progressive exercises in addition, subtraction, comparing numbers and puzzles. Written by Mikel Alegre Marcos with Candela Valle García. ISBN 979-8178114179.'), more: t('Ver en Amazon', 'Veure a Amazon', 'View on Amazon') })])),
      data: [[t('Edad', 'Edat', 'Age'), t('Desde los 3 años', 'A partir de 3 anys', 'From age 3')], [t('Acceso', 'Accés', 'Access'), t('Web y app Android', 'Web i app Android', 'Web and Android app')], [t('Idiomas', 'Idiomes', 'Languages'), t('Español, catalán e inglés', 'Castellà, català i anglès', 'Spanish, Catalan and English')]] }),
    detail({ slug: 'placetaedu', title: 'PlacetaEDU', eyebrow: t('Formación y colaboración', 'Formació i col·laboració', 'Training and partnership'), visual: logos.edu,
      lead: t('Cursos gratuitos y en línea en colaboración con Cisco Networking Academy, abiertos a cualquiera y con especial atención a personas en situación vulnerable.', 'Cursos gratuïts i en línia en col·laboració amb Cisco Networking Academy, oberts a tothom i amb especial atenció a persones en situació vulnerable.', 'Free online courses with Cisco Networking Academy, open to anyone and with particular attention to people in vulnerable situations.'),
      actions: btn('https://edu.laplaceta.org', t('Ver cursos', 'Veure cursos', 'See courses')),
      items: [[t('Para centros', 'Per a centres', 'For schools'), t('Actividades interactivas, códigos de curso, cuadernillos y aulas virtuales privadas.', 'Activitats interactives, codis de curs, quaderns i aules virtuals privades.', 'Interactive activities, course codes, printed workbooks and private virtual classrooms.')], [t('Becas', 'Beques', 'Scholarships'), t('Quien recibe una beca entrega la documentación en 10 días hábiles y completa al menos el 60 % del curso.', 'Qui rep una beca lliura la documentació en 10 dies hàbils i completa com a mínim el 60 % del curs.', 'Recipients submit documents within 10 working days and complete at least 60% of the course.')], [t('Certificación', 'Certificació', 'Certification'), t('El grupo actúa como facilitador social; la entidad certificadora decide la disponibilidad y el contenido final.', 'El grup actua com a facilitador social; l’entitat certificadora decideix la disponibilitat i el contingut final.', 'The group acts as a social facilitator; the certifying body sets availability and final content.')]] }),
    detail({ slug: 'contenidos', title: t('Contenidos', 'Continguts', 'Media'), eyebrow: t('Audiovisual', 'Audiovisual', 'Audiovisual'),
      lead: t('Especiales, podcast y memoria audiovisual de la comunidad. El reproductor de YouTube solo se carga si lo pulsas.', 'Especials, pòdcast i memòria audiovisual de la comunitat. El reproductor de YouTube només es carrega si el prems.', 'Specials, podcast and the community’s audiovisual archive. The YouTube player only loads when you press it.'),
      extra: section('', grid([video('iUmWdUgtVes', t('Especial Navidad 2025', 'Especial Nadal 2025', 'Christmas Special 2025')), video('kbx2hkwFwjE', t('Etéreamente UVE · Capítulo piloto', 'Etéreamente UVE · Capítol pilot', 'Etéreamente UVE · Pilot episode'))])) }),
    detail({ slug: 'asociacion', title: t('La asociación', 'L’associació', 'The association'), eyebrow: 'Grupo de La Placeta',
      lead: t('Asociación española sin ánimo de lucro. La Placeta es el universo creativo con el que damos forma a nuestros proyectos.', 'Associació espanyola sense ànim de lucre. La Placeta és l’univers creatiu amb què donem forma als projectes.', 'A Spanish non-profit association. La Placeta is the creative universe through which our projects take shape.'),
      extra: section(t('Junta Directiva', 'Junta Directiva', 'Board'), grid([
        card({ tag: t('Presidencia', 'Presidència', 'President'), title: 'Mikel Alegre Marcos', text: t('Representación, dirección estratégica y coordinación general.', 'Representació, direcció estratègica i coordinació general.', 'Representation, strategy and overall coordination.') }),
        card({ tag: t('Secretaría', 'Secretaria', 'Secretary'), title: 'Unai García Almazán', text: t('Gestión documental, actas y soporte organizativo.', 'Gestió documental, actes i suport organitzatiu.', 'Records, minutes and organisational support.') }),
        card({ tag: t('Vocalía de comunicaciones', 'Vocalia de comunicacions', 'Communications officer'), title: 'Salma El Jarrak', text: t('Comunicación institucional, contenidos y comunidad.', 'Comunicació institucional, continguts i comunitat.', 'Institutional communication, content and community.') })])),
      data: [['NIF', 'G27566900'], [t('Sede', 'Seu', 'Based in'), 'Tarragona'], [t('Contacto', 'Contacte', 'Contact'), MAIL]] }),
    detail({ slug: 'colabora', title: t('Colabora', 'Col·labora', 'Get involved'), eyebrow: t('Colaboración', 'Col·laboració', 'Partnership'),
      lead: t('Colaboramos con quienes quieran construir algo con nosotros. Cuéntanos tu idea.', 'Col·laborem amb qui vulgui construir alguna cosa amb nosaltres. Explica’ns la teva idea.', 'We work with anyone who wants to build something with us. Tell us your idea.'),
      actions: btn(`mailto:${MAIL}`, t('Escribir a la Junta', 'Escriure a la Junta', 'Email the board')),
      items: [[t('Empresas y comercios', 'Empreses i comerços', 'Companies and shops'), t('Proyectos conjuntos, patrocinios y experiencias para la comunidad.', 'Projectes conjunts, patrocinis i experiències per a la comunitat.', 'Joint projects, sponsorship and community experiences.')], [t('Centros educativos', 'Centres educatius', 'Schools'), t('Actividades, recursos y colaboración educativa.', 'Activitats, recursos i col·laboració educativa.', 'Activities, resources and educational partnership.')], [t('Entidades', 'Entitats', 'Organisations'), t('Trabajo conjunto para hacer crecer buenas ideas.', 'Treball conjunt per fer créixer bones idees.', 'Working together to grow good ideas.')]] }),
    { slug: '404', title: t('Página no encontrada', 'Pàgina no trobada', 'Page not found'), desc: '404',
      body: hero({ eyebrow: '404', title: t('Aquí no hay nada', 'Aquí no hi ha res', 'Nothing here'), lead: t('La página no existe o ha cambiado de dirección.', 'La pàgina no existeix o ha canviat d’adreça.', 'This page doesn’t exist or has moved.'), actions: btn(url(''), t('Volver al inicio', 'Tornar a l’inici', 'Back home')) }) },
  ];
}
