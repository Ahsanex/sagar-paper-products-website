const catalogue = [
  { name: 'Premium Convent Notebook', size: 'Approx. 24 × 18 cm', gsm: 60, codes: [[60,54],[104,96],[120,120],[172,172],[200,152],[240,200]] },
  { name: 'Long Register', image: 'LOng register.jpeg', gsm: 64, codes: [[60,52],[144,92],[180,144],[240,192],[320,236]] },
  { name: 'A4 Premium Register', size: '21.25 × 29.95 cm', gsm: 70, codes: [[160,96],[200,130],[240,184],[280,224],[320,260],[400,340]] },
  { name: 'A4 Spiral Register', image: 'spiral registyer.jpeg', size: '21.25 × 29.95 cm', gsm: 70, ruling: true, codes: [[200,132],[280,196],[320,244],[400,340]] },
  { name: 'Padhaaku Semi Rough Register', image: 'WhatsApp Image 2026-12-28 at 4.39.18 PM.jpeg', size: '21 × 29 cm', gsm: 54, codes: [[200,92],[300,148],[400,224],[500,344],[600,430]] },
  { name: 'Lab Manual', image: 'lab manual.jpeg', subject: true, codes: [[null,80],[null,132]] },
  { name: 'Graph Copy · Convent Size', image: 'convent notebook size graph copy.jpeg', customPages: true, codes: [] },
  { name: 'Graph Copy · A4', image: 'graph copy .jpeg', customPages: true, codes: [] }
];
const category = document.querySelector('#order-category');
const pages = document.querySelector('#order-pages');
const subjectLabel = document.querySelector('#subject-label');
const rulingLabel = document.querySelector('#ruling-label');
const cardsContainer = document.querySelector('#cards');
cardsContainer.replaceChildren();
function optionLabel(pair) {
  return pair[0] === null ? `${pair[1]} pages` : `Code ${pair[0]} · ${pair[1]} pages`;
}
function updatePages() {
  pages.replaceChildren(new Option('Choose pages', ''));
  const product = catalogue[Number(category.value)];
  const chosen = category.value !== '' && product;
  subjectLabel.hidden = !chosen || !product.subject;
  rulingLabel.hidden = !chosen || !product.ruling;
  document.querySelector('#custom-pages-label').hidden = !chosen || !product.customPages;
  pages.parentElement.hidden = !!(chosen && product.customPages);
  if (chosen) product.codes.forEach((pair, i) => pages.add(new Option(optionLabel(pair), String(i))));
}
catalogue.forEach((product, index) => {
  category.add(new Option(product.name, String(index)));
  const card = document.createElement('article');
  card.className = 'catalog-card';
  if (product.image) {
    const photo = document.createElement('img');
    photo.className = 'catalog-photo';
    photo.src = 'assets/' + encodeURIComponent(product.image);
    photo.alt = product.name;
    photo.loading = 'lazy';
    card.append(photo);
  }
  const title = document.createElement('h3');
  title.textContent = product.name;
  card.append(title);
  const specs = document.createElement('p');
  specs.className = 'catalog-specs';
  specs.textContent = [product.size, product.gsm && `${product.gsm} GSM`, product.subject && 'Physics, Chemistry, Biology, Computer, Science'].filter(Boolean).join(' · ') || 'Available in multiple codes';
  card.append(specs);
  if (product.ruling) {
    const note = document.createElement('p');
    note.className = 'catalog-specs';
    note.textContent = 'Single line, double rule, ruled on both sides and unruled options';
    card.append(note);
  }
  const list = document.createElement('div');
  list.className = 'catalog-codes';
  if (product.customPages) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Enquire about this size ↗';
    button.addEventListener('click', () => {
      category.value = String(index);
      updatePages();
      document.querySelector('#order').scrollIntoView({ behavior: 'smooth' });
    });
    list.append(button);
  }
  product.codes.forEach((pair, pageIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = optionLabel(pair) + '  ↗';
    button.addEventListener('click', () => {
      category.value = String(index);
      updatePages();
      pages.value = String(pageIndex);
      document.querySelector('#order').scrollIntoView({ behavior: 'smooth' });
      pages.focus({ preventScroll: true });
    });
    list.append(button);
  });
  card.append(list);
  cardsContainer.append(card);
});
category.addEventListener('change', updatePages);
updatePages();
window.getSelectedOrder = function () {
  if (category.value === '') return '';
  const product = catalogue[Number(category.value)];
  if (product.customPages) {
    const count = document.querySelector('#custom-pages').value;
    return `${product.name} · ${count ? count + ' pages requested' : 'Page count to confirm'} · Quantity: ${document.querySelector('#order-quantity').value}`;
  }
  if (pages.value === '') return '';
  const quantity = document.querySelector('#order-quantity').value;
  const details = [product.name, optionLabel(product.codes[Number(pages.value)]), `Quantity: ${quantity}`];
  if (product.subject) details.push(document.querySelector('#order-subject').value);
  if (product.ruling) details.push(document.querySelector('#order-ruling').value);
  return details.join(' · ');
};
