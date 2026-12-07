# Điều phối agent trên web di động

**Hồ sơ BA/PM v0.1 · 06/12/2026 · Bản đề nghị review trước khi phát triển.**

Người quản lý tạo repo Git riêng trên máy chủ, nhập bài toán và chọn agent. Agent BA chuyển bài toán thành tiêu chí nghiệm thu. Dev làm trên bản riêng. QA kiểm tra đúng phiên bản rồi gửi lại Dev nếu cần sửa. Chủ dự án có thể rời điện thoại và quay lại khi có quyết định hoặc bản bàn giao.

**Bản dùng thử trên Server Hub.** Sau đăng nhập, chọn **Điều phối agent** để mở `/agent-work/`. Mỗi tab có project và lượt chạy mô phỏng riêng. Dùng dữ liệu mẫu để thử cả bốn tổ hợp, trường hợp BA cần câu trả lời và tình huống QA yêu cầu Dev sửa trước khi bàn giao. Việc tạo repo Git, chạy CLI thật và lưu tiến độ trên máy chủ thuộc bản tích hợp.

**Khách hàng đã xác nhận** luồng bắt đầu bằng tạo repo/project trên máy chủ, có hai cách khởi động công việc, vai trò đi qua BA → Dev → QA, có lựa chọn quyền duyệt, ưu tiên Codex CLI và Claude Code. Kết nối remote có thể làm sau. Kênh sử dụng đầu tiên là web, ưu tiên điện thoại.

**Phương án đưa ra review** có hai lựa chọn độc lập trên form giao việc. “Trao đổi với BA” cho người quản lý chốt đầu bài trước khi Dev làm. “Giao trọn quy trình” cho phép BA ghi giả định và đi tiếp. Ở cuối quy trình, người dùng chọn tự bàn giao khi QA đạt hoặc xem kết quả rồi mới duyệt. Khi đủ điều kiện bàn giao, người nhận có thể dựng lại phiên bản Git cục bộ và kiểm tra theo cùng tiêu chí QA.

| Tài liệu | Dùng để quyết định |
| --- | --- |
| [BRD, hiện trạng và khai thác yêu cầu](brd.md) | Vì sao làm, ai dùng, căn cứ, phạm vi, mục tiêu pilot và các quyết định còn mở |
| [SRS và mô hình nghiệp vụ](srs.md) | Luồng, use case, quyền hạn, trạng thái, cách CLI giao tiếp, dữ liệu và yêu cầu vận hành |
| [Backlog và tiêu chí nghiệm thu](backlog.md) | Các lát cắt giao hàng, AC và đường truy vết tới kiểm thử |
| [Wireframe web tương tác](wireframe.html) | Thử tạo project, giao việc, trả lời BA, đọc bàn giao giữa các agent và duyệt từ điện thoại |
| [Chuẩn UI/UX và thiết kế tương tác trên điện thoại](mobile.md) | Lựa chọn Material Design 3, đối chiếu MUI, mục tiêu WCAG 2.2 AA, ảnh phác thảo và cách nghiệm thu với người dùng |
| [Gói Git minh họa để thử bàn giao](goi-ban-giao-mau.zip) | Giải nén, mở `ghi-chu-phat-hanh.md` và khôi phục chính wireframe trên một bản sao sạch, kể cả khi project chưa có remote |
| [Review, sign-off, UAT và quản lý thay đổi](validation.md) | Ai xác nhận điều gì, kiểm thử thế nào, điều kiện phát hành và bàn giao |

Để review nhanh, mở wireframe và thử cùng một bài toán hai lần. Lần đầu chọn trao đổi với BA và tự mình duyệt ở cuối. Lần sau giao trọn quy trình và chọn tự bàn giao. So sánh số lần phải quay lại điện thoại và thông tin nhận được trước khi quyết định.

![Ba màn hình wireframe gồm danh sách công việc, cấu hình giao việc và bản bàn giao chờ duyệt](mobile-preview.png)
