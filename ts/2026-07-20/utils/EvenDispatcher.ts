// 1. Khai báo Interface cho Observer (để code chuẩn chỉnh hơn)
interface ProductObserver {
    update(product: any): void;
}

// 2. Lớp Subject (Nơi quản lý sản phẩm và danh sách người lắng nghe)
class ProductManager {
    private products: any[] = [];
    private observers: ProductObserver[] = [];

    // Hàm cho phép các bên khác đăng ký lắng nghe sự kiện
    subscribe(observer: ProductObserver): void {
        this.observers.push(observer);
    }

    // Hàm tạo sản phẩm
    createProduct(product: any): void {
        this.products.push(product);
        console.log(`--- Đã thêm sản phẩm mới: ${product.name} ---`);

        // Phát thông báo cho tất cả các bên đã đăng ký
        this.notifyAll(product);
    }

    private notifyAll(product: any): void {
        this.observers.forEach(observer => observer.update(product));
    }
}

// 3. Định nghĩa các Observer (Có thể nhận trực tiếp thông tin sản phẩm mới nếu cần)
const sendNotiToCustomers: ProductObserver = {
    update: (product) => console.log(`[Khách hàng] Gửi thông báo sản phẩm mới: ${product.name}`)
};

const sendNotiToParentBranch: ProductObserver = {
    update: (product) => console.log(`[Chi nhánh tổng] Gửi thông báo cập nhật danh mục`)
};

// --- CHẠY THỬ HỆ THỐNG ---
const manager = new ProductManager();

// Đăng ký các hành động khi có sản phẩm mới
manager.subscribe(sendNotiToCustomers);
manager.subscribe(sendNotiToParentBranch);

// Tiến hành tạo sản phẩm
manager.createProduct({ id: 1, name: "MacBook Air M3" });