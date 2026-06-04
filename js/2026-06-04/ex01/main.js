const API_URL = 'http://localhost:3000/customers';

// ==========================================
// 1. CÁC HÀM TƯƠNG TÁC API (HTTP METHODS)
// ==========================================

// GET: Lấy danh sách khách hàng
async function fetchCustomers() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data;
}

// POST: Thêm mới khách hàng
async function createCustomer(customer) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(customer),
  });
  const data = await res.json();
  return data;
}

// PUT: Cập nhật toàn bộ thông tin khách hàng theo ID
async function updateCustomer(id, customer) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(customer),
  });
  const data = await res.json();
  return data;
}

// DELETE: Xóa khách hàng theo ID
async function deleteCustomer(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  const data = await res.json();
  return data;
}

// GET với query tham số: Tìm kiếm khách hàng (Sử dụng tính năng tìm kiếm full-text `?q=`)
async function searchCustomers(query) {
  const res = await fetch(`${API_URL}?q=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data;
}

// ==========================================
// 2. LẤY PHẦN TỬ DOM & KHỞI TẠO SỰ KIỆN
// ==========================================

const tbody = document.querySelector('tbody');
const searchInput = document.querySelector('.search-input');
const popupToggle = document.getElementById('popup-toggle');
const popupTitle = document.querySelector('.popup-content .panel-title');
const saveBtn = document.querySelector('.btn-save');

// Các trường nhập liệu trong Form Popup
const companyNameInput = document.querySelector('.form-input[placeholder*="F8"]');
const emailInput = document.querySelector('.form-input[type="email"]');
const phoneInput = document.querySelector('.form-input[type="tel"]');
const taxIdInput = document.querySelector('.form-input[placeholder="018381123412"]');
const addressInput = document.querySelector('.form-input[placeholder*="full address"]');

let currentEditingId = null; // Lưu ID khi đang chỉnh sửa

// Sự kiện Tìm kiếm (Real-time search giống ví dụ nhưng kích hoạt khi gõ)
searchInput.addEventListener('input', async (e) => {
  const query = e.target.value.trim();
  if (query) {
    const customers = await searchCustomers(query);
    renderTable(customers);
  } else {
    renderCustomers();
  }
});

// Sự kiện nhấn nút "+ Add New" -> Reset form về trạng thái thêm mới
document.querySelector('.btn-add').addEventListener('click', () => {
  resetForm();
});

// Sự kiện lưu dữ liệu (Xử lý cả Thêm và Sửa dựa trên currentEditingId)
saveBtn.addEventListener('click', async () => {
  const companyName = companyNameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const taxId = taxIdInput.value.trim();
  const address = addressInput.value.trim();

  if (!companyName) {
    alert('Tên công ty không được để trống!');
    return;
  }

  const customerData = { companyName, email, phone, taxId, address, status: "Active" };

  if (currentEditingId) {
    // Nếu có ID -> Đang chế độ Sửa (PUT)
    await updateCustomer(currentEditingId, customerData);
  } {
    // Nếu không có ID -> Chế độ Thêm mới (POST)
    customerData.id = `CUST-${Date.now().toString().slice(-3)}`; // Tự tạo ID
    await createCustomer(customerData);
  }

  popupToggle.checked = false; // Đóng popup bằng cách bỏ check checkbox
  resetForm();
  renderCustomers(); // Tải lại bảng dữ liệu
});

// ==========================================
// 3. CÁC HÀM TRỰC QUAN GIAO DIỆN (RENDER UI)
// ==========================================

// Hàm bổ trợ đổ dữ liệu vào bảng HTML công việc lặp lại
function renderTable(customers) {
  tbody.innerHTML = '';

  if (customers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">Không tìm thấy khách hàng nào.</td></tr>`;
    return;
  }

  customers.forEach(customer => {
    const tr = document.createElement('tr');
    
    let badgeStyle = '';
    if (customer.status === 'Inactive') badgeStyle = 'style="background-color: var(--danger-bg); color: var(--danger);"';
    if (customer.status === 'Pending') badgeStyle = 'style="background-color: #fef3c7; color: #d97706;"';

    tr.innerHTML = `
        <td>#${customer.id.includes('-') ? customer.id.split('-')[1] : customer.id}</td>
        <td>
            <div class="customer-info">
                <span class="customer-name">${customer.companyName}</span>
                <span class="customer-email">${customer.email || ''}</span>
            </div>
        </td>
        <td>${customer.phone || ''}</td>
        <td>${customer.address || ''}</td>
        <td>${customer.taxId || ''}</td>
        <td><span class="badge ${customer.status === 'Active' ? 'badge-active' : ''}" ${badgeStyle}>${customer.status || 'Active'}</span></td>
        <td class="actions">
            <label for="popup-toggle" class="action-icon edit-btn" title="Edit">✎</label>
            <span class="action-icon delete-btn" title="Delete">🗑</span>
        </td>
    `;
    tbody.appendChild(tr);

    // Xử lý sự kiện Sửa trực tiếp trên từng hàng (Bật Popup lên và điền dữ liệu)
    const editBtn = tr.querySelector('.edit-btn');
    editBtn.addEventListener('click', () => {
      currentEditingId = customer.id;
      popupTitle.textContent = "Edit Customer";
      
      companyNameInput.value = customer.companyName || '';
      emailInput.value = customer.email || '';
      phoneInput.value = customer.phone || '';
      taxIdInput.value = customer.taxId || '';
      addressInput.value = customer.address || '';
    });

    // Xử lý sự kiện Xóa trực tiếp trên từng hàng
    const deleteBtn = tr.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', async () => {
      if (confirm('Bạn có chắc chắn muốn xóa khách hàng này không?')) {
        await deleteCustomer(customer.id);
        renderCustomers();
      }
    });
  });
}

// Hàm render mặc định lấy dữ liệu từ API
async function renderCustomers() {
  const customers = await fetchCustomers();
  renderTable(customers);
}

// Reset trạng thái form trống sạch
function resetForm() {
  currentEditingId = null;
  popupTitle.textContent = "Customer Details";
  companyNameInput.value = '';
  emailInput.value = '';
  phoneInput.value = '';
  taxIdInput.value = '';
  addressInput.value = '';
}

// Khởi chạy ứng dụng lần đầu tiên
renderCustomers();