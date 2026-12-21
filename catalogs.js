/* OVLU concept sites: the products, pages and texts of every site. Names, prices and details are examples.
   item: id, name, price, cat, desc, tag, art (drawing) with colours c c2 c3 and text t, or img (photo), opts, specs */
window.SHOPS = (function () {
  const I = (id, name, price, cat, desc, more) => Object.assign({ id, name, price, cat, desc }, more || {});
  const AMMAN = (street) => [street, 'Amman, Jordan'];
  const H7 = (a, b, c) => [['Saturday to Thursday', a], ['Friday', b || 'Closed']].concat(c ? [c] : []);
  const SHIP = (free) => [['Delivery', `Inside Amman 2 JOD, outside Amman 3 JOD, free over ${free} JOD. Orders before 4 pm leave the same day.`], ['Returns', 'Unworn and in the original box within 7 days, refunded to the way you paid.'], ['Payment', 'Cash on delivery or CliQ transfer. Pay when it reaches your door.']];
  const PERKS = (free) => [['Free delivery over ' + free + ' JOD', '2 JOD inside Amman, 3 JOD outside.'], ['Pay on delivery', 'Cash or CliQ, when it reaches you.'], ['7 day returns', 'Changed your mind? Send it back.'], ['Real people', 'WhatsApp replies within the hour.']];
  const shipFee = { fee: 2, free: 70 };

  /* photos from the full TEMPUS and AURA stores */
  const T = '../../stores/tempus/img/', A = '../../stores/aura/img/';
  const tw = (n, id, name, price, cat, desc, tag, shots, specs) => { const c = `T-PROD-${String(n).padStart(2, '0')}`; return I(id, name, price, cat, desc, { tag, img: `${T}${c}-1.webp`, gallery: Array.from({ length: Math.min(shots, 6) }, (_, i) => `${T}${c}-${i + 1}.webp`), specs }); };
  const ap = (n, id, name, price, cat, desc, tag, notes) => { const c = `A-PROD-${String(n).padStart(2, '0')}`; return I(id, name, price, cat, desc, { tag, img: `${A}${c}-1.webp`, gallery: [1, 2, 3, 4].map((i) => `${A}${c}-${i}.webp`), specs: [['Top', notes[0]], ['Heart', notes[1]], ['Base', notes[2]], ['Strength', 'Eau de parfum, 20%']] }); };
  const ag = (n, id, name, price, cat, desc, tag) => { const c = `A-GIFT-${String(n).padStart(2, '0')}`; return I(id, name, price, cat, desc, { tag, img: `${A}${c}.webp`, gallery: [`${A}${c}.webp`, `${A}A-GIFT-ALT-${String(n).padStart(2, '0')}.webp`], opts: null }); };
  const W = (calibre, wr) => [['Calibre', calibre], ['Power reserve', '72 hours'], ['Water resistance', wr || '100 m'], ['Crystal', 'Sapphire']];

  return {
    tempus: Object.assign({
      tone: 'dark', unit: 'watches', unitOne: 'watch', labels: { shop: 'Collection', add: 'Add to bag' }, cta: ['Shop watches', '#/shop'],
      homeEye: 'The collection', homeTitle: 'Twelve watches. One watchmaker.', shopTitle: 'All watches', shopLede: 'Every TEMPUS is assembled, regulated and tested by one watchmaker, then serviced for life.',
      cats: ['Classic', 'Sport', 'Or'], catText: { Classic: 'Dress watches for every day.', Sport: 'Built to be used, rated to 200 m.', Or: 'Gold tone cases, made in small numbers.' },
      opts: ['Case size', ['38 mm', '40 mm'], 1],
      items: [
        tw(2, 'verdant', 'Verdant', 460, 'Classic', 'Deep green sunray dial on a brushed steel bracelet. The house colour.', 'Signature', 8, W('T-01 automatic')),
        tw(1, 'nocturne', 'Nocturne', 420, 'Classic', 'Black sunray dial, Roman numerals, black leather. The quiet one.', '', 6, W('T-01 automatic', '50 m')),
        tw(6, 'regent', 'Regent', 1040, 'Or', 'Gold on gold with a malachite green dial. Fifty pieces a year.', 'Limited', 6, W('T-02 automatic', '50 m')),
        tw(10, 'reef', 'Reef', 640, 'Sport', 'Rotating bezel, screw crown, 200 m. Built to be used.', 'New', 6, W('T-01 automatic', '200 m')),
        tw(3, 'atlas', 'Atlas', 440, 'Classic', 'White dial, blued hands, small seconds, brown leather.', '', 6, W('T-01 automatic', '50 m')),
        tw(4, 'meridian', 'Meridian', 520, 'Sport', 'Navy lined dial in an eight sided case. Reads as black until the light hits it.', '', 4, W('T-01 automatic')),
        tw(5, 'solstice', 'Solstice', 980, 'Or', 'Rectangular gold tone case, champagne dial, hand stitched leather.', 'Limited', 6, W('T-02 manual wind', '30 m')),
        tw(7, 'eclipse', 'Eclipse', 560, 'Sport', 'Black coated case, black dial, one orange hand. 200 m.', 'New', 6, W('T-01 automatic', '200 m')),
        tw(8, 'laurel', 'Laurel', 440, 'Classic', 'Silver grained dial with a green leather strap.', '', 6, W('T-01 automatic', '50 m')),
        tw(9, 'circuit', 'Circuit', 780, 'Sport', 'Chronograph with three registers on a steel bracelet.', '', 6, W('T-03 chronograph')),
        tw(11, 'dawn', 'Dawn', 620, 'Or', 'Rose gold tone case, moon phase, tan leather.', '', 6, W('T-04 moon phase', '50 m')),
        tw(12, 'tempo', 'Tempo', 480, 'Classic', 'Square case, salmon dial, grey suede. Collectors ask for this one.', '', 4, W('T-01 automatic', '30 m'))
      ],
      perks: [['Serviced for life', 'Free regulation every two years.'], ['Pay on delivery', 'Cash or CliQ, when it reaches you.'], ['Free delivery', 'Insured, to your door in Jordan.'], ['5 year warranty', 'On every movement we build.']],
      info: [['The watch', 'Assembled and regulated by one watchmaker in our Amman workshop. The caseback carries your watch number.'], ['Delivery', 'Free and insured across Jordan, in the TEMPUS box with its papers.'], ['Warranty and service', 'Five years on the movement. Regulation is free every two years for as long as you own it.'], ['Payment', 'Cash on delivery or CliQ transfer.']],
      fee: 0, free: 0, feeLabel: 'Insured delivery',
      about: { title: 'One watch, one pair of hands.', lede: 'TEMPUS is a small watch workshop. Every watch is built from start to finish by the same watchmaker.', art: 0,
        body: ['We started with a bench, a loupe and a rule: the person who assembles your watch also regulates it, tests it and signs it. Nobody passes it along a line.', 'That takes longer. A TEMPUS spends twelve days on the bench and four more on the timing machine in six positions before it goes in the box.', 'When it needs a service, it comes back to the same bench. We keep a card for every watch we have ever made, with its number, its owner and every visit.'],
        nums: [['12', 'days on the bench'], ['6', 'positions tested'], ['1', 'watchmaker per watch']],
        values: [['Built, not assembled', 'Each movement is cleaned, oiled and regulated by hand.'], ['Kept for life', 'Free regulation every two years, as long as you own it.'], ['Made to be worn', 'Sapphire, steel and real water resistance, not a safe queen.']] },
      contact: { title: 'Visit the workshop.', lede: 'Try a watch on, see the bench, or bring yours in for a service.', address: AMMAN('Abdoun, Building 12'), hours: H7('11:00 to 20:00'), reach: ['Phone and WhatsApp on the real site', 'service@tempus.example'], topics: ['Buying a watch', 'Service', 'Something else'] },
      faq: [['How long does a service take?', 'About ten days. We send you photos of the movement while it is on the bench.'], ['Can I change the strap later?', 'Yes. Every lug takes our quick release straps, in leather, rubber or steel.'], ['Do you ship outside Jordan?', 'On the real store, yes, insured to the Gulf and Europe.']]
    }),

    aura: {
      tone: 'dark', unit: 'scents', unitOne: 'scent', cta: ['Shop scents', '#/shop'], homeEye: 'The house scents', homeTitle: 'Find the one that stays.', shopTitle: 'All scents', shopLede: 'Eau de parfum, blended in small batches. Every bottle starts at the studio in Amman.',
      cats: ['Warm', 'Floral', 'Fresh', 'Sets', 'Home'], opts: ['Size', [['30 ml', -20], ['50 ml', 0], ['100 ml', 34]], 1],
      featured: ['saffron', 'givre', 'velours', 'discovery'],
      items: [
        ap(1, 'saffron', 'Saffron', 68, 'Warm', 'Red saffron threads over warm amber. The one the house is known for.', 'Signature', ['Cardamom', 'Amber', 'Oud']),
        ap(3, 'givre', 'Givre', 54, 'Fresh', 'Cold air on clean skin. Citrus peel, frost and lavender.', 'Best seller', ['Bergamot', 'Lavender', 'Musk']),
        ap(11, 'velours', 'Velours', 84, 'Floral', 'Deep red rose wrapped in oud. Made for the evening.', 'Limited', ['Pomegranate', 'Rose', 'Oud']),
        ap(2, 'petale', 'Petale', 58, 'Floral', 'Dry rose petals over clean musk. Quiet in the morning, closer by night.', '', ['Pink pepper', 'Rose', 'Musk']),
        ap(4, 'oud', 'Oud', 92, 'Warm', 'Dark Cambodian oud, dense and long. Two sprays last a day.', '', ['Incense', 'Oud', 'Sandalwood']),
        ap(5, 'neroli', 'Neroli', 56, 'Fresh', 'Orange blossom in the first hour of the morning.', '', ['Bergamot', 'Orange blossom', 'Musk']),
        ap(6, 'marea', 'Marea', 56, 'Fresh', 'The Red Sea at seven in the morning. Mineral, bright, open.', 'New', ['Lime', 'Sea salt', 'Vetiver']),
        ap(7, 'miel', 'Miel', 60, 'Warm', 'Warm honey and Madagascar vanilla, nothing sugary.', '', ['Pear', 'Honey', 'Vanilla']),
        ap(8, 'cendre', 'Cendre', 74, 'Warm', 'Cool ash and dry woods. The quietest one in the room.', '', ['Incense', 'Vetiver', 'Musk']),
        ap(9, 'iris', 'Iris', 72, 'Floral', 'Powdered iris and night flowers, soft at the edges.', 'New', ['Pink pepper', 'Iris', 'Vanilla']),
        ap(10, 'figue', 'Figue', 58, 'Fresh', 'Green fig, the leaf and the wood of the tree.', '', ['Bergamot', 'Fig', 'Sandalwood']),
        ap(12, 'vanille', 'Vanille', 62, 'Warm', 'Cured vanilla pods and warm skin. Close and calm.', '', ['Pear', 'Jasmine', 'Vanilla']),
        ag(1, 'discovery', 'Discovery Set', 28, 'Sets', 'Five vials of the house favourites. The price comes off your first full bottle.', 'Start here'),
        ag(2, 'travel', 'Travel Spray', 24, 'Sets', 'A refillable 10 ml spray for your pocket.'),
        ag(3, 'candle', 'Saffron Candle', 34, 'Home', 'Saffron for the room. 220 g, about 45 hours.'),
        ag(4, 'body-oil', 'Body Oil', 38, 'Home', 'Dry oil scented with Saffron. Sinks in within a minute.')
      ],
      perks: PERKS(70), info: SHIP(70), fee: 2, free: 70,
      about: { title: 'Scent, made slowly.', lede: 'AURA is a perfume studio in Amman. We blend, age and fill every bottle ourselves.', art: 0,
        body: ['Each AURA scent starts as a single raw material we fell for: a saffron harvest, a batch of Taif rose, a piece of old oud.', 'We build the blend around it, then let it rest for six weeks before it is bottled. Resting rounds the edges and makes it last on skin.', 'Bottles are filled and numbered by hand in small batches, so a scent can sell out. When it does, we make it again the same way.'],
        nums: [['6', 'weeks of resting'], ['20%', 'oil in every bottle'], ['12', 'house scents']],
        values: [['Real raw materials', 'Saffron, rose, oud and vanilla, not just their names on a label.'], ['Small batches', 'Filled and numbered by hand in the studio.'], ['Try before you buy', 'The Discovery Set comes off your first full bottle.']] },
      contact: { title: 'Come and smell them.', lede: 'Every scent is on the counter at the studio, with paper strips and coffee.', address: AMMAN('Rainbow Street 28, Jabal Amman'), hours: H7('12:00 to 22:00', '16:00 to 22:00'), reach: ['Phone and WhatsApp on the real site', 'hello@aura.example'], topics: ['Help me choose', 'An order', 'Gifts and events'] },
      faq: [['Which one should I start with?', 'The Discovery Set: five vials, and its price comes off your first full bottle.'], ['How long does it last?', 'Six to ten hours on skin, longer on clothes. Oud and Saffron last the longest.'], ['Can I gift wrap?', 'Every order comes in the AURA box. Add a note at checkout and we write the card by hand.']]
    },

    noir: {
      tone: 'dark', unit: 'pieces', unitOne: 'piece', labels: { shop: 'Shop', add: 'Add to bag' }, cta: ['Shop the drop', '#/shop'], homeEye: 'Drop 07', homeTitle: 'Made in the dark.',
      shopTitle: 'Drop 07', shopLede: 'Heavyweight cotton, cut and printed in Amman in runs of 120. When a piece sells out, it is gone.',
      cats: ['Tees', 'Hoodies', 'Outerwear', 'Accessories'], opts: ['Size', ['S', 'M', 'L', 'XL', 'XXL'], 1],
      items: [
        I('void-tee', 'Void Tee', 24, 'Tees', 'Boxy fit, 260 g cotton, puff print on the chest.', { tag: 'New', art: 'tee', c: '#141414', c2: '#e10600', specs: [['Fabric', '260 g cotton'], ['Fit', 'Boxy, dropped shoulder'], ['Print', 'Puff, front'], ['Run', '120 pieces']] }),
        I('ash-tee', 'Ash Tee', 22, 'Tees', 'Washed grey with a tonal back print. Softer every wash.', { art: 'tee', c: '#6e6a64', c2: '#1a1a1a', specs: [['Fabric', '240 g cotton'], ['Fit', 'Regular'], ['Print', 'Tonal, back'], ['Run', '120 pieces']] }),
        I('bone-tee', 'Bone Tee', 22, 'Tees', 'Off white, red ink, heavy collar that holds its shape.', { art: 'tee', c: '#ece8df', c2: '#e10600' }),
        I('blackout', 'Blackout Hoodie', 48, 'Hoodies', '450 g brushed fleece, double hood, no drawcords to snap.', { tag: 'Best seller', art: 'hoodie', c: '#121212', c2: '#e10600', specs: [['Fabric', '450 g fleece'], ['Fit', 'Oversized'], ['Hood', 'Double layer'], ['Run', '120 pieces']] }),
        I('signal', 'Signal Hoodie', 52, 'Hoodies', 'Signal red, embroidered mark, kangaroo pocket.', { art: 'hoodie', c: '#b30600', c2: '#ece8df' }),
        I('night-jacket', 'Night Shift Jacket', 89, 'Outerwear', 'Coach jacket in black nylon with a reflective back panel.', { tag: 'Limited', art: 'jacket', c: '#1b1b1d', c2: '#c9c9c9' }),
        I('cargo-jacket', 'Field Jacket', 96, 'Outerwear', 'Washed canvas, four pockets, corozo buttons.', { art: 'jacket', c: '#4a4a3a', c2: '#ece8df' }),
        I('mark-cap', 'Mark Cap', 18, 'Accessories', 'Six panel cap with a red woven label.', { art: 'cap', c: '#151515', c2: '#e10600', opts: null }),
        I('tote', 'Studio Tote', 16, 'Accessories', '16 oz canvas, long handles, inside pocket.', { art: 'tote', c: '#ece8df', c2: '#0a0a0a', opts: null })
      ],
      perks: PERKS(70), info: SHIP(70), fee: 2, free: 70,
      about: { title: 'Small runs. No restocks.', lede: 'NOIR ATELIER is a streetwear label from Amman. Every drop is designed, cut and printed here.', art: 3,
        body: ['We make 120 of each piece. When they are gone, they are gone. That keeps every drop honest and every piece rare.', 'Our cotton is heavy because it lasts. Our prints are tested for fifty washes before they make it into a drop.', 'The studio is open every Thursday night. Come try things on, meet the people who made them.'],
        nums: [['120', 'pieces per run'], ['07', 'drops so far'], ['50', 'washes tested']],
        values: [['Heavy cotton', '240 to 450 g fabrics that keep their shape.'], ['Made here', 'Cut and printed in Amman.'], ['No restocks', 'Every drop is one run only.']] },
      contact: { title: 'Find the studio.', lede: 'Open late on Thursday for try ons and drop previews.', address: AMMAN('Weibdeh, Paris Square'), hours: H7('14:00 to 22:00', 'Closed', ['Thursday', 'until midnight']), reach: ['Phone and WhatsApp on the real site', 'studio@noir.example'], topics: ['Sizing', 'An order', 'Collabs'] },
      faq: [['How does the sizing run?', 'Boxy and oversized. Take your normal size for the intended fit, one down for a regular fit.'], ['Will you restock?', 'No. Each piece is made once, in a run of 120.'], ['When is the next drop?', 'Every six weeks. Join the list on the real site to hear first.']]
    },

    stride: {
      tone: 'light', unit: 'pairs', unitOne: 'pair', cta: ['Shop sneakers', '#/shop'], homeEye: 'The line up', homeTitle: 'Pick a pair. Make it yours.', shopTitle: 'All sneakers', shopLede: 'Every STRIDE can be made in your colours in the customiser, at the same price.',
      cats: ['Runners', 'Court', 'High tops', 'Care'], opts: ['EU size', ['39', '40', '41', '42', '43', '44', '45'], 3],
      items: [
        I('pulse', 'Pulse Runner', 72, 'Runners', 'Light knit upper, foam sole that springs back. The everyday pair.', { tag: 'Best seller', art: 'sneaker', c: '#4b2bff', c2: '#0d0d0f', c3: '#ffffff', specs: [['Upper', 'Engineered knit'], ['Sole', 'Rebound foam'], ['Weight', '260 g'], ['Drop', '8 mm']] }),
        I('volt', 'Volt Runner', 76, 'Runners', 'Volt yellow with a black heel. Impossible to miss at night.', { art: 'sneaker', c: '#d7f730', c2: '#0d0d0f', c3: '#ffffff' }),
        I('mist', 'Mist Runner', 72, 'Runners', 'Soft grey and cream, reflective eyelets.', { art: 'sneaker', c: '#c9cdd3', c2: '#f4f0e6', c3: '#ffffff' }),
        I('court-white', 'Court Classic', 64, 'Court', 'Clean white leather with a gum sole.', { tag: 'New', art: 'sneaker', c: '#ffffff', c2: '#d9d4c8', c3: '#c58a4a' }),
        I('court-green', 'Court Club', 66, 'Court', 'White leather, forest green heel and stripe.', { art: 'sneaker', c: '#f6f4ef', c2: '#1f5c3a', c3: '#f6f4ef' }),
        I('high-black', 'High Line', 84, 'High tops', 'Black suede high top with a padded collar.', { art: 'sneaker', c: '#1a1a1d', c2: '#4b2bff', c3: '#efefef' }),
        I('high-sand', 'High Dune', 84, 'High tops', 'Sand suede, cream sole, waxed laces.', { art: 'sneaker', c: '#d2b48c', c2: '#8a6a44', c3: '#f4efe2' }),
        I('care-kit', 'Care Kit', 14, 'Care', 'Foam cleaner, brush and cloth. Keeps whites white.', { art: 'jar', c: '#4b2bff', c2: '#0d0d0f', t: 'CARE', opts: null }),
        I('laces', 'Spare Laces', 6, 'Care', 'Three pairs: white, black and blue.', { art: 'glyph', c: '#e7e3ff', c2: '#4b2bff', t: 'spark', opts: null })
      ],
      perks: PERKS(70), info: SHIP(70), fee: 2, free: 70,
      about: { title: 'Sneakers you finish yourself.', lede: 'STRIDE makes four sneakers and lets you colour every part of them.', art: 0,
        body: ['We keep the line small on purpose: one runner, one court shoe, one high top. Each is built to be worn every day for years.', 'Then you choose the colours. Upper, heel, toe and stripe, in any of twenty shades, at no extra cost.', 'Your pair is assembled to order and ships in five days.'],
        nums: [['20', 'colours per part'], ['5', 'days to make'], ['4', 'parts you choose']],
        values: [['Comfort first', 'Rebound foam and a wide toe box in every model.'], ['Your colours', 'Customise any pair at the same price.'], ['Made to last', 'Stitched soles you can resole.']] },
      contact: { title: 'Try a pair on.', lede: 'All sizes and every colour swatch at the store.', address: AMMAN('Mecca Street, Taj Mall level 1'), hours: H7('10:00 to 22:00', '14:00 to 22:00'), reach: ['Phone and WhatsApp on the real site', 'hello@stride.example'], topics: ['Sizing', 'A custom pair', 'An order'] },
      faq: [['Do they run true to size?', 'Yes. If you are between sizes, go half up for runners.'], ['Can I return a custom pair?', 'Custom pairs can be exchanged for a different size within 7 days.'], ['How do I clean them?', 'The Care Kit, a soft brush and cold water. No washing machine.']]
    },

    veloce: {
      tone: 'dark', mode: 'enquire', unit: 'cars', unitOne: 'car', labels: { shop: 'Showroom', add: 'Book a test drive' }, cta: ['See the showroom', '#/shop'], homeEye: 'In the showroom now', homeTitle: 'Every car, ready to drive.',
      shopTitle: 'Showroom', shopLede: 'Every car is inspected on 180 points and comes with a two year warranty. Book a test drive and we bring it to you.',
      cats: ['Coupe', 'Saloon', 'SUV', 'Electric'], enqLede: 'Pick a day and we bring the car to your door for a test drive.', enqBtn: 'Book the test drive',
      fields: [['Preferred day', 'date'], ['Time', 'select', ['Morning', 'Afternoon', 'Evening']], ['Trade in?', 'select', ['No trade in', 'Yes, I have a car to trade']]],
      items: [
        I('vr-gt', 'VR GT', 68500, 'Coupe', '2+2 coupe, twin turbo V6, 480 hp. 0 to 100 in 3.9 s.', { tag: 'New', art: 'car', c: '#c4121c', c2: '#ff1e2d', specs: [['Power', '480 hp'], ['0 to 100 km/h', '3.9 s'], ['Year', '2026'], ['Kilometres', '0']] }),
        I('vr-s', 'VR S', 54200, 'Coupe', 'The lighter coupe. Manual gearbox, 410 hp.', { art: 'car', c: '#e8e8e8', c2: '#ff1e2d', specs: [['Power', '410 hp'], ['0 to 100 km/h', '4.3 s'], ['Year', '2025'], ['Kilometres', '6,200']] }),
        I('vr-noir', 'VR GT Noir', 72900, 'Coupe', 'Black on black, carbon roof, one of 30 in the region.', { tag: 'Limited', art: 'car', c: '#16181c', c2: '#ff1e2d', specs: [['Power', '510 hp'], ['0 to 100 km/h', '3.7 s'], ['Year', '2026'], ['Kilometres', '0']] }),
        I('vs-4', 'VS4 Saloon', 41800, 'Saloon', 'Four doors, rear wheel drive, room for the family.', { art: 'car', c: '#25324a', c2: '#c9d2e3', specs: [['Power', '330 hp'], ['0 to 100 km/h', '5.2 s'], ['Year', '2025'], ['Kilometres', '12,400']] }),
        I('vs-4h', 'VS4 Hybrid', 44600, 'Saloon', 'Plug in hybrid, 60 km on electric alone.', { art: 'car', c: '#8e959f', c2: '#38e1c8' }),
        I('vx-7', 'VX7', 58900, 'SUV', 'Seven seats, air suspension, 2.5 tonnes that drive like a saloon.', { art: 'car', c: '#3b3e44', c2: '#ff1e2d', specs: [['Power', '420 hp'], ['Seats', '7'], ['Year', '2026'], ['Kilometres', '0']] }),
        I('vx-5', 'VX5', 46300, 'SUV', 'Compact SUV with the GT steering rack.', { art: 'car', c: '#f2f2f2', c2: '#25324a' }),
        I('ve-1', 'VE1 Electric', 49900, 'Electric', 'Dual motor, 560 km of range, charges 10 to 80% in 22 minutes.', { tag: 'Electric', art: 'car', c: '#1f6f8b', c2: '#38e1c8', specs: [['Power', '520 hp'], ['Range', '560 km'], ['Charging', '22 min, 10 to 80%'], ['Kilometres', '0']] })
      ].map((x) => Object.assign(x, { from: false })),
      perks: [['180 point check', 'Every car, new or used.'], ['2 year warranty', 'Parts and labour, any garage.'], ['Test drive at home', 'We bring the car to you.'], ['Finance in a day', 'With partner banks in Jordan.']],
      info: [['Inspection', '180 points checked by our technicians, with the report in the glovebox.'], ['Warranty', 'Two years on parts and labour, valid at any authorised garage.'], ['Finance', 'Down payments from 20% with partner banks, approved in a day.']],
      about: { title: 'Driven before you drive it.', lede: 'VELOCE sells performance cars that our team has driven, inspected and would buy themselves.', art: 0,
        body: ['Every car on the floor goes through the same 180 point inspection, new or used. If it fails one, it does not go on sale.', 'We know these cars because we drive them. Ask anyone on the team and they will tell you what each one feels like at the redline.', 'Test drives come to you. Pick a day, and we bring the car to your door with fuel in the tank.'],
        nums: [['180', 'point inspection'], ['2', 'year warranty'], ['24 h', 'finance approval']],
        values: [['Honest history', 'Full service records and the inspection report with every car.'], ['Test drive at home', 'We bring the car to you, at no cost.'], ['After the sale', 'Free first service and a loan car when yours is in.']] },
      contact: { title: 'Visit the showroom.', lede: 'Coffee on, keys ready. Or book a test drive and we come to you.', address: AMMAN('King Abdullah II Street, Khalda'), hours: H7('10:00 to 21:00'), reach: ['Phone and WhatsApp on the real site', 'sales@veloce.example'], topics: ['Test drive', 'Finance', 'Trade in', 'Service'] },
      faq: [['Can I trade in my car?', 'Yes. Bring it to the showroom and we value it in 30 minutes.'], ['Is the price negotiable?', 'Prices are fixed and shown on every car, so everyone gets the same price.'], ['Do you deliver outside Amman?', 'Yes, across Jordan, on a covered truck.']]
    },

    haven: {
      tone: 'light', mode: 'enquire', unit: 'homes', unitOne: 'home', labels: { shop: 'Residences', add: 'Book a viewing' }, cta: ['See residences', '#/shop'], homeEye: 'Available now', homeTitle: 'Homes with light in every room.',
      shopTitle: 'Residences', shopLede: 'Apartments and townhouses in three HAVEN buildings. Prices include parking and a storage room.',
      cats: ['Apartments', 'Penthouses', 'Townhouses'], enqLede: 'Choose a day and walk the home with an architect from the team.', enqBtn: 'Book the viewing',
      fields: [['Preferred day', 'date'], ['Time', 'select', ['Morning', 'Afternoon', 'Evening']], ['Payment', 'select', ['Cash', 'Instalments', 'Mortgage']]],
      items: [
        I('a-201', 'Garden Apartment 201', 118000, 'Apartments', 'Two bedrooms on the ground floor with a private 60 m² garden.', { tag: 'Garden', art: 'plan', c: '#eceae4', c2: '#2f6b52', t: 2, specs: [['Area', '142 m²'], ['Bedrooms', '2'], ['Bathrooms', '2'], ['Ready', 'Now']] }),
        I('a-304', 'Apartment 304', 132000, 'Apartments', 'Three bedrooms facing west, sunset over the valley.', { art: 'plan', c: '#eceae4', c2: '#1d2a24', t: 3, specs: [['Area', '168 m²'], ['Bedrooms', '3'], ['Bathrooms', '3'], ['Ready', 'Now']] }),
        I('a-402', 'Apartment 402', 98000, 'Apartments', 'Two bedrooms, open kitchen, east light in the morning.', { art: 'plan', c: '#f4f1ea', c2: '#2f6b52', t: 2, specs: [['Area', '124 m²'], ['Bedrooms', '2'], ['Bathrooms', '2'], ['Ready', 'Spring 2027']] }),
        I('ph-1', 'Penthouse East', 264000, 'Penthouses', 'Four bedrooms and a 120 m² roof terrace with a plunge pool.', { tag: 'Last one', art: 'tower', c: '#2f6b52', c2: '#eceae4', t: 9, specs: [['Area', '286 m²'], ['Terrace', '120 m²'], ['Bedrooms', '4'], ['Ready', 'Now']] }),
        I('ph-2', 'Penthouse West', 248000, 'Penthouses', 'Three bedrooms, double height living room, sunset terrace.', { art: 'tower', c: '#1d2a24', c2: '#eceae4', t: 8, specs: [['Area', '254 m²'], ['Terrace', '96 m²'], ['Bedrooms', '3'], ['Ready', 'Summer 2027']] }),
        I('th-1', 'Townhouse 1', 312000, 'Townhouses', 'Three floors, four bedrooms, garden front and back.', { art: 'tower', c: '#7c847d', c2: '#eceae4', t: 4, specs: [['Area', '340 m²'], ['Garden', '140 m²'], ['Bedrooms', '4'], ['Ready', 'Now']] }),
        I('th-2', 'Townhouse 2', 298000, 'Townhouses', 'Corner plot, private entrance, room for three cars.', { art: 'tower', c: '#a7ad9f', c2: '#1d2a24', t: 4 })
      ],
      perks: [['Parking included', 'Two spaces with every home.'], ['10 year warranty', 'On the structure, by contract.'], ['Instalments', 'Up to 36 months, no interest.'], ['Viewings 7 days', 'With an architect from the team.']],
      info: [['What is included', 'Two parking spaces, a storage room, kitchen with appliances, central heating and solar water.'], ['Payment plans', '30% on signing, the rest over up to 36 months with no interest.'], ['Warranty', 'Ten years on the structure, two years on finishes.']],
      about: { title: 'We design for the light first.', lede: 'HAVEN builds small residential buildings in west Amman, designed room by room around daylight.', art: 3,
        body: ['Before we draw a wall, we model the sun on the site for every hour of the year. Then we place the rooms where the light wants them.', 'Our buildings are small, eight to twelve homes each, so neighbours know each other and the lift is never full.', 'We keep the same architects on a project from the first sketch to handing you the keys.'],
        nums: [['3', 'buildings'], ['34', 'homes'], ['10', 'year warranty']],
        values: [['Light first', 'Every bedroom gets direct sun for part of the day.'], ['Built to last', 'Stone facades, insulated walls, solar water.'], ['One team', 'The same architects from sketch to keys.']],
        steps: [['Visit', 'Walk the home with an architect.'], ['Reserve', 'Hold it for 14 days with a small deposit.'], ['Sign', 'Pick a payment plan that fits.'], ['Move in', 'We hand over keys, papers and a guide.']], stepsTitle: 'From viewing to keys' },
      contact: { title: 'Visit the sales office.', lede: 'See the model, the materials and the plans. Viewings every day.', address: AMMAN('Dabouq, HAVEN Hills sales office'), hours: H7('09:00 to 19:00', '11:00 to 17:00'), reach: ['Phone and WhatsApp on the real site', 'homes@haven.example'], topics: ['Book a viewing', 'Payment plans', 'Something else'] },
      faq: [['Can I change the layout?', 'On homes not yet finished, yes. Walls, kitchen and finishes can be adjusted with our architects.'], ['Are there service charges?', 'Yes, a yearly fee for cleaning, security and the garden, shown before you sign.'], ['Can foreigners buy?', 'Yes, with approval from the Land Department. We handle the paperwork.']]
    },

    forma: {
      tone: 'light', unit: 'pieces', unitOne: 'piece', cta: ['Shop furniture', '#/shop'], homeEye: 'From the workshop', homeTitle: 'Furniture with nothing extra.', shopTitle: 'All furniture', shopLede: 'Solid wood and real wool, made to order in our workshop in Sahab. Six weeks from order to your room.',
      cats: ['Seating', 'Tables', 'Lighting', 'Storage'], opts: ['Finish', [['Oak', 0], ['Walnut', 60], ['Black ash', 40]], 0],
      items: [
        I('arc-chair', 'Arc Chair', 260, 'Seating', 'Steam bent back, woven paper cord seat. Light enough to lift with one hand.', { tag: 'Best seller', art: 'chair', c: '#b4551f', c2: '#6d4a2c', specs: [['Size', '52 × 54 × 78 cm'], ['Wood', 'Solid oak'], ['Seat', 'Paper cord'], ['Made in', '6 weeks']] }),
        I('low-sofa', 'Low Sofa', 1480, 'Seating', 'Three seats, deep cushions in boiled wool, oak base.', { art: 'sofa', c: '#8a8576', c2: '#6d4a2c', specs: [['Size', '220 × 92 × 72 cm'], ['Fabric', 'Boiled wool'], ['Base', 'Solid oak'], ['Made in', '8 weeks']] }),
        I('lounge', 'Lounge Chair', 690, 'Seating', 'Rust wool on a low oak frame. Made for long books.', { art: 'chair', c: '#c46a32', c2: '#3b2a1c' }),
        I('long-table', 'Long Table', 980, 'Tables', 'Dining table for eight, one board of oak, no visible screws.', { art: 'table', c: '#c99a6a', c2: '#6d4a2c', specs: [['Size', '240 × 95 × 74 cm'], ['Seats', '8'], ['Wood', 'Solid oak'], ['Made in', '6 weeks']] }),
        I('side-table', 'Side Table', 180, 'Tables', 'Round top on three legs. Fits next to any sofa.', { art: 'table', c: '#22201c', c2: '#22201c' }),
        I('cone-lamp', 'Cone Lamp', 220, 'Lighting', 'Linen cone shade on a brass stem. Warm, dimmable light.', { tag: 'New', art: 'lamp', c: '#efe3cf', c2: '#a1793d', opts: ['Finish', ['Brass', 'Black'], 0], specs: [['Height', '58 cm'], ['Shade', 'Linen'], ['Bulb', 'E27, dimmable'], ['Cable', '2 m, fabric']] }),
        I('floor-lamp', 'Floor Lamp', 340, 'Lighting', 'The cone lamp at 160 cm, with a foot switch.', { art: 'lamp', c: '#22201c', c2: '#22201c', opts: ['Finish', ['Black', 'Brass'], 0] }),
        I('open-shelf', 'Open Shelf', 640, 'Storage', 'Four shelves in oak. Stands alone or against a wall.', { art: 'shelf', c: '#a8743f', c2: '#b4551f' })
      ],
      perks: [['Made to order', 'In our workshop, in about 6 weeks.'], ['Free delivery', 'Carried in and placed, in Amman.'], ['10 year guarantee', 'On every joint we make.'], ['Pay in 3', 'Split the price over three months.']],
      info: [['Made to order', 'Each piece is made for you in our workshop in Sahab. We send photos while it is on the bench.'], ['Delivery', 'Free in Amman, carried in and placed in your room. Outside Amman from 15 JOD.'], ['Care', 'Oil once a year with the bottle we send. Wool can be brushed and steamed.']],
      fee: 0, free: 0, feeLabel: 'Delivery and setup',
      about: { title: 'Fewer pieces, made better.', lede: 'FORMA is a furniture workshop. We make eight pieces and keep improving them.', art: 0,
        body: ['Every FORMA piece is solid wood: oak, walnut or ash, joined with wood, not metal. We sand by hand and finish with natural oil.', 'We design slowly. A chair takes a year of prototypes before it goes in the catalogue, and we keep changing it after that.', 'Nothing is in stock. Your piece is made when you order it, so it is made for your room.'],
        nums: [['8', 'pieces in the line'], ['6', 'weeks to make'], ['10', 'year guarantee']],
        values: [['Solid wood only', 'No veneer, no chipboard.'], ['Joined by hand', 'Mortise and tenon, no screws you can see.'], ['Made for you', 'Every piece is built when you order it.']] },
      contact: { title: 'Visit the workshop.', lede: 'Sit in every chair, touch every finish, watch a piece being made.', address: ['Sahab Industrial Area, Workshop 7', 'Amman, Jordan'], hours: H7('10:00 to 18:00', 'Closed', ['Saturday', '10:00 to 15:00']), reach: ['Phone and WhatsApp on the real site', 'studio@forma.example'], topics: ['A piece', 'A custom size', 'An order'] },
      faq: [['Can I order a custom size?', 'Yes, tables and shelves can be made to your size for the same price within limits.'], ['Can I see a finish first?', 'We post wood and wool samples for free.'], ['What if something breaks?', 'We repair any joint for ten years.']]
    },

    drip: {
      tone: 'light', unit: 'items', unitOne: 'item', labels: { shop: 'Menu', add: 'Add to order', bag: 'Order', checkout: 'Checkout', place: 'Place order' }, cta: ['Order now', '#/shop'], homeEye: 'On the bar today', homeTitle: 'Order ahead. Skip the line.',
      shopTitle: 'Menu', shopLede: 'Order for pickup at the bar or delivery in Amman. Beans are roasted every Monday.', browse: 'Open the menu',
      cats: ['Hot', 'Iced', 'Beans', 'Bakery'], opts: ['Milk', [['Whole', 0], ['Oat', 0.5], ['None', 0]], 0],
      fields: [['Pickup or delivery', 'select', ['Pickup at the bar', 'Delivery in Amman']], ['Ready at', 'time']], notesHint: 'Extra hot, less sugar...', coTitle: 'Your order.',
      doneEye: 'Order received', doneText: 'On the real site the bar starts your order and texts you when it is ready.',
      items: [
        I('flat-white', 'Flat White', 2.75, 'Hot', 'Double ristretto, silky milk. Our most ordered cup.', { tag: 'Favourite', art: 'cup', c: '#b98252', c2: '#ff4a12', specs: [['Size', '180 ml'], ['Shots', '2'], ['Beans', 'House blend']] }),
        I('cortado', 'Cortado', 2.5, 'Hot', 'Equal parts espresso and warm milk.', { art: 'cup', c: '#8a5a33', c2: '#17120d' }),
        I('v60', 'V60 Pour Over', 3.5, 'Hot', 'Today’s single origin, brewed by hand. Ask what it is.', { art: 'cup', c: '#5a2f1a', c2: '#857868', opts: null }),
        I('iced-latte', 'Iced Latte', 3.25, 'Iced', 'Double shot over ice and cold milk.', { tag: 'Summer', art: 'iced', c: '#c89a6e', c2: '#ff4a12' }),
        I('cold-brew', 'Cold Brew', 3.5, 'Iced', 'Steeped 18 hours. Smooth, low acid, strong.', { art: 'iced', c: '#3b2314', c2: '#17120d', opts: null }),
        I('spanish', 'Spanish Latte', 3.5, 'Iced', 'Condensed milk, double shot, ice. Sweet and strong.', { art: 'iced', c: '#d8b08a', c2: '#ff4a12' }),
        I('house-beans', 'House Blend 250 g', 9, 'Beans', 'Brazil and Ethiopia. Chocolate, cherry, brown sugar.', { art: 'beans', c: '#ff4a12', c2: '#17120d', opts: ['Grind', ['Whole bean', 'Espresso', 'Filter'], 0] }),
        I('ethiopia', 'Ethiopia Guji 250 g', 12, 'Beans', 'Washed, light roast. Jasmine, peach, black tea.', { tag: 'Single origin', art: 'beans', c: '#2f6b52', c2: '#17120d', opts: ['Grind', ['Whole bean', 'Espresso', 'Filter'], 0] }),
        I('croissant', 'Butter Croissant', 1.75, 'Bakery', 'Baked every morning at six.', { art: 'bowl', c: '#d9a05b', c2: '#b8752f', opts: null }),
        I('cookie', 'Sea Salt Cookie', 1.5, 'Bakery', 'Dark chocolate, brown butter, flakes of salt.', { art: 'bowl', c: '#6b4226', c2: '#efe6d8', opts: null })
      ],
      perks: [['Ready in 5 minutes', 'Order ahead, skip the line.'], ['Delivery in Amman', '1 JOD, free over 10 JOD.'], ['Roasted every Monday', 'Beans never older than a week.'], ['Pay at pickup', 'Cash, card or CliQ.']],
      info: [['Pickup', 'Order ahead and your cup is waiting on the shelf with your name.'], ['Delivery', '1 JOD in Amman, free over 10 JOD. Iced drinks come in insulated cups.'], ['Allergies', 'Tell us in the notes. Oat and lactose free milk at no extra cost for allergies.']],
      fee: 1, free: 10, feeLabel: 'Delivery', pay: ['Pay at pickup', 'Cash on delivery', 'CliQ transfer'],
      about: { title: 'Small bar. Serious coffee.', lede: 'DRIP LAB is a coffee bar and roastery. We roast on Mondays and pour all week.', art: 0,
        body: ['We buy green coffee directly from four farms and roast it ourselves in small batches, so we know exactly what goes into your cup.', 'The menu is short. Every drink is dialled in each morning, weighed and timed, before the doors open.', 'If you want to learn, sit at the bar. We are always happy to talk through the brew.'],
        nums: [['4', 'farms we buy from'], ['18 h', 'cold brew steep'], ['6 am', 'pastries out']],
        values: [['Roasted here', 'Every Monday, never older than a week.'], ['Dialled daily', 'Recipes weighed and timed every morning.'], ['Fair price', 'We pay farms above market price.']] },
      contact: { title: 'Come to the bar.', lede: 'Seats at the window, beans on the shelf, and a good playlist.', address: AMMAN('Jabal Al Weibdeh, Al Kulliyah Al Islamiyah Street'), hours: H7('07:00 to 23:00', '09:00 to 23:00'), reach: ['Phone and WhatsApp on the real site', 'bar@drip.example'], topics: ['An order', 'Wholesale beans', 'Events'] },
      faq: [['Do you sell to cafes?', 'Yes, we roast wholesale for cafes and offices. Ask through the form.'], ['Is there decaf?', 'Swiss water decaf, all day, at no extra cost.'], ['Can I book the bar for an event?', 'Evenings, up to 30 people. Send us a message.']]
    },

    ember: {
      tone: 'dark', unit: 'dishes', unitOne: 'dish', labels: { shop: 'Menu', add: 'Add to order', bag: 'Order', place: 'Place order' }, cta: ['Book a table', '#/p/table'], homeEye: 'From the fire', homeTitle: 'Everything here meets the flame.',
      shopTitle: 'Menu', shopLede: 'Order for delivery or pickup, or book a table and eat it straight off the grill.', browse: 'Open the menu',
      nav: [['Menu', '#/shop'], ['Book', '#/p/table'], ['About', '#/about'], ['Contact', '#/contact']],
      cats: ['Grill', 'Starters', 'Sides', 'Tables & gifts'],
      fields: [['Delivery, pickup or table', 'select', ['Delivery', 'Pickup', 'Table booking']], ['Day', 'date'], ['Time', 'time'], ['Address (for delivery)', 'wide', 'Leave empty for pickup or a table']].map((f, i) => (i === 3 ? f : f)),
      notesHint: 'Doneness, allergies, a birthday...', coTitle: 'Your order.', doneText: 'On the real site the kitchen confirms by WhatsApp within minutes.',
      items: [
        I('ribeye', 'Dry Aged Ribeye', 24, 'Grill', '350 g, aged 28 days, grilled over oak. Served with smoked salt.', { tag: 'Signature', art: 'plate', c: '#7b2d18', c2: '#ff5a1f', c3: '#3d6b2a', opts: ['Doneness', ['Rare', 'Medium rare', 'Medium', 'Well done'], 1], specs: [['Weight', '350 g'], ['Aged', '28 days'], ['Wood', 'Oak'], ['Serves', '1']] }),
        I('tomahawk', 'Tomahawk for Two', 58, 'Grill', '1.2 kg on the bone, carved at the table.', { art: 'plate', c: '#5e2213', c2: '#ff5a1f', c3: '#c8a23a', opts: ['Doneness', ['Rare', 'Medium rare', 'Medium'], 1] }),
        I('chicken', 'Half Chicken', 11, 'Grill', 'Brined overnight, grilled over coals, lemon and garlic.', { art: 'plate', c: '#c27a2c', c2: '#f3e6d6', c3: '#3d6b2a' }),
        I('lamb', 'Lamb Chops', 19, 'Grill', 'Four chops, sumac, charred onions.', { art: 'plate', c: '#8a3c22', c2: '#7b2d8a', c3: '#ff5a1f' }),
        I('burrata', 'Smoked Burrata', 9, 'Starters', 'Burrata kissed by smoke, grilled peaches, basil.', { art: 'bowl', c: '#f3ece2', c2: '#ff8a3c' }),
        I('bread', 'Fire Bread', 4, 'Starters', 'Flatbread from the oven wall, whipped garlic butter.', { art: 'bowl', c: '#d9a05b', c2: '#7b2d18' }),
        I('potatoes', 'Ember Potatoes', 5, 'Sides', 'Buried in the coals, then crushed with herbs.', { art: 'bowl', c: '#c2a15b', c2: '#3d6b2a' }),
        I('greens', 'Charred Greens', 5, 'Sides', 'Broccolini and leeks, chilli, lemon.', { art: 'bowl', c: '#3d6b2a', c2: '#ff5a1f' }),
        I('table', 'Table Booking', 0, 'Tables & gifts', 'Book a table for any night. Pay for what you eat on the night.', { tag: 'Free', art: 'ticket', c: '#ff5a1f', c2: '#120c09', t: 'TABLE', opts: ['Guests', ['2', '3', '4', '5', '6', '8+'], 0], specs: [['Deposit', 'None'], ['Hold time', '15 minutes'], ['Large groups', 'Message us']] }),
        I('gift', 'Gift Card', 50, 'Tables & gifts', 'A dinner for two, sent by WhatsApp with your note.', { art: 'ticket', c: '#f3e6d6', c2: '#120c09', t: 'GIFT', opts: ['Value', [['50 JOD', 0], ['100 JOD', 50], ['150 JOD', 100]], 0] })
      ],
      perks: [['Free table booking', 'No deposit, held for 15 minutes.'], ['Delivery in Amman', '2 JOD, hot in 45 minutes.'], ['Oak and coal only', 'No gas, ever.'], ['Open late', 'Kitchen until midnight.']],
      info: [['Delivery', '2 JOD in west Amman, hot in about 45 minutes. Steaks are rested and packed to stay juicy.'], ['Allergies', 'Tell us in the notes. The kitchen can cook gluten free and nut free.'], ['Booking', 'Tables are held for 15 minutes. For eight or more, message us.']],
      fee: 2, free: 40, feeLabel: 'Delivery',
      about: { title: 'One fire. No gas.', lede: 'EMBER is a grill restaurant. Everything on the menu is cooked over oak and coal.', art: 0,
        body: ['The fire is lit at three every afternoon and burns until the last plate. Our cooks manage it by hand, moving coals the way you would move pans.', 'Our beef is aged in house for 28 days. Our vegetables come from two farms in the Jordan Valley.', 'The menu is short because the fire decides. If it is not good over flame, it is not on the menu.'],
        nums: [['28', 'days dry aged'], ['600°', 'at the grill'], ['0', 'gas burners']],
        values: [['Real fire', 'Oak and coal, lit every afternoon.'], ['Aged in house', 'Beef aged 28 days in our own room.'], ['Local first', 'Vegetables from the Jordan Valley.']] },
      contact: { title: 'Find the fire.', lede: 'Walk ins welcome at the bar. Book a table for the dining room.', address: AMMAN('Abdoun Circle, Ember House'), hours: [['Every day', '13:00 to 00:00'], ['Kitchen', 'until 23:30']], reach: ['Phone and WhatsApp on the real site', 'table@ember.example'], topics: ['A booking', 'Private dining', 'An order'] },
      faq: [['Do you have a private room?', 'Yes, for up to 16 guests, with its own grill view.'], ['Is there a dress code?', 'No. Come as you are.'], ['Do you cater?', 'We bring the grill to your event for 30 guests or more.']]
    },

    klip: {
      tone: 'light', unit: 'items', unitOne: 'item', labels: { shop: 'Services', add: 'Add', bag: 'Booking', checkout: 'Book', place: 'Confirm booking' }, cta: ['Book a chair', '#/shop'], homeEye: 'In the chair', homeTitle: 'Pick your services. Pick your time.',
      shopTitle: 'Services and shop', shopLede: 'Add services to your booking, then choose a barber and a time. Pay in the shop.', browse: 'See services',
      cats: ['Cuts', 'Beard', 'Packages', 'Products'],
      fields: [['Barber', 'select', ['Any barber', 'Omar', 'Sami', 'Rakan']], ['Day', 'date'], ['Time', 'time']], coTitle: 'Your booking.', coDetails: 'Your details', pay: ['Pay in the shop', 'CliQ transfer'],
      doneEye: 'Booking received', doneText: 'On the real site you get a WhatsApp reminder an hour before your chair.',
      items: [
        I('cut', 'Classic Cut', 8, 'Cuts', 'Scissor and clipper cut, wash and style. 40 minutes.', { tag: 'Most booked', art: 'glyph', c: '#14213d', c2: '#f3ede2', t: 'scissors', specs: [['Time', '40 min'], ['Includes', 'Wash and style']] }),
        I('skin-fade', 'Skin Fade', 10, 'Cuts', 'Fade to the skin, blended by hand. 50 minutes.', { art: 'glyph', c: '#c8102e', c2: '#f3ede2', t: 'scissors', specs: [['Time', '50 min'], ['Includes', 'Wash and style']] }),
        I('kids', 'Kids Cut', 6, 'Cuts', 'Under 12. Patience included. 30 minutes.', { art: 'glyph', c: '#7f8596', c2: '#f3ede2', t: 'star' }),
        I('beard', 'Beard Trim', 5, 'Beard', 'Shape, line up and oil. 20 minutes.', { art: 'glyph', c: '#14213d', c2: '#c8102e', t: 'beard' }),
        I('shave', 'Hot Towel Shave', 9, 'Beard', 'Straight razor, two hot towels, cold finish. 35 minutes.', { art: 'glyph', c: '#c8102e', c2: '#14213d', t: 'razor' }),
        I('full', 'The Full Chair', 18, 'Packages', 'Cut, beard, hot towel and a face mask. 80 minutes.', { tag: 'Save 4 JOD', art: 'glyph', c: '#14213d', c2: '#f3ede2', t: 'star' }),
        I('groom', 'Groom Package', 45, 'Packages', 'For the big day: cut, shave, facial and styling, with your party in the shop.', { art: 'glyph', c: '#c8102e', c2: '#f3ede2', t: 'spark' }),
        I('pomade', 'Matte Clay', 9, 'Products', 'Strong hold, no shine. What we use in the chair.', { art: 'jar', c: '#f3ede2', c2: '#14213d', t: 'CLAY' }),
        I('beard-oil', 'Beard Oil', 8, 'Products', 'Cedar and bergamot, 30 ml.', { art: 'tube', c: '#c8102e', c2: '#f3ede2', t: 'BEARD OIL' })
      ],
      perks: [['Book in 30 seconds', 'Pick services, a barber and a time.'], ['On time', 'If we are late, your beard trim is free.'], ['Pay in the shop', 'Cash, card or CliQ.'], ['Free coffee', 'And a good chat.']],
      info: [['How booking works', 'Add the services you want, pick a barber and a time. We hold your chair for 10 minutes.'], ['Changing a booking', 'Move or cancel for free up to 2 hours before.'], ['Payment', 'Pay in the shop after your cut.']],
      about: { title: 'A proper barbershop.', lede: 'KLIP & CO. is three chairs, three barbers and an espresso machine.', art: 0,
        body: ['We opened KLIP with one rule: nobody waits. Book your time, and your chair is ready when you walk in.', 'Our barbers trained in Istanbul and London, and every cut includes a wash, a hot towel and a proper style.', 'Bring your kids, bring your friends. On Thursdays we stay open until midnight.'],
        nums: [['3', 'chairs'], ['12', 'years cutting'], ['0', 'minutes waiting']],
        values: [['On time', 'Late on our side means a free beard trim.'], ['Clean', 'Tools sterilised after every client.'], ['Honest', 'Prices on the wall and on the site.']] },
      contact: { title: 'Drop by the shop.', lede: 'Walk ins when a chair is free. Bookings always first.', address: AMMAN('Shmeisani, Al Thaqafa Street'), hours: H7('10:00 to 22:00', '14:00 to 22:00', ['Thursday', 'until midnight']), reach: ['Phone and WhatsApp on the real site', 'chair@klip.example'], topics: ['A booking', 'Groom package', 'Products'] },
      faq: [['Can I choose my barber?', 'Yes, pick one at checkout or choose any barber for the first free chair.'], ['Do you cut curly hair?', 'Yes, all three barbers are trained in curly and textured hair.'], ['Do you do home visits?', 'For grooms and groups, yes. Message us.']]
    },

    clara: {
      tone: 'light', unit: 'treatments', unitOne: 'treatment', labels: { shop: 'Treatments', add: 'Add to visit', bag: 'Visit', checkout: 'Book visit', place: 'Confirm visit' }, cta: ['Book a visit', '#/shop'], homeEye: 'Treatments', homeTitle: 'Clear prices before you sit down.',
      shopTitle: 'Treatments', shopLede: 'Every price is shown up front. Your first check up includes an x-ray and a written plan.', browse: 'See treatments',
      cats: ['Check ups', 'Whitening', 'Aligners', 'Care at home'],
      fields: [['Dentist', 'select', ['Any dentist', 'Dr. Lina', 'Dr. Yazan', 'Dr. Rania']], ['Day', 'date'], ['Time', 'time'], ['Insurance', 'select', ['No insurance', 'I have insurance']]], coTitle: 'Your visit.', pay: ['Pay at the clinic', 'CliQ transfer', 'Insurance'],
      notesHint: 'Pain, sensitivity, anything we should know', doneEye: 'Visit requested', doneText: 'On the real site the clinic confirms your visit by WhatsApp within the hour.',
      items: [
        I('checkup', 'Check Up and X-ray', 25, 'Check ups', 'Full exam, digital x-ray and a written plan. 30 minutes.', { tag: 'Start here', art: 'glyph', c: '#d9f1f6', c2: '#0f9bb5', t: 'tooth', specs: [['Time', '30 min'], ['Includes', 'Digital x-ray'], ['You get', 'Written plan']] }),
        I('clean', 'Cleaning and Polish', 35, 'Check ups', 'Scale, polish and fluoride. Leaves you with that smooth feeling. 45 minutes.', { art: 'glyph', c: '#e6f6ef', c2: '#0f9bb5', t: 'spark' }),
        I('kids', 'Kids Visit', 20, 'Check ups', 'A gentle first visit with stickers and a tooth tour.', { art: 'glyph', c: '#fff1d9', c2: '#0f9bb5', t: 'star' }),
        I('whiten', 'Whitening in Clinic', 180, 'Whitening', 'Up to six shades lighter in one 90 minute visit.', { tag: 'Popular', art: 'glyph', c: '#0f9bb5', c2: '#ffffff', t: 'spark', specs: [['Time', '90 min'], ['Result', 'Up to 6 shades'], ['Lasts', '1 to 3 years']] }),
        I('whiten-home', 'Whitening Trays', 120, 'Whitening', 'Custom trays and gel for two weeks at home.', { art: 'glyph', c: '#d9f1f6', c2: '#0f2b3a', t: 'tooth' }),
        I('aligners', 'Clear Aligners', 1450, 'Aligners', 'Invisible aligners with a 3D preview of your new smile before you start.', { from: true, art: 'glyph', c: '#0f2b3a', c2: '#d9f1f6', t: 'brace', specs: [['Time', '6 to 18 months'], ['Visits', 'Every 8 weeks'], ['Includes', 'Retainers']] }),
        I('consult', 'Aligner Consultation', 0, 'Aligners', 'Scan and 3D preview. Free, no obligation.', { tag: 'Free', art: 'glyph', c: '#d9f1f6', c2: '#0f9bb5', t: 'shield' }),
        I('brush', 'Sonic Brush', 45, 'Care at home', 'The brush we recommend, with two heads.', { art: 'tube', c: '#ffffff', c2: '#0f9bb5', t: 'CLARA' }),
        I('floss', 'Floss Kit', 6, 'Care at home', 'Water floss tips and mint floss.', { art: 'jar', c: '#d9f1f6', c2: '#0f2b3a', t: 'FLOSS' })
      ].map((x) => Object.assign(x, { opts: null })),
      perks: [['Prices up front', 'No surprises on the bill.'], ['Same day pain visits', 'Call before noon.'], ['Insurance accepted', 'Most providers in Jordan.'], ['Instalments', 'For aligners and implants.']],
      info: [['Before your visit', 'Bring any old x-rays and your insurance card. Arrive 10 minutes early for the first visit.'], ['Insurance', 'We work with most insurance providers in Jordan and handle the claim for you.'], ['Changing a visit', 'Move or cancel for free up to 24 hours before.']],
      about: { title: 'Dentistry without the dread.', lede: 'CLARA DENTAL is a clinic built around one idea: you should know exactly what is happening and what it costs.', art: 0,
        body: ['Every visit starts with a screen on the wall showing your x-ray, explained in plain words. You decide what happens next.', 'Our prices are on this site. If a treatment plan changes, we tell you before we start, not after.', 'The clinic is quiet, bright and on time. Blankets, headphones and a ceiling screen if you want to watch something.'],
        nums: [['4', 'dentists'], ['15', 'minutes average wait'], ['4.9', 'patient rating']],
        values: [['Explained', 'You see the x-ray and the plan before anything starts.'], ['Fair prices', 'Shown up front, here and in the clinic.'], ['Gentle', 'Numbing gel before every injection, and breaks when you ask.']] },
      contact: { title: 'Visit the clinic.', lede: 'Pain today? Call before noon and we see you the same day.', address: AMMAN('Medical City Street, Clinic Tower 3, floor 4'), hours: H7('09:00 to 20:00', 'Closed', ['Emergencies', 'by phone, every day']), reach: ['Phone and WhatsApp on the real site', 'care@clara.example'], topics: ['Booking', 'Pain or emergency', 'Insurance', 'Aligners'] },
      faq: [['Does whitening hurt?', 'Some people feel sensitivity for a day. We use a gel that reduces it.'], ['How long do aligners take?', 'Most cases take 6 to 18 months. The 3D preview shows your timeline.'], ['Do you see children?', 'Yes, from age three.']]
    },

    iron: {
      tone: 'dark', unit: 'items', unitOne: 'item', labels: { shop: 'Join', add: 'Add', bag: 'Cart' }, cta: ['Join IRONHOUSE', '#/shop'], homeEye: 'Join the house', homeTitle: 'No contracts. Just lifting.',
      shopTitle: 'Memberships and gear', shopLede: 'Monthly memberships with no contract, class packs and the gear we lift in.',
      nav: [['Join', '#/shop'], ['Classes', '#/shop/classes'], ['About', '#/about'], ['Contact', '#/contact']],
      cats: ['Memberships', 'Classes', 'Coaching', 'Gear'],
      fields: [['Start date', 'date'], ['Experience', 'select', ['New to lifting', 'Some experience', 'Competitive']]], pay: ['Pay at the front desk', 'CliQ transfer'], coTitle: 'Welcome to the house.',
      items: [
        I('open', 'Open Gym', 35, 'Memberships', 'Full access, 5 am to midnight. No contract, cancel any month.', { per: 'a month', tag: 'Most popular', art: 'card', c: '#ffd400', c2: '#101010', t: 'OPEN GYM', opts: ['Length', [['Monthly', 0], ['3 months', 65], ['12 months', 265]], 0], specs: [['Access', '5 am to midnight'], ['Contract', 'None'], ['Includes', 'Induction session']] }),
        I('plus', 'House Plus', 55, 'Memberships', 'Open gym plus every class on the timetable.', { per: 'a month', art: 'card', c: '#f4f4f0', c2: '#101010', t: 'HOUSE PLUS', opts: ['Length', [['Monthly', 0], ['3 months', 105], ['12 months', 425]], 0] }),
        I('student', 'Student', 25, 'Memberships', 'Open gym with a valid student card.', { per: 'a month', art: 'card', c: '#2b2b2b', c2: '#ffd400', t: 'STUDENT', opts: null }),
        I('class-10', 'Class Pack x10', 40, 'Classes', 'Ten classes: strength, conditioning or mobility. Valid 3 months.', { art: 'ticket', c: '#ffd400', c2: '#101010', t: 'X10', opts: null }),
        I('drop-in', 'Drop In', 6, 'Classes', 'One class or one open gym visit.', { art: 'ticket', c: '#f4f4f0', c2: '#101010', t: 'DAY', opts: null }),
        I('pt-5', 'Coaching x5', 120, 'Coaching', 'Five one to one sessions with a programme written for you.', { art: 'dumbbell', c: '#ffd400', c2: '#77776f', opts: ['Coach', ['Any coach', 'Hamza', 'Dina', 'Laith'], 0] }),
        I('tee', 'House Tee', 15, 'Gear', 'Heavy cotton, yellow print on the back.', { art: 'tee', c: '#101010', c2: '#ffd400', opts: ['Size', ['S', 'M', 'L', 'XL'], 1] }),
        I('belt', 'Lifting Belt', 38, 'Gear', '10 mm leather belt with a single prong.', { art: 'card', c: '#3b2a1c', c2: '#ffd400', t: 'BELT', opts: ['Size', ['S', 'M', 'L', 'XL'], 1] }),
        I('kb', 'Kettlebell 16 kg', 32, 'Gear', 'Cast iron, flat base, the one in the gym.', { art: 'kettle', c: '#1d1d1d', c2: '#ffd400', opts: null })
      ],
      perks: [['No contracts', 'Cancel any month, no fee.'], ['5 am to midnight', 'Seven days a week.'], ['Free induction', 'With every membership.'], ['Real coaches', 'Certified, on the floor all day.']],
      info: [['How joining works', 'Pay online or at the desk, come in for a free induction, get your key tag.'], ['Cancelling', 'Tell the desk before your renewal date. No fees, no questions.'], ['Freezing', 'Freeze your membership for up to 2 months a year for free.']],
      about: { title: 'Built for people who lift.', lede: 'IRONHOUSE is a strength gym. Platforms, racks and coaches who know what they are doing.', art: 0,
        body: ['We took out the mirrors and put in twelve platforms, eight racks and 6,000 kg of calibrated plates.', 'Every member starts with a free induction, so you know how to use everything safely from day one.', 'No contracts. If you leave, it should be because you want to, not because a contract ran out.'],
        nums: [['12', 'lifting platforms'], ['6,000 kg', 'of plates'], ['19', 'hours a day']],
        values: [['Strength first', 'Platforms and racks over machines.'], ['Coached', 'Certified coaches on the floor all day.'], ['Fair', 'No contracts, no joining fee.']] },
      contact: { title: 'Come and train.', lede: 'Your first visit is free. Bring shoes and water.', address: AMMAN('Al Rabiah, Ironhouse building'), hours: [['Every day', '05:00 to 00:00'], ['Front desk', '07:00 to 22:00']], reach: ['Phone and WhatsApp on the real site', 'desk@ironhouse.example'], topics: ['Membership', 'Coaching', 'Classes'] },
      faq: [['Is there a women only area?', 'Yes, a private floor with its own racks and changing room.'], ['Can I try before I join?', 'Your first visit is free.'], ['Do you have parking?', 'Free parking for members under the building.']]
    },

    lumen: {
      tone: 'dark', unit: 'items', unitOne: 'item', labels: { shop: 'Book & shop', add: 'Add', bag: 'Cart', checkout: 'Checkout' }, cta: ['Book a shoot', '#/shop'], homeEye: 'Work with me', homeTitle: 'Shoots, prints and albums.',
      shopTitle: 'Book and shop', shopLede: 'Book a shoot, or take a photograph home as a museum quality print.',
      nav: [['Shoots', '#/shop/shoots'], ['Prints', '#/shop/prints'], ['About', '#/about'], ['Contact', '#/contact']],
      cats: ['Shoots', 'Prints', 'Albums'],
      fields: [['Shoot date (for shoots)', 'date'], ['City', 'select', ['Amman', 'Dead Sea', 'Petra', 'Wadi Rum', 'Aqaba', 'Other']]], coTitle: 'Almost there.',
      items: [
        I('portrait', 'Portrait Session', 120, 'Shoots', 'One hour, one location, 25 edited photographs in a week.', { tag: 'Popular', art: 'camera', c: '#2a2a2d', c2: '#f2f0ec', opts: null, specs: [['Time', '1 hour'], ['Photos', '25 edited'], ['Delivery', '7 days']] }),
        I('brand', 'Brand Shoot', 380, 'Shoots', 'Half a day for your product or team, 60 edited photographs, usage rights included.', { art: 'camera', c: '#f2f0ec', c2: '#0c0c0d', opts: null, specs: [['Time', '4 hours'], ['Photos', '60 edited'], ['Rights', 'Commercial use']] }),
        I('wedding', 'Wedding Day', 1200, 'Shoots', 'Ten hours, two photographers, 500 photographs and a printed album.', { from: true, art: 'book', c: '#f2f0ec', c2: '#77757a', opts: null }),
        I('rum', 'Wadi Rum, Dusk', 85, 'Prints', 'Red sand under the last light. Archival pigment on cotton paper.', { tag: 'Edition of 30', art: 'frame', c: '#f2b26b', c2: '#7a2e1a', c3: '#2b1209', opts: ['Size', [['30 × 40 cm', 0], ['50 × 70 cm', 55], ['70 × 100 cm', 125]], 0] }),
        I('deadsea', 'Dead Sea, Salt', 85, 'Prints', 'White salt and blue water, flat as glass.', { art: 'frame', c: '#cfe3ea', c2: '#8fb3c2', c3: '#f2f0ec', opts: ['Size', [['30 × 40 cm', 0], ['50 × 70 cm', 55], ['70 × 100 cm', 125]], 0] }),
        I('amman', 'Amman, Night', 85, 'Prints', 'The hills of the old city, lit window by window.', { art: 'frame', c: '#1a2340', c2: '#3c3a5a', c3: '#0c0c0d', opts: ['Size', [['30 × 40 cm', 0], ['50 × 70 cm', 55], ['70 × 100 cm', 125]], 0] }),
        I('petra', 'Petra, Morning', 95, 'Prints', 'The Treasury before the crowds, in soft blue light.', { art: 'frame', c: '#e6b08a', c2: '#b4553a', c3: '#5a2416', opts: ['Size', [['30 × 40 cm', 0], ['50 × 70 cm', 55], ['70 × 100 cm', 125]], 0] }),
        I('album', 'Layflat Album', 140, 'Albums', '40 pages of your photographs, linen cover, made by hand.', { art: 'book', c: '#3a3a3e', c2: '#f2f0ec', opts: ['Cover', ['Black linen', 'Sand linen', 'Leather'], 0] })
      ],
      perks: [['Archival prints', 'Pigment ink, cotton paper, 100 years.'], ['Framing available', 'Oak or black, ask in the notes.'], ['Free delivery', 'On prints in Jordan.'], ['Deposit 30%', 'Holds your shoot date.']],
      info: [['Shoots', 'A 30% deposit holds your date. We plan the shoot together by call a week before.'], ['Prints', 'Printed to order on cotton rag paper with archival pigment inks, signed and numbered.'], ['Delivery', 'Free in Jordan, rolled in a tube or flat with a frame.']],
      fee: 0, free: 0, feeLabel: 'Delivery',
      about: { title: 'Light, waited for.', lede: 'LUMEN is the studio of a photographer who spends more time waiting for light than taking photographs.', art: 3,
        body: ['I photograph people, places and products across Jordan. The method is the same for each: arrive early, look for the light, and wait.', 'Every print in the shop is made in small numbered editions, on cotton paper that will outlive all of us.', 'For shoots, we plan together. You get a short call, a mood board and a shot list before the day.'],
        nums: [['11', 'years shooting'], ['300+', 'weddings and brands'], ['30', 'prints per edition']],
        values: [['Natural light', 'Shot in real light, at the right hour.'], ['Honest edit', 'Colour that looks like the day felt.'], ['Made to last', 'Archival prints and handmade albums.']] },
      contact: { title: 'Let’s plan a shoot.', lede: 'Tell me the date, the place and the mood. I reply within a day.', address: AMMAN('Jabal Al Lweibdeh, studio by appointment'), hours: H7('By appointment', 'By appointment'), reach: ['Phone and WhatsApp on the real site', 'studio@lumen.example'], topics: ['Portrait', 'Wedding', 'Brand', 'Prints'] },
      faq: [['Do you travel?', 'Across Jordan at no extra cost, abroad with travel covered.'], ['When do I get my photos?', 'Portraits in 7 days, weddings in 6 weeks with a preview in 72 hours.'], ['Can I order a print framed?', 'Yes, in oak or black. Ask in the notes at checkout.']]
    },

    nexa: {
      tone: 'dark', unit: 'plans', unitOne: 'plan', labels: { shop: 'Pricing', add: 'Choose plan', bag: 'Cart', checkout: 'Start', place: 'Start my trial' }, cta: ['Start free', '#/shop'], homeEye: 'Pricing', homeTitle: 'Ship today. Pay as you grow.',
      shopTitle: 'Pricing', shopLede: 'Every plan starts with a 14 day free trial. No card needed to start.', browse: 'See pricing',
      nav: [['Pricing', '#/shop'], ['About', '#/about'], ['Contact', '#/contact']],
      cats: ['Plans', 'Add ons'],
      fields: [['Work email', 'email'], ['Company', 'text'], ['Team size', 'select', ['Just me', '2 to 10', '11 to 50', '51 or more']]], pay: ['Invoice after the trial', 'Card after the trial'], coTitle: 'Start your trial.', coDetails: 'Your account', fee: null,
      doneEye: 'Trial ready', doneTitle: 'You are in.', doneText: 'On the real product your workspace opens now and the first deploy takes under a minute.',
      items: [
        I('hobby', 'Hobby', 0, 'Plans', 'One project, preview links, a free subdomain. For side projects.', { per: 'forever', art: 'tier', c: '#38e1c8', c2: '#dfe9ff', t: 1, opts: null, specs: [['Projects', '1'], ['Bandwidth', '50 GB'], ['Team', '1 seat'], ['Support', 'Community']] }),
        I('pro', 'Pro', 19, 'Plans', 'Unlimited projects, custom domains, analytics and instant rollbacks.', { per: 'a month per seat', tag: 'Most popular', art: 'tier', c: '#38e1c8', c2: '#dfe9ff', t: 2, opts: ['Billing', [['Monthly', 0], ['Yearly, save 20%', -4]], 0], specs: [['Projects', 'Unlimited'], ['Bandwidth', '1 TB'], ['Team', 'Up to 10'], ['Support', 'Email, 24 h']] }),
        I('scale', 'Scale', 79, 'Plans', 'Everything in Pro, plus SSO, audit logs and a 99.99% uptime promise.', { per: 'a month per seat', art: 'tier', c: '#38e1c8', c2: '#dfe9ff', t: 3, opts: ['Billing', [['Monthly', 0], ['Yearly, save 20%', -16]], 0], specs: [['Projects', 'Unlimited'], ['Bandwidth', '5 TB'], ['Uptime', '99.99%'], ['Support', 'Chat, 1 h']] }),
        I('db', 'Managed Database', 12, 'Add ons', 'Postgres with daily backups, in the region closest to your users.', { per: 'a month', art: 'glyph', c: '#13233d', c2: '#38e1c8', t: 'chart', opts: null }),
        I('edge', 'Edge Functions', 9, 'Add ons', 'Run code in 30 regions, within 50 ms of every user.', { per: 'a month', art: 'glyph', c: '#13233d', c2: '#38e1c8', t: 'bolt', opts: null }),
        I('alerts', 'Uptime Alerts', 5, 'Add ons', 'Checks every 30 seconds, alerts by email, SMS and Slack.', { per: 'a month', art: 'glyph', c: '#13233d', c2: '#38e1c8', t: 'bell', opts: null }),
        I('support', 'Priority Support', 49, 'Add ons', 'A named engineer and a 15 minute response time.', { per: 'a month', art: 'glyph', c: '#13233d', c2: '#38e1c8', t: 'code', opts: null })
      ],
      perks: [['14 day free trial', 'No card to start.'], ['Cancel any time', 'Export everything in one click.'], ['99.99% uptime', 'On the Scale plan.'], ['Humans on support', 'Engineers, not scripts.']],
      info: [['Trial', 'Every paid plan starts with 14 days free. We remind you 3 days before it ends.'], ['Billing', 'Monthly or yearly, by card or invoice. Change plan any time and we prorate.'], ['Your data', 'Export your projects and database in one click, any time.']],
      about: { title: 'Deploy should be boring.', lede: 'NEXA is a hosting platform for teams who would rather build than babysit servers.', art: 2,
        body: ['We started NEXA after one too many late nights fixing a deploy. The goal is simple: push your code, and it is live, everywhere, in under a minute.', 'Every deploy gets its own preview link. Every change can be rolled back in one click. Every request is served from the edge closest to your user.', 'We are a small team of engineers, and the people who answer support are the people who build the product.'],
        nums: [['42 s', 'average deploy'], ['30', 'edge regions'], ['99.99%', 'uptime last year']],
        values: [['Fast by default', 'Global edge network on every plan.'], ['Safe to ship', 'Previews and instant rollbacks.'], ['No lock in', 'Export everything, any time.']],
        steps: [['Connect', 'Link your Git repository.'], ['Push', 'Every push builds and deploys.'], ['Preview', 'Share a link for every change.'], ['Ship', 'Promote to production in one click.']] },
      contact: { title: 'Talk to an engineer.', lede: 'Questions about plans, migration or security. A real engineer answers.', address: ['Remote first team', 'Office: King Hussein Business Park, Amman'], hours: [['Support', '24 hours, every day'], ['Sales', 'Sunday to Thursday, 9 to 6']], reach: ['sales@nexa.example', 'status.nexa.example'], topics: ['Sales', 'Migration help', 'Security', 'Billing'] },
      faq: [['Can I move from another host?', 'Yes. Our team migrates your first project for free.'], ['Where is my data stored?', 'In the region you choose: Europe, the Gulf or the US.'], ['Is there a discount for startups?', 'Yes, one year of Pro free for startups under two years old.']]
    },

    solace: {
      tone: 'dark', unit: 'rooms', unitOne: 'room', labels: { shop: 'Rooms', add: 'Add to stay', bag: 'Stay', checkout: 'Book stay', place: 'Confirm booking' }, cta: ['Book a stay', '#/shop'], homeEye: 'Rooms and suites', homeTitle: 'Twelve rooms. Every one with a view.',
      shopTitle: 'Rooms and experiences', shopLede: 'Prices are per night with breakfast. Add experiences to your stay.', browse: 'See rooms',
      cats: ['Rooms', 'Suites', 'Experiences'],
      fields: [['Check in', 'date'], ['Check out', 'date'], ['Guests', 'select', ['1', '2', '3', '4']]], pay: ['Pay at the hotel', 'CliQ deposit'], coTitle: 'Your stay.', fee: null,
      doneEye: 'Stay requested', doneText: 'On the real site the hotel confirms your dates by email and WhatsApp within the hour.',
      items: [
        I('garden', 'Garden Room', 140, 'Rooms', 'Queen bed and a private patio onto the olive garden.', { per: 'a night', art: 'room', c: '#f2b26b', c2: '#5a6b3a', c3: '#efe7da', opts: ['Nights', [['1 night', 0], ['2 nights', 140], ['3 nights', 280]], 0], specs: [['Size', '28 m²'], ['Bed', 'Queen'], ['View', 'Garden'], ['Breakfast', 'Included']] }),
        I('valley', 'Valley Room', 170, 'Rooms', 'King bed and a balcony over the valley. Sunset from bed.', { per: 'a night', tag: 'Favourite', art: 'room', c: '#f2b26b', c2: '#c0623a', c3: '#efe7da', opts: ['Nights', [['1 night', 0], ['2 nights', 170], ['3 nights', 340]], 0], specs: [['Size', '32 m²'], ['Bed', 'King'], ['View', 'Valley'], ['Breakfast', 'Included']] }),
        I('loft', 'Loft Room', 160, 'Rooms', 'Sleeping loft under the stone arch, reading nook below.', { per: 'a night', art: 'room', c: '#9ab8d8', c2: '#2a3b5c', c3: '#efe7da', opts: ['Nights', [['1 night', 0], ['2 nights', 160], ['3 nights', 320]], 0] }),
        I('suite', 'Sky Suite', 290, 'Suites', 'Top floor, private terrace with a hot tub and the whole sky.', { per: 'a night', tag: 'Two left', art: 'room', c: '#1a2340', c2: '#f2b26b', c3: '#e6dccb', opts: ['Nights', [['1 night', 0], ['2 nights', 290], ['3 nights', 580]], 0], specs: [['Size', '64 m²'], ['Bed', 'King'], ['Terrace', 'Hot tub'], ['Breakfast', 'In the suite']] }),
        I('family', 'Family Suite', 240, 'Suites', 'Two bedrooms, a kitchen and a garden for four.', { per: 'a night', art: 'room', c: '#f6d6a8', c2: '#5a6b3a', c3: '#efe7da', opts: ['Nights', [['1 night', 0], ['2 nights', 240], ['3 nights', 480]], 0] }),
        I('dinner', 'Rooftop Dinner', 55, 'Experiences', 'Five courses on the roof at sunset, for one.', { art: 'glass', c: '#c0623a', c2: '#f2b26b', opts: null }),
        I('spa', 'Hammam and Massage', 65, 'Experiences', 'Ninety minutes: hammam, scrub and a full massage.', { art: 'glyph', c: '#2a3b5c', c2: '#f2b26b', t: 'spa', opts: null }),
        I('transfer', 'Airport Transfer', 35, 'Experiences', 'Pick up from Queen Alia airport, cold towel and water.', { art: 'glyph', c: '#1a2340', c2: '#fbf3e4', t: 'plane', opts: null })
      ],
      perks: [['Best price here', 'Lower than any booking site.'], ['Free cancellation', 'Up to 48 hours before.'], ['Breakfast included', 'On the terrace, until 11.'], ['Late check out', 'Until 2 pm when you book here.']],
      info: [['Included', 'Breakfast, Wi-Fi, parking, the pool and afternoon tea on the terrace.'], ['Cancellation', 'Free up to 48 hours before arrival. After that, the first night is charged.'], ['Check in and out', 'Check in from 3 pm, check out until 12, or 2 pm when you book here.']],
      about: { title: 'A hotel the size of a house.', lede: 'SOLACE is twelve rooms in an old stone house above the valley, restored over four years.', art: 3,
        body: ['The house was built in 1936. We kept the stone, the arches and the olive trees, and added a pool, a kitchen and twelve rooms with a view.', 'With twelve rooms, we know every guest by name. Breakfast is cooked to order, and tea is on the terrace every afternoon.', 'At night, the lights on the terrace go down so you can see the stars from your bed.'],
        nums: [['12', 'rooms and suites'], ['1936', 'stone house'], ['9.6', 'guest rating']],
        values: [['Small on purpose', 'Twelve rooms, never more.'], ['Slow mornings', 'Breakfast until 11, cooked to order.'], ['Local', 'Food and staff from the village.']] },
      contact: { title: 'Plan your stay.', lede: 'Dates, special requests or a whole house booking. We reply within the hour.', address: ['Salt Road, above the valley', 'Al Salt, Jordan'], hours: [['Reception', '24 hours'], ['Restaurant', '07:00 to 23:00']], reach: ['Phone and WhatsApp on the real site', 'stay@solace.example'], topics: ['A booking', 'A wedding or event', 'Something else'] },
      faq: [['Can we book the whole house?', 'Yes, all twelve rooms for weddings and retreats.'], ['Are children welcome?', 'Yes, in the Family Suite and Garden Rooms.'], ['Is there parking?', 'Free parking inside the gate.']]
    }
  };
})();
