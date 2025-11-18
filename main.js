// ====== LocalStorage ======
function saveToLocal(key,data){ localStorage.setItem(key,JSON.stringify(data)); }
function loadFromLocal(key){ return JSON.parse(localStorage.getItem(key)||"[]"); }

// ====== หน้า ======
function showPage(pageId){
    ["page-home","page-customer","page-event","page-booking","page-booking-add","page-payment","page-employee"].forEach(id=>document.getElementById(id).classList.add("hidden"));
    document.getElementById(pageId).classList.remove("hidden");
    window.scrollTo(0,0);
}

// ====== ลูกค้า ======
let customers = loadFromLocal("customers");
let editingCustomerId = null;

function renderCustomers(){
    let table = document.getElementById("customer-table"); table.innerHTML="";
    customers.forEach(c=>{
        let tr=document.createElement("tr");
        tr.innerHTML=`<td>${c.id}</td><td>${c.firstname}</td><td>${c.lastname}</td><td>${c.email}</td><td>${c.phone}</td><td>${c.address}</td>
        <td><button class="btn btn-warning btn-sm" onclick="editCustomer('${c.id}')">✏</button> 
        <button class="btn btn-danger btn-sm" onclick="deleteCustomer('${c.id}')">🗑</button></td>`;
        table.appendChild(tr);
    });
    updateBookingCustomerOptions();
}

// ... (คัดลอกทุก function จาก script เดิมเช่น addCustomer(), editCustomer(), deleteCustomer(), addEvent(), renderEvents(), addBooking(), renderBookings(), addEmployee(), renderEmployees(), addPayment(), renderPayments(), etc.)

// ====== เริ่มต้น ======
renderCustomers(); 
renderBookings(); 
renderEmployees(); 
renderEvents(); 
renderPayments();
updateBookingCustomerOptions();
