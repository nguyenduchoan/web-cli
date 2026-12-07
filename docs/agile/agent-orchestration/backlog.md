# Backlog và tiêu chí nghiệm thu

Mục tiêu, F, R và N lần lượt được định nghĩa trong [BRD](brd.md) và [SRS](srs.md). Mỗi AC dưới đây có đầu vào, thao tác và kết quả quan sát được. Các mã U trỏ đến [kịch bản validation/UAT](validation.md). Đây là thứ tự đề xuất cho refinement, chưa phải cam kết sprint.

## Thứ tự giao hàng

| Lát cắt | Giá trị nhìn thấy cuối lát cắt | Điều kiện chuyển bước |
| --- | --- | --- |
| 0 · Kiểm tra khả thi | Dev/QA dùng repo mẫu chứng minh Codex và Claude trao đổi một đặc tả và một kết quả qua hai adapter. Chủ máy xác nhận được vùng tạo repo, quyền, dữ liệu và hạn mức thử | Có phiên bản CLI, bằng chứng chạy đúng quyền, chi phí thử và kết quả khi mất tiến trình. BA cập nhật rủi ro trước khi ước lượng |
| 1 · Từ điện thoại đến đặc tả | Tạo project thật ở môi trường thử, giao bài toán và nhận đặc tả BA theo cả hai chế độ. Theo dõi được việc đã ghi nhận khi quay lại | US01–US03, phần danh sách của US07, quyền và ghi bền tương ứng đã qua kiểm thử |
| 2 · Hai agent giao được kết quả | Dev nhận đúng đầu bài, QA kiểm tra đúng bản, yêu cầu sửa có bằng chứng, xuất được gói bàn giao | US04–US06 và phần ngân sách, dừng, phục hồi cần cho lần chạy có hiệu lực |
| 3 · Pilot và phát hành web | Quản lý xử lý độc lập trên điện thoại, quan sát chi phí, đối soát lỗi và dùng được gói bàn giao trong một repo sạch | Các AC còn lại của US07–US09, UAT với người thật, kiểm tra thiết bị và quyết định phát hành |

## User stories

### US01 · Tạo project ngay khi có ý tưởng

Là người quản lý, tôi muốn tạo repo Git cục bộ và đăng ký project từ một form để có thể giao việc ngay.

- **AC1.** Với mã repo còn trống và vùng lưu trữ hợp lệ, gửi form một lần sẽ tạo một repo có mốc Git cơ sở, một project hiển thị “Sẵn sàng” và nút “Giao việc”.
- **AC2.** Khi mạng chậm và người dùng gửi lại cùng ý định, chỉ có một repo và một project. Mã đã thuộc project khác được báo trùng, cho sửa mã ngay tại form.
- **AC3.** Nếu việc tạo repo đã thành công nhưng đăng ký project bị ngắt, thao tác phục hồi nhận ra đúng repo trước đó. Một thư mục có cùng tên nhưng ngoài quyền sở hữu phải được giữ nguyên.

### US02 · Chọn công cụ cho từng vai

Là người quản lý, tôi muốn dùng một agent cho cả việc hoặc đổi riêng BA, Dev, QA để tận dụng các CLI đã có.

- **AC1.** Khi cả hai CLI sẵn sàng, chọn một CLI chung sẽ điền đủ ba vai. Đổi riêng QA sang CLI thứ hai chỉ thay đổi QA. Bản tóm tắt trước khi gửi và lịch sử sau khi gửi hiển thị cùng một cấu hình.
- **AC2.** Nếu adapter không đáp ứng vai, UI nêu lý do và cho chọn lại. Khi trạng thái đổi sau lúc form mở, máy chủ kiểm tra lại trước khi thực thi và không âm thầm đổi provider.

### US03 · Giao bài toán với mức tự chủ phù hợp

Là người quản lý, tôi muốn quyết định lúc nào cần trao đổi và lúc nào có thể nhận kết quả tự động.

- **AC1.** Khi chọn trao đổi với BA, đặc tả có mục tiêu, giả định, câu hỏi nếu có và tiêu chí được đánh mã. Dev chỉ được giao sau khi quản lý đã chốt đầu bài hiện hành.
- **AC2.** Khi chọn giao trọn và đầu vào đủ, BA ghi giả định, gửi đặc tả và Dev nhận việc dù người quản lý đã đóng web. Nếu cần vượt phạm vi, hộp chờ nêu rõ thông tin hoặc quyền đang thiếu.
- **AC3.** Kiểm tra cả bốn tổ hợp của hai lựa chọn. Tóm tắt trên form khớp hành vi thực tế. Gửi thiếu bài toán vẫn ở form và focus vào trường cần sửa. Thử lại cùng yêu cầu sau khi mất phản hồi mở đúng việc cũ.

### US04 · Nhận bàn giao và trao đổi trực tiếp theo việc

Là người quản lý, tôi muốn Dev và QA nhận đủ ngữ cảnh từ vai trước để tôi không phải sao chép nội dung giữa các phiên.

- **AC1.** BA phát hành đặc tả v1 trên Codex, Dev dùng Claude nhận đúng v1 và tạo một lượt thực hiện. Trên timeline đọc được người gửi, người nhận, mục đích, hiện vật và trạng thái nhận.
- **AC2.** QA hỏi lại một chi tiết của bản sửa. Dev nhận đúng câu hỏi và trả lời trong cùng luồng. Gửi lại cùng tin hoặc nhận tin đảo thứ tự không khởi động thêm một lượt Dev và không gắn câu trả lời sang việc khác.
- **AC3.** Chạy hai việc cùng project, mỗi việc có bản làm riêng. Thay đổi của Dev ở việc thứ nhất và nội dung trao đổi của việc thứ hai phân biệt được trong lịch sử và gói kết quả.

### US05 · QA có thể trả lại Dev

Là người nhận kết quả, tôi muốn biết từng tiêu chí đã được kiểm tra thế nào và agent đã sửa điểm nào trước khi xin duyệt.

- **AC1.** QA thấy AC-01 chưa đạt trên bản Dev v1 thì gửi lại AC-01, lý do và bằng chứng. Khi còn một vòng sửa, Dev xuất v2, QA kiểm lại trên v2 và chỉ báo cáo của v2 đủ điều kiện xét bàn giao.
- **AC2.** Nếu thiếu dữ liệu thử hoặc một tiêu chí bắt buộc chưa kiểm, hiển thị “Chưa kiểm tra được” và việc chưa thể bàn giao. Nếu hết vòng sửa, trạng thái tạm chặn ghi lý do và liên kết bản gần nhất.

### US06 · Bàn giao được một phiên bản có thể phát hành

Là người quản lý, tôi muốn xem đúng thay đổi và bằng chứng, rồi tự quyết định hoặc ủy quyền bàn giao cho hệ thống.

- **AC1.** Với chính sách duyệt tay và QA đạt, việc có mặt tại hộp chờ. Quản lý mở báo cáo và bản thay đổi, duyệt một lần, nhận một gói đúng phiên bản. Hai tab quyết định trái nhau chỉ có một quyết định hợp lệ.
- **AC2.** Với chính sách tự bàn giao và QA đạt, không cần mở điện thoại. Tạo được một gói tham chiếu đúng mốc Git, đặc tả, tiêu chí, báo cáo QA và ghi chú phát hành. QA không đạt thì gói cuối chưa được công bố.
- **AC3.** Sau khi duyệt, nếu ghi gói lỗi, cho tạo lại đúng bản đã duyệt mà không gọi lại Dev/QA. Trên repo thử sạch tại mốc cơ sở, người nhận tái tạo được đúng cây Git và làm theo hướng dẫn để kiểm tra lại một tiêu chí chính. Với project web mẫu, họ dựng web, mở trang và kiểm tra bộ lọc sau tải lại.

### US07 · Biết lúc nào cần quay lại điện thoại

Là người quản lý di động, tôi muốn thấy ngay quyết định đang chờ, trả lời bằng một tay và xem việc tiếp tục.

- **AC1.** Trang Công việc cho biết project, bước hiện tại và tình trạng từng việc. Hộp chờ gom các câu hỏi, bản cần duyệt và chặn cần con người xử lý. Mở một mục đi đúng quyết định và đúng phiên bản.
- **AC2.** Mất mạng khi đang nhập giữ được nội dung trong tab, hiển thị thời điểm cập nhật và khóa thao tác ghi. Khi có mạng lại phải lấy trạng thái mới trước khi gửi. Nếu tab khác đã trả lời thì báo việc đã được xử lý.
- **AC3.** Ở 320 px và khi có bàn phím ảo, vẫn đọc được câu hỏi và chạm được nút xác nhận. Người chỉ dùng bàn phím đi từ danh sách đến quyết định, quay lại đúng ngữ cảnh. Khi push tắt, hộp chờ vẫn đủ thông tin.

### US08 · Có thể dừng và phục hồi một việc

Là người quản lý, tôi muốn biết việc thực sự đã dừng hay còn cần đối soát để tránh vừa trả phí hai lần vừa ghi đè kết quả.

- **AC1.** Yêu cầu dừng một việc đang chạy trình bày ảnh hưởng trước xác nhận. Sau xác nhận, không cấp bước mới, hiển thị “Đang dừng”, chỉ chuyển “Đã dừng” khi xác minh worker ngừng. Tin đến muộn không tạo bản bàn giao.
- **AC2.** Sau restart giữa hai bước đã ghi nhận, hệ thống tiếp tục ở bước kế tiếp. Sau restart ngay sau một tác dụng chưa xác định, chuyển tạm chặn và giữ khóa ghi cho tới khi đối soát.
- **AC3.** Khi chạy lại sau dừng hoặc lỗi, sinh ID lần chạy mới, có liên kết đến lần cũ. Trong timeline, cả hai có trạng thái, lượt dùng và dữ liệu bàn giao phân biệt được.

### US09 · Quản lý tài nguyên và quyền

Là chủ máy, tôi muốn xem việc nào đang chiếm tài nguyên, áp dụng giới hạn và truy nguyên quyết định để vẫn vận hành được Web CLI hiện có.

- **AC1.** Với máy thử còn một slot hợp lệ, hai yêu cầu cùng lúc chỉ khởi động một CLI. Việc kia xếp hàng, tổng tiến trình trong giới hạn. Khi đầy cả hàng đợi, từ chối trước khi phát sinh tác dụng và giữ nội dung form.
- **AC2.** Khi hết lượt hoặc hết thời gian, không cấp lượt mới, hiển thị số đã dùng và nguyên nhân. Dữ liệu usage thiếu có nhãn “Chưa có số liệu”. Audit cho biết chính sách, bên quyết định và phiên bản mà không chứa bí mật đăng nhập.
- **AC3.** Người ngoài phạm vi và agent gửi sai project không thể xem gói hoặc duyệt. Tắt nhận việc mới vẫn đọc được các gói đã bàn giao, kiểm tra được phiên terminal cũ và cho phép dừng việc đang xử lý.

## Truy vết dùng khi review hoặc đổi phạm vi

| Story | Mục tiêu | Yêu cầu và quy tắc liên quan | Phụ thuộc | Bằng chứng tương ứng |
| --- | --- | --- | --- | --- |
| US01 | G1, G4 | F01, F12, R01–R02 | Vùng lưu repo, quyền quản lý | U01, U02, U14 |
| US02 | G1, G2 | F02–F03, R01 | Chứng nhận hai adapter | U03, U16 |
| US03 | G1, G3 | F03–F04, F09, R02, R05 | US01–US02 | U03, U04, U10 |
| US04 | G1, G2 | F05–F06, R01–R04 | US03, nơi lưu hiện vật | U05, U06, U14 |
| US05 | G2, G4 | F06–F07, R05–R08 | US04, repo và dữ liệu thử | U06, U07, U13 |
| US06 | G2, G3 | F07–F09, R06–R07, R10 | US05, nơi lưu gói | U04, U07, U08, U09 |
| US07 | G1, G3 | F09, F12, N01–N02, R07 | Tiến độ và hộp chờ | U08, U10, U15 |
| US08 | G2, G4 | F10, N04, R02–R04, R09 | Worker, điểm khôi phục | U11, U12 |
| US09 | G2, G4 | F11–F12, N02–N06, R01, R08–R09 | Hạn mức máy, vận hành, chính sách dữ liệu | U12, U13, U14, U15, U16 |

PM ưu tiên US01–US06 để chứng minh vòng giá trị. Trong mỗi lát cắt, Dev và QA thực hiện các AC về quyền, chống lặp và giới hạn có liên quan ngay khi xuất hiện tác dụng thực. Đưa story vào sprint sau khi có câu trả lời cho phụ thuộc, người chịu trách nhiệm, ước lượng của đội và bộ dữ liệu kiểm thử. [Definition of Ready của repo](../../../agent-kit/checklists/definition-of-ready.md)
