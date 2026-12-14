/* Sample restaurants for the concept (placeholder names and photos). */
(function () {
  var U = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 900) + '&q=70'; };
  window.SUFRA_IMG = U;
  window.SUFRA_DATA = [
    { id: 'olivo', name: 'Olivo Trattoria', cuisine: 'Italian', area: 'Old Town', rating: 4.8, reviews: 1284, price: '$$', img: '1555396273-367ea4eb4db5', dish: '1565299624946-b28f40a0ae38', tags: ['Terrace', 'Family friendly'], slots: ['19:00', '19:30', '20:15', '21:00'], badge: 'Guest favourite' },
    { id: 'sakura', name: 'Sakura Omakase', cuisine: 'Japanese', area: 'Marina', rating: 4.9, reviews: 846, price: '$$$$', img: '1578474846511-04ba529f0b88', dish: '1579584425555-c3ce17fd4351', tags: ['Chef’s counter', 'Fine dining'], slots: ['18:30', '20:00', '21:30'], badge: 'Michelin-style' },
    { id: 'saffron', name: 'Saffron House', cuisine: 'Indian', area: 'Downtown', rating: 4.7, reviews: 2031, price: '$$', img: '1590846406792-0adc7f938f1d', dish: '1563379091339-03b21ab4a4f8', tags: ['Vegetarian options', 'Halal'], slots: ['19:15', '19:45', '20:30', '21:15'], badge: 'Trending' },
    { id: 'ember', name: 'Ember Grill', cuisine: 'Steakhouse', area: 'Riverside', rating: 4.8, reviews: 977, price: '$$$', img: '1600565193348-f74bd3c7ccdf', dish: '1600891964092-4316c288032e', tags: ['Open kitchen', 'Private dining'], slots: ['19:00', '20:45', '21:30'], badge: 'New' },
    { id: 'layali', name: 'Layali Mezze', cuisine: 'Lebanese', area: 'Garden District', rating: 4.9, reviews: 1532, price: '$$', img: '1544148103-0773bf10d330', dish: '1424847651672-bf20a4b0982b', tags: ['Halal', 'Shisha terrace'], slots: ['18:45', '19:30', '20:00', '22:00'], badge: 'Guest favourite' },
    { id: 'jardin', name: 'Le Petit Jardin', cuisine: 'French', area: 'Old Town', rating: 4.6, reviews: 611, price: '$$$', img: '1550966871-3ed3cdb5ed0c', dish: '1414235077428-338989a2e8c0', tags: ['Romantic', 'Wine list'], slots: ['19:30', '20:00', '20:30'], badge: 'Date night' },
    { id: 'harbour', name: 'Harbour Brasserie', cuisine: 'Seafood', area: 'Marina', rating: 4.7, reviews: 1120, price: '$$$', img: '1587899897387-091ebd01a6b2', dish: '1482049016688-2d3e1b311543', tags: ['Sea view', 'Brunch'], slots: ['12:30', '19:00', '20:30'], badge: 'Sea view' },
    { id: 'rooftop', name: 'Nine Rooftop', cuisine: 'Mediterranean', area: 'Downtown', rating: 4.5, reviews: 734, price: '$$$', img: '1514933651103-005eec06c04b', dish: '1540189549336-e6e99c3679fe', tags: ['Rooftop', 'Live music'], slots: ['20:00', '21:00', '22:30'], badge: 'Rooftop' }
  ];
  window.SUFRA_CUISINES = [
    { n: 'Italian', img: '1513104890138-7c749659a591' }, { n: 'Japanese', img: '1579584425555-c3ce17fd4351' }, { n: 'Indian', img: '1601050690597-df0568f70950' },
    { n: 'Steakhouse', img: '1544025162-d76694265947' }, { n: 'Lebanese', img: '1529692236671-f1f6cf9683ba' }, { n: 'Healthy', img: '1546069901-ba9599a7e63c' },
    { n: 'Desserts', img: '1565958011703-44f9829ba187' }, { n: 'Brunch', img: '1504674900247-0877df9cc836' }
  ];
  window.SUFRA_ADDONS = [
    { id: 'cake', name: 'Celebration cake', note: 'Chocolate or vanilla, with candle & message', price: 28, img: '1565958011703-44f9829ba187' },
    { id: 'flowers', name: 'Flowers on the table', note: 'Seasonal bouquet waiting at your table', price: 35, img: '1550966871-3ed3cdb5ed0c' },
    { id: 'tasting', name: 'Chef’s tasting pre-order', note: '6 courses, skip the wait on arrival', price: 85, img: '1414235077428-338989a2e8c0' },
    { id: 'window', name: 'Window seat priority', note: 'We’ll do our best to seat you by the view', price: 10, img: '1587899897387-091ebd01a6b2' },
    { id: 'valet', name: 'Valet parking', note: 'Pre-paid, just hand over your keys', price: 15, img: '1514933651103-005eec06c04b' }
  ];
})();
