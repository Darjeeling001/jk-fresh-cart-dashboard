const sections = [
  ["Overview","▦"],["Orders","▤"],["Customers","♙"],
  ["Products","◫"],["Delivery","➜"],["Reports","▥"]
];
const orders = [
  {id:"JK-1048",name:"Priya Sharma",items:8,total:1240,status:"Delivered",day:23},
  {id:"JK-1047",name:"Arjun Kumar",items:5,total:865,status:"Out for delivery",day:23},
  {id:"JK-1046",name:"Meera Patel",items:12,total:2180,status:"Processing",day:23},
  {id:"JK-1045",name:"Rahul Nair",items:4,total:560,status:"Delivered",day:22},
  {id:"JK-1044",name:"Ananya Rao",items:7,total:1125,status:"Out for delivery",day:21},
  {id:"JK-1043",name:"Vikram Singh",items:3,total:425,status:"Cancelled",day:20},
  {id:"JK-1042",name:"Kavya Menon",items:9,total:1560,status:"Delivered",day:18},
  {id:"JK-1041",name:"Aditya Das",items:6,total:980,status:"Processing",day:14}
];
const products = [
  {name:"Tomatoes",category:"Vegetables",unit:"1 kg",price:45,stock:64},
  {name:"Ponni rice",category:"Grains",unit:"5 kg",price:340,stock:38},
  {name:"Fresh milk",category:"Daily needs",unit:"500 ml",price:32,stock:8},
  {name:"Farm eggs",category:"Daily needs",unit:"6 pieces",price:54,stock:42},
  {name:"Sunflower oil",category:"Cooking oil",unit:"1 litre",price:145,stock:6},
  {name:"Bananas",category:"Fruits",unit:"1 dozen",price:60,stock:28},
  {name:"Toor dal",category:"Groceries",unit:"1 kg",price:160,stock:0}
];
const content = document.getElementById("content");
const money = amount => "₹" + amount.toLocaleString("en-IN");
const pill = status => '<span class="pill ' + ({Processing:"processing","Out for delivery":"transit",Cancelled:"cancelled"}[status] || "") + '">' + status + '</span>';
let current = "Overview";
let period = "week";
const selectedOrders = () => orders.filter(order => order.day >= (period === "today" ? 23 : period === "week" ? 17 : 1));
const dateFilter = () => '<select id="period" aria-label="Date range"><option value="today">Today</option><option value="week">Last 7 days</option><option value="month">December 2026</option></select>';
const heading = (title,subtitle,actions="") => '<div class="heading"><div><div class="eyebrow">STORE OPERATIONS</div><h1>' + title + '</h1><p>' + subtitle + '</p></div>' + actions + '</div>';
const metric = (label,value,icon,caption) => '<div class="card metric"><div class="metric-top">' + label + '<span class="metric-icon">' + icon + '</span></div><strong>' + value + '</strong><small>' + caption + '</small></div>';
function showDetails(order) {
  document.getElementById("detail-content").innerHTML = '<div class="eyebrow">SAMPLE ORDER</div><h2>' + order.id + '</h2><p>' + order.name + '</p><p>' + pill(order.status) + '</p><hr><p>Order date · Dec ' + order.day + ', 2026</p><p>Items · ' + order.items + '</p><h2>Total · ' + money(order.total) + '</h2>';
  document.getElementById("details").showModal();
}
function orderTable(list) {
  return '<div class="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
    (list.map(order => '<tr><td><button class="link-button" data-order="' + order.id + '">' + order.id + '</button></td><td>' + order.name + '</td><td>' + order.items + '</td><td>' + money(order.total) + '</td><td>' + pill(order.status) + '</td></tr>').join("") || '<tr><td colspan="5" class="empty">No matching orders</td></tr>') + '</tbody></table></div>';
}
function chart() {
  const values = period === "today" ? [30,42,36,55,48,64,59] : period === "week" ? [28,40,34,53,44,64,76] : [38,29,48,40,62,51,75];
  const points = values.map((value,index) => [45 + index * 55, 155 - value * 1.55]);
  const line = points.map(point => point.join(",")).join(" ");
  return '<svg class="chart" viewBox="0 0 400 190" preserveAspectRatio="none" role="img" aria-label="Illustrative sales trend"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#3a9e68" stop-opacity=".28"/><stop offset="1" stop-color="#3a9e68" stop-opacity=".02"/></linearGradient></defs>' +
    [35,75,115,155].map(y => '<path d="M35 ' + y + ' H385" stroke="#dfe8df" stroke-dasharray="4 4"/>').join("") +
    '<polygon points="45,155 ' + line + ' 375,155" fill="url(#fill)"/><polyline points="' + line + '" fill="none" stroke="#16764d" stroke-width="3" stroke-linejoin="round"/>' +
    points.map(point => '<circle cx="' + point[0] + '" cy="' + point[1] + '" r="3" fill="#16764d"/>').join("") +
    ['1','2','3','4','5','6','7'].map((label,index) => '<text x="' + (45 + index * 55) + '" y="177" text-anchor="middle">' + (period === "today" ? label + "h" : period === "week" ? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][index] : "W" + label) + '</text>').join("") + '</svg>';
}
function overview() {
  const list = selectedOrders();
  const revenue = list.filter(order => order.status !== "Cancelled").reduce((sum,order) => sum + order.total,0);
  const delivered = list.filter(order => order.status === "Delivered").length;
  const low = products.filter(product => product.stock < 10).length;
  return heading("Store overview","A fresh look at your grocery operations.",dateFilter()) +
    '<div class="metrics">' + metric("Sales",money(revenue),"₹","Sample sales") + metric("Orders",list.length,"▤","In selected period") + metric("Delivered",delivered,"➜","Completed orders") + metric("Low stock",low,"◫","Products below 10 units") + '</div>' +
    '<div class="charts"><section class="card panel"><div class="panel-head"><div><h2>Sales trend</h2><p>Illustrative daily activity</p></div><span class="pill">Demo</span></div>' + chart() + '</section>' +
    '<section class="card panel"><h2>Order status</h2><p>Selected period</p>' +
    ["Delivered","Out for delivery","Processing","Cancelled"].map(status => {
      const count = list.filter(order => order.status === status).length;
      return '<div class="status-row"><span>' + status + '</span><strong>' + count + '</strong></div><div class="track"><i style="width:' + (list.length ? count/list.length*100 : 0) + '%"></i></div>';
    }).join("") + '</section></div><section class="card panel"><div class="panel-head"><h2>Recent orders</h2><button class="button" data-section="Orders">View all orders →</button></div>' + orderTable(list.slice(0,5)) + '</section>';
}
function ordersView() {
  return heading("Orders","Browse and review sample customer orders.",dateFilter()) +
    '<section class="card panel"><div class="toolbar"><input id="search" placeholder="Search orders or customers" aria-label="Search orders"><select id="status" aria-label="Order status"><option value="">All statuses</option>' +
    ["Delivered","Out for delivery","Processing","Cancelled"].map(status => '<option>' + status + '</option>').join("") +
    '</select></div><div id="results">' + orderTable(selectedOrders()) + '</div></section>';
}
function productsView() {
  return heading("Products & inventory","Review sample products and adjust demo stock.") +
    '<section class="card panel"><div class="toolbar"><input id="search" placeholder="Search products" aria-label="Search products"></div><div class="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Unit</th><th>Price</th><th>Stock</th></tr></thead><tbody id="product-rows">' +
    products.map((product,index) => '<tr data-name="' + product.name.toLowerCase() + '"><td><strong>' + product.name + '</strong></td><td>' + product.category + '</td><td>' + product.unit + '</td><td>' + money(product.price) + '</td><td><input class="stock-input" type="number" min="0" step="1" data-stock="' + index + '" aria-label="Stock for ' + product.name + '" value="' + product.stock + '"></td></tr>').join("") + '</tbody></table></div><p>Stock changes apply to this preview session.</p></section>';
}
function customersView() {
  return heading("Customers","Browse fictional customer records.") + '<section class="card panel"><div class="toolbar"><input id="search" placeholder="Search customers" aria-label="Search customers"></div><div class="table-wrap"><table><thead><tr><th>Customer</th><th>Latest order</th><th>Order value</th></tr></thead><tbody id="customer-rows">' +
    orders.map(order => '<tr data-name="' + order.name.toLowerCase() + '"><td>' + order.name + '</td><td><button class="link-button" data-order="' + order.id + '">' + order.id + '</button></td><td>' + money(order.total) + '</td></tr>').join("") + '</tbody></table></div></section>';
}
function deliveryView() {
  return heading("Delivery","Review sample delivery progress.") + '<section class="card panel">' + orderTable(orders.filter(order => order.status !== "Cancelled")) + '</section>';
}
function reportsView() {
  return heading("Reports","Download reports from the sample records.",dateFilter()) + '<div class="report-grid">' +
    [["Orders","Order totals and statuses."],["Customers","Customer names and order values."],["Inventory","Product prices and stock quantities."]].map(([name,description]) =>
      '<section class="card"><div class="metric-icon">▥</div><h2>' + name + '</h2><p>' + description + '</p><button class="button primary" data-export="' + name + '">Download CSV</button></section>').join("") + '</div>';
}
function exportReport(name) {
  const rows = name === "Inventory" ? [["Product","Category","Price INR","Stock"],...products.map(product => [product.name,product.category,product.price,product.stock])] :
    name === "Customers" ? [["Customer","Order","Value INR"],...selectedOrders().map(order => [order.name,order.id,order.total])] :
    [["Order","Customer","Items","Total INR","Status"],...selectedOrders().map(order => [order.id,order.name,order.items,order.total,order.status])];
  const csv = [["FICTIONAL SAMPLE DATA"],...rows].map(row => row.map(cell => '"' + String(cell).replaceAll('"','""') + '"').join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv],{type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "jk-sample-" + name.toLowerCase() + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
function render() {
  document.getElementById("navigation").innerHTML = sections.map(([name,icon]) => '<button class="' + (name === current ? "active" : "") + '" data-section="' + name + '"><span class="nav-icon">' + icon + '</span>' + name + '</button>').join("");
  document.getElementById("breadcrumb").textContent = "Workspace / " + current;
  content.innerHTML = '<div class="notice">● &nbsp; Sample workspace · All records shown are fictional.</div>' +
    ({Overview:overview,Orders:ordersView,Customers:customersView,Products:productsView,Delivery:deliveryView,Reports:reportsView}[current])();
  const filter = document.getElementById("period");
  if (filter) filter.value = period;
  document.getElementById("sidebar").classList.remove("open");
}
document.addEventListener("click",event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "menu") document.getElementById("sidebar").classList.toggle("open");
  if (button.dataset.section) { current = button.dataset.section; render(); }
  if (button.dataset.order) showDetails(orders.find(order => order.id === button.dataset.order));
  if (button.dataset.export) exportReport(button.dataset.export);
});
document.addEventListener("change",event => {
  if (event.target.id === "period") { period = event.target.value; render(); }
  if (event.target.id === "status") filterOrders();
  if (event.target.dataset.stock !== undefined) {
    const value = Math.max(0,Math.floor(Number(event.target.value) || 0));
    products[Number(event.target.dataset.stock)].stock = value;
    event.target.value = value;
  }
});
function filterOrders() {
  const query = document.getElementById("search").value.toLowerCase();
  const status = document.getElementById("status").value;
  document.getElementById("results").innerHTML = orderTable(selectedOrders().filter(order =>
    (order.id + " " + order.name).toLowerCase().includes(query) && (!status || order.status === status)));
}
document.addEventListener("input",event => {
  if (event.target.id !== "search") return;
  if (current === "Orders") { filterOrders(); return; }
  const query = event.target.value.toLowerCase();
  content.querySelectorAll("tr[data-name]").forEach(row => { row.hidden = !row.dataset.name.includes(query); });
});
render();
