const db = require('./admin/database');

const galleryData = [
    { src: "./uploads/aminul10.webp", alt: "জনসভায় আমিনুল হক", language: "bn" },
    { src: "./uploads/aminul9.webp", alt: "মানুষের সাথে কথা বলছেন", language: "bn" },
];

const endorsementsData = [
    { name: "বেগম খালেদা জিয়া (চেয়ারপার্সন, বিএনপি)", quote: "আমিনুল হক দলের একজন নিবেদিতপ্রাণ নেতা। আমি তার সাফল্য কামনা করি।", image: "./uploads/khaleda_zia.webp", language: "bn" },
    { name: "তারেক রহমান (ভারপ্রাপ্ত চেয়ারম্যান, বিএনপি)", quote: "আমিনুল হকের মতো তরুণ নেতারাই পারবেন দেশের গণতান্ত্রিক আন্দোলনে নেতৃত্ব দিতে।", image: "./uploads/tarek_zia.webp", language: "bn" },
];

galleryData.forEach(item => {
    db.run('INSERT INTO gallery (src, alt, language) VALUES (?, ?, ?)', [item.src, item.alt, item.language]);
});

endorsementsData.forEach(item => {
    db.run('INSERT INTO endorsements (name, quote, image, language) VALUES (?, ?, ?, ?)', [item.name, item.quote, item.image, item.language]);
});

console.log('Sample data inserted.');
