/* Naturellement miel — boutique (apercu LocWeb, 2026-12-06)
   Prix : ses publications Facebook. Poids et frais de port : provisoires, a caler
   sur ses vrais tarifs (bpost / point relais). Paiement non branche. */
(function () {
  'use strict';

  var BONBONS = ['Miel', 'Cerise', 'Violette', 'Propolis', 'Eucalyptus'];
  var PARFUMS = ['Violette', 'Miel', 'Pain d’épices', 'Poudre de riz', 'Lavande', 'Pop-corn', 'Monoï', 'Ylang-ylang', 'Musc blanc', 'Eucalyptus', 'Douce vanille'];

  // poids = kg emballe, pour les frais de port
  var PRODUITS = [
    { id: 'miel-500', cat: 'miel', n: 'Miel d’été — 500 g', d: 'Doux et fleuri, récolté à Le Roux. Sur une tartine, dans un yaourt ou une tisane.', prix: 8, poids: 0.8, img: 'miel-ete' },
    { id: 'miel-250', cat: 'miel', n: 'Miel d’été — 250 g', d: 'Le même miel d’été, en petit pot.', prix: 5, poids: 0.45, img: 'noel-c' },
    { id: 'mini-125', cat: 'miel', n: 'Mini pot de miel d’été — 125 g', d: 'Avec son petit bonnet de Noël. Le petit cadeau parfait.', prix: 3.5, poids: 0.25, img: 'mini-pots-bonnet', badge: 'Noël' },
    { id: 'grand-panier', cat: 'paniers', n: 'Grand panier de Noël', d: 'Un grand nougat, deux pots de bonbons au choix, un pain d’épices de 300 g, un pot de miel d’été de 500 g, une cuillère à miel et un bonhomme en pain d’épices.', prix: 50, poids: 2.8, img: 'grand-panier-50', badge: 'Noël', choix: [['Bonbons, 1er pot', BONBONS], ['Bonbons, 2e pot', BONBONS]] },
    { id: 'trio', cat: 'paniers', n: 'Coffret trio', d: 'Un pot de miel d’été de 250 g et deux pots de bonbons au miel au choix.', prix: 18, poids: 1.1, img: 'trio-18', choix: [['Bonbons, 1er pot', BONBONS], ['Bonbons, 2e pot', BONBONS]] },
    { id: 'panier-15', cat: 'paniers', n: 'Panier gourmand', d: 'Un pot de miel d’été de 500 g, un nougat, une cuillère à miel, un petit savon miel et propolis, et une sucette au miel.', prix: 15, poids: 1.2, img: 'panier-15b' },
    { id: 'panier-10', cat: 'paniers', n: 'Panier douceur', d: 'Un pot de miel de 250 g, un nougat et une sucette au miel.', prix: 10, poids: 0.7, img: 'panier-10b' },
    { id: 'bonbons', cat: 'confiseries', n: 'Pot de bonbons au miel', d: 'Bonbons durs au miel, à laisser fondre.', prix: 6.5, poids: 0.35, img: 'noel-b', choix: [['Parfum', BONBONS]] },
    { id: 'bonbons-pe', cat: 'confiseries', n: 'Bonbons pain d’épices — 180 g', d: 'À la cire d’abeille, tendres comme une guimauve.', prix: 5, poids: 0.25, img: 'bonbons-pain-epice' },
    { id: 'pain-epice', cat: 'confiseries', n: 'Pain d’épices — 300 g', d: 'Moelleux, au miel, à trancher pour le goûter.', prix: 11, poids: 0.4, img: 'pain-epice' },
    { id: 'manele', cat: 'confiseries', n: 'Bonhomme en pain d’épices — 25 cm', d: 'Décoré à la main, emballé avec son ruban.', prix: 7, poids: 0.25, img: 'manele' },
    { id: 'sucette', cat: 'confiseries', n: 'Sucette au miel', d: 'La petite douceur à glisser dans un panier.', prix: 0.9, poids: 0.02, img: 'sucettes', choix: [['Parfum', ['Miel', 'Caramiel', 'Miel orange', 'Miel citron']]] },
    { id: 'fondants', cat: 'fondants', n: 'Fondants parfumés — lot de 6', d: '6 fondants de 14 g en cire d’abeille, pour brûle-parfum. Un parfum par lot.', prix: 5, poids: 0.12, img: 'fondants-a', choix: [['Parfum', PARFUMS]] }
  ];

  // Livraison par Damien : codes postaux autour de Le Roux
  var ZONE = { '5070': 'Fosses-la-Ville', '5060': 'Sambreville', '5640': 'Mettet', '5150': 'Floreffe', '5190': 'Jemeppe-sur-Sambre', '6280': 'Gerpinnes', '6250': 'Aiseau-Presles', '5170': 'Profondeville', '6200': 'Châtelet' };
  var MINI_LOCAL = 30;
  var GRILLES = {
    relais: [[1, 4.5], [3, 5.9], [5, 7.5], [10, 9.9]],
    domicile: [[2, 7.9], [5, 9.9], [10, 13.9]]
  };

  var euros = function (n) { return n.toLocaleString('fr-BE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'; };
  var parId = {}; PRODUITS.forEach(function (p) { parId[p.id] = p; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- catalogue ---------- */
  var grille = $('#grille');
  grille.innerHTML = PRODUITS.map(function (p) {
    var choix = (p.choix || []).map(function (c, i) {
      return '<label class="choix"><span>' + esc(c[0]) + '</span><select data-i="' + i + '">' + c[1].map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>';
    }).join('');
    return '<article class="carte" data-cat="' + p.cat + '" data-id="' + p.id + '">' +
      '<div class="photo"><img src="photos/' + p.img + '-720.webp" alt="' + esc(p.n) + '" loading="lazy" width="720" height="960">' + (p.badge ? '<span class="pastille">' + esc(p.badge) + '</span>' : '') + '</div>' +
      '<div class="corps"><h3>' + esc(p.n) + '</h3><p class="desc">' + esc(p.d) + '</p>' + choix +
      '<div class="bas"><span class="prix">' + euros(p.prix) + '</span><button class="ajouter" type="button">Ajouter</button></div></div></article>';
  }).join('');

  function filtrer(cat) {
    $$('.filtres button').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.cat === cat)); });
    $$('.carte').forEach(function (c) { c.hidden = cat !== 'tout' && c.dataset.cat !== cat; });
  }
  $$('.filtres button').forEach(function (b) { b.addEventListener('click', function () { filtrer(b.dataset.cat); }); });
  $$('[data-filtre]').forEach(function (a) { a.addEventListener('click', function () { filtrer(a.dataset.filtre); }); });

  /* ---------- panier ---------- */
  var CLE = 'nm-panier-1';
  var panier = [];
  try { panier = JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { panier = []; }
  panier = panier.filter(function (l) { return parId[l.id]; });
  var sauver = function () { try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) {} };

  function ajouter(id, choix, depuis) {
    var cle = id + '|' + choix.join('|');
    var l = panier.find(function (x) { return x.cle === cle; });
    if (l) l.qte += 1; else panier.push({ cle: cle, id: id, choix: choix, qte: 1 });
    sauver(); rendre();
    toast(parId[id].n + ' ajouté au panier');
    var b = $('.btn-panier'); b.classList.remove('secoue'); void b.offsetWidth; b.classList.add('secoue');
    if (depuis) { depuis.classList.add('ok'); depuis.textContent = 'Ajouté ✓'; setTimeout(function () { depuis.classList.remove('ok'); depuis.textContent = 'Ajouter'; }, 1400); }
  }
  grille.addEventListener('click', function (e) {
    var b = e.target.closest('.ajouter'); if (!b) return;
    var carte = b.closest('.carte');
    ajouter(carte.dataset.id, $$('select', carte).map(function (s) { return s.value; }), b);
  });
  $$('[data-ajout]').forEach(function (b) { b.addEventListener('click', function () { ajouter(b.dataset.ajout, [], null); }); });

  var sousTotal = function () { return panier.reduce(function (t, l) { return t + parId[l.id].prix * l.qte; }, 0); };
  var poids = function () { return panier.reduce(function (t, l) { return t + parId[l.id].poids * l.qte; }, 0) + 0.3; }; // + carton et calage

  var form = $('.commande');
  function livraison() {
    var mode = form.mode.value, cp = form.cp.value.trim(), st = sousTotal();
    if (mode === 'retrait') return { frais: 0, info: 'Vous passez chercher votre commande au 106 rue de Claminforge, à Le Roux. On vous confirme le moment par message.' };
    if (mode === 'local') {
      if (cp.length === 4 && !ZONE[cp]) return { frais: null, info: 'Nous ne livrons pas encore ce code postal nous-mêmes : choisissez le point relais ou le colis à domicile.', non: true };
      if (st < MINI_LOCAL) return { frais: null, info: 'La livraison par nos soins est possible à partir de ' + euros(MINI_LOCAL) + ' d’achats. Encore ' + euros(MINI_LOCAL - st) + ' !', non: true };
      return { frais: 0, info: ZONE[cp] ? 'Livraison à ' + ZONE[cp] + ' : on vous appelle pour convenir du moment.' : 'Indiquez votre code postal pour vérifier qu’on passe chez vous.' };
    }
    var kg = poids(), g = GRILLES[mode], ligne = g.find(function (x) { return kg <= x[0]; });
    if (!ligne) return { frais: null, info: 'Commande trop lourde pour un seul colis : appelez-nous, on trouve une solution.', non: true };
    return { frais: ligne[1], info: 'Colis d’environ ' + kg.toLocaleString('fr-BE', { maximumFractionDigits: 1 }) + ' kg. ' + (mode === 'relais' ? 'Vous choisirez votre point relais sur la carte, juste avant de payer.' : 'Envoi par bpost sous 2 à 3 jours ouvrés.') };
  }

  function rendre() {
    var n = panier.reduce(function (t, l) { return t + l.qte; }, 0);
    var compte = $('.compte'); compte.hidden = !n; compte.textContent = n;
    $('.vide').hidden = !!n; form.hidden = !n;
    $('.lignes').innerHTML = panier.map(function (l, i) {
      var p = parId[l.id];
      return '<li class="art"><img src="photos/' + p.img + '-720.webp" alt="">' +
        '<div><b>' + esc(p.n) + '</b>' + (l.choix.length ? '<small>' + esc(l.choix.join(' · ')) + '</small>' : '') +
        '<div class="qte"><button type="button" data-moins="' + i + '" aria-label="Retirer un">−</button><span>' + l.qte + '</span><button type="button" data-plus="' + i + '" aria-label="Ajouter un">+</button></div></div>' +
        '<span class="montant">' + euros(p.prix * l.qte) + '</span></li>';
    }).join('');
    var mode = form.mode.value;
    form.querySelector('.si-adresse').hidden = !(mode === 'local' || mode === 'domicile');
    form.querySelector('.si-cp').hidden = mode === 'retrait';
    var liv = livraison(), st = sousTotal();
    var info = $('.info-mode'); info.textContent = liv.info; info.classList.toggle('non', !!liv.non);
    $('.t-produits').textContent = euros(st);
    $('.t-livraison').textContent = liv.frais === null ? '—' : liv.frais ? euros(liv.frais) : 'Gratuit';
    var total = st + (liv.frais || 0);
    $('.t-total').textContent = euros(total);
    var payer = $('.payer'); payer.disabled = liv.frais === null; payer.textContent = 'Payer ' + euros(total);
  }
  $('.lignes').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var i = +(b.dataset.plus || b.dataset.moins);
    if (b.dataset.plus !== undefined) panier[i].qte += 1;
    else { panier[i].qte -= 1; if (panier[i].qte < 1) panier.splice(i, 1); }
    sauver(); rendre();
  });
  form.addEventListener('change', rendre);
  form.cp.addEventListener('input', rendre);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var alerte = $('.alerte'), mode = form.mode.value, manque = [];
    if (!form.nom.value.trim()) manque.push('votre nom');
    if (form.tel.value.replace(/\D/g, '').length < 9) manque.push('votre téléphone');
    if (!/^\S+@\S+\.\S+$/.test(form.email.value.trim())) manque.push('votre e-mail');
    if ((mode === 'local' || mode === 'domicile') && !form.adresse.value.trim()) manque.push('votre adresse');
    if (mode !== 'retrait' && !/^\d{4}$/.test(form.cp.value.trim())) manque.push('votre code postal');
    alerte.hidden = !manque.length;
    if (manque.length) { alerte.textContent = 'Il manque ' + manque.join(', ') + '.'; return; }
    $('.fenetre').hidden = false; $('.fenetre .btn').focus();
  });
  $('.fenetre .btn').addEventListener('click', function () { $('.fenetre').hidden = true; });

  /* ---------- tiroir ---------- */
  var tiroir = $('.tiroir'), voile = $('.voile');
  function ouvrir(o) {
    tiroir.classList.toggle('ouvert', o); tiroir.setAttribute('aria-hidden', String(!o)); voile.hidden = !o;
    document.body.style.overflow = o ? 'hidden' : '';
    if (o) $('.fermer').focus();
  }
  $('.btn-panier').addEventListener('click', function () { ouvrir(true); });
  $('.fermer').addEventListener('click', function () { ouvrir(false); });
  voile.addEventListener('click', function () { ouvrir(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $('.fenetre').hidden = true; ouvrir(false); } });

  var tt;
  function toast(t) { var el = $('.toast'); el.textContent = t; el.classList.add('vu'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('vu'); }, 1800); }

  rendre();
})();
