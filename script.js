// Juhuslik kohvi soovitus
const coffees = [
    { name: 'Espresso', description: 'Tugev ja intensiivne kohvi' },
    { name: 'Cappuccino', description: 'Pehme kohvi koos piimavahuga' },
    { name: 'Latte', description: 'Kremikas ja sujuv' },
    { name: 'Americano', description: 'Lihtne ja efektsel' },
    { name: 'Macchiato', description: 'Espresso pisikese kohvi ja veikese vahtunud piimaga' },
    { name: 'Mocha', description: 'Kohvi ja šokolaadi segu' },
    { name: 'Flat White', description: 'Espresso ja sileda piimavahuga' },
    { name: 'Ristretto', description: 'Väga tugev espresso lühike shot' }
];

function randomCoffee() {
    const randomIndex = Math.floor(Math.random() * coffees.length);
    const selected = coffees[randomIndex];
    alert(`☕ Soovitav kohvi:\n\n${selected.name}\n${selected.description}\n\nNaudi maitseid!`);
}

// Vormi saatmine
function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.elements[0].value;
    const email = form.elements[1].value;
    const message = form.elements[2].value;
    
    console.log("Kohvi armastaja sõnum:", { name, email, message });
    alert(`Tänu, ${name}! Sinu sõnum on saadud. Pöördume sa juurde peagi! ☕`);
    form.reset();
}

// Sujuv keerimine navigatsioonile
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});