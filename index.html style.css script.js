<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>Shop Acc - Admin Control</title>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <style>
        body { font-family: sans-serif; padding: 20px; background: #f4f4f4; }
        .container { display: flex; gap: 20px; flex-wrap: wrap; }
        .acc-card { background: white; padding: 15px; border-radius: 8px; width: 200px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        /* Vùng Admin ẩn */
        #admin-panel { display: none; background: #fff; padding: 20px; border-radius: 8px; border: 2px dashed #007bff; margin-bottom: 20px; }
        input { padding: 8px; margin: 5px; width: 180px; }
        button { cursor: pointer; padding: 8px 15px; background: #28a745; color: white; border: none; }
    </style>
</head>
<body>

    <button onclick="unlockAdmin()">⚙️ Admin Panel</button>
    <div id="admin-panel">
        <h3>Gắn tài khoản mới</h3>
        <input type="text" id="accName" placeholder="Tên tài khoản">
        <input type="number" id="accPrice" placeholder="Giá tiền">
        <button onclick="addAccount()">Thêm</button>
    </div>

    <h1>Danh sách tài khoản</h1>
    <div id="acc-list" class="container">Đang tải...</div>

    <script>
        // CẤU HÌNH CỦA BẠN
        const SUPABASE_URL = 'YOUR_SUPABASE_URL';
        const SUPABASE_KEY = 'YOUR_SUPABASE_ANON_KEY';
        const ADMIN_PASS = '123456'; // ĐỔI MẬT KHẨU CỦA BẠN

        const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

        // Mở bảng admin
        function unlockAdmin() {
            const pass = prompt("Nhập mật khẩu Admin:");
            if (pass === ADMIN_PASS) document.getElementById('admin-panel').style.display = 'block';
            else alert("Sai mật khẩu!");
        }

        // Tải danh sách
        async function loadAccounts() {
            const { data } = await supabase.from('accounts').select('*').eq('status', 'available');
            document.getElementById('acc-list').innerHTML = data.map(acc => `
                <div class="acc-card">
                    <h3>${acc.name}</h3>
                    <p>Giá: ${acc.price.toLocaleString()} VNĐ</p>
                    <button onclick="markSold(${acc.id})">Đánh dấu đã bán</button>
                </div>
            `).join('');
        }

        // Thêm acc
        async function addAccount() {
            await supabase.from('accounts').insert([{ name: document.getElementById('accName').value, price: document.getElementById('accPrice').value, status: 'available' }]);
            location.reload();
        }

        // Đánh dấu đã bán
        async function markSold(id) {
            await supabase.from('accounts').update({ status: 'sold' }).eq('id', id);
            location.reload();
        }

        loadAccounts();
    </script>
</body>
</html>
