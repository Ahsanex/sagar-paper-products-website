const orderLines = [];
const orderList = document.querySelector('#order-list');
const basketStatus = document.querySelector('#basket-status');
function renderOrderList() {
  orderList.replaceChildren();
  orderLines.forEach((line, index) => {
    const item = document.createElement('li');
    item.append(document.createTextNode(line));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => {
      orderLines.splice(index, 1);
      renderOrderList();
    });
    item.append(remove);
    orderList.append(item);
  });
}
document.querySelector('#add-order').addEventListener('click', () => {
  const line = window.getSelectedOrder();
  const quantity = document.querySelector('#order-quantity');
  if (!line || !quantity.checkValidity() || !quantity.value) {
    basketStatus.textContent = 'Choose a category, pages and a valid quantity first.';
    return;
  }
  orderLines.push(line);
  renderOrderList();
  basketStatus.textContent = 'Added. Select another product or continue to WhatsApp.';
});
window.getOrderList = () => orderLines.length ? orderLines.join('\n') : window.getSelectedOrder();
