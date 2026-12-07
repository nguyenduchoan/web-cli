# BRD · Từ điều khiển terminal đến giao một công việc

## 1. Quyết định sản phẩm

Người quản lý cần giao một bài toán từ điện thoại và nhận về một phiên bản có thể kiểm tra, kể cả khi họ rời trình duyệt trong lúc agent làm. Công việc đầu tiên của một dự án mới là tạo repo Git riêng trên máy chủ. Với câu hỏi nghiệp vụ quan trọng họ muốn trao đổi với BA. Với việc đã rõ họ muốn agent tự đi qua BA, Dev và QA. Người quản lý quyết định ở lần giao việc liệu kết quả đạt QA được bàn giao ngay hay cần họ duyệt thêm.

Đơn vị quản lý là **bài toán có tiêu chí hoàn thành**. Phiên CLI là tài nguyên thực hiện một bước của bài toán. Một tiến trình kết thúc chỉ chứng minh lần chạy đã dừng. Để bàn giao cần biết Dev đã làm phiên bản nào, QA đã kiểm tra những tiêu chí nào và ai có quyền chấp nhận kết quả.

**Bài toán mẫu từ repo trống.** Người quản lý tạo project “Sổ công việc” rồi giao yêu cầu “Làm một trang để thêm việc, đánh dấu hoàn thành và lọc việc còn mở trên điện thoại”. BA làm rõ liệu bộ lọc có cần giữ sau khi tải lại và khi danh sách rỗng thì hiện gì. Dev nhận bản đặc tả đã ghi các quyết định. QA thử trên một danh sách trống và một danh sách có cả hai trạng thái, rồi đối chiếu kết quả sau khi tải lại. Người nhận bàn giao phải tái tạo được phiên bản này từ repo sạch. Những lần tiếp theo có thể giao thay đổi nhỏ trên cùng project.

## 2. Căn cứ hiện trạng và nguyên nhân

| Căn cứ trong repo | Quan sát được | Khoảng trống cần xử lý |
| --- | --- | --- |
| [Danh sách agent, project và giới hạn tiến trình](../../../server/src/config.ts), [API phiên](../../../server/src/sessionRoutes.ts) | Dự án xuất phát từ thư mục đã được cấu hình. UI có thể chọn agent, duyệt thư mục và mở phiên | Cần tạo repo/project qua web, quản lý sở hữu, phục hồi nếu chỉ tạo được một phần |
| [Quản lý phiên PTY](../../../server/src/sessionManager.ts), [đóng tiến trình](../../../server/src/index.ts) | Danh sách phiên nằm trong bộ nhớ. Khi máy chủ dừng có xử lý đóng phiên | Cần lưu tiến độ công việc, người nhận và kết quả ngoài vòng đời một phiên CLI |
| [WebSocket và vai trò điều khiển](../../../server/src/websocket.ts), [chống thao tác lặp ở cấp phiên](../../../server/src/idempotency.ts) | Một tab điều khiển, tab khác theo dõi. Server đã có xử lý yêu cầu phiên trùng trong bộ nhớ | Quyền gõ terminal và quyền duyệt bàn giao cần được xét riêng. Việc gửi lại sau khi restart cần nhận biết bằng dữ liệu bền vững |
| [Xác thực Hub](../../../server/src/hubAuth.ts) | Hub quản lý tài khoản đăng nhập trên máy chủ. Một chủ tài khoản có thể dùng nhiều thiết bị | Pilot dùng một chủ dự án đã xác thực trên máy thử. Quyền sở hữu cần ổn định qua đăng nhập lại. Phân quyền theo từng thành viên của tổ chức là yêu cầu mở rộng |
| [Tín hiệu cần chú ý](../../../server/src/pushConfig.ts), [mẫu giao diện mobile](wireframe.html) | Nhắc phản hồi từ CLI hiện ưu tiên Codex. Đã có khung mobile, trạng thái và vùng chạm chung | Hộp chờ cần lấy quyết định từ công việc của cả hai nhà cung cấp, mở được cả khi push bị tắt |
| [Bộ vai trò trong repo](../../../agent-kit/config/agent-registry.yaml) | Có hướng dẫn đầu ra cho BA, Dev, QA | Cần cơ chế giao việc, xác nhận đã nhận và truy vết phiên bản đầu ra khi thực thi |

**Chuỗi nguyên nhân được suy ra từ hệ thống.** Mỗi phiên có đầu vào, đầu ra và trạng thái riêng → kết quả nghiệp vụ chưa được gắn với một bài toán chung → muốn dùng phiên tiếp theo, con người phải chọn phần ngữ cảnh cần chuyển và xác định khi nào đủ điều kiện bàn giao. Trên điện thoại, việc theo dõi nhiều terminal còn đòi hỏi người dùng quay lại đúng phiên. Số lần sao chép, số phút chờ và tần suất giao sai ngữ cảnh là **giả thuyết cần đo** trong pilot.

## 3. Khai thác yêu cầu và bên liên quan

BA đã phân tích mã nguồn của sản phẩm hiện tại và hỏi trực tiếp người yêu cầu trong phiên làm việc ngày 06/12/2026. Bảng dưới ghi lại ý trả lời. Buổi làm việc với người dùng thứ hai, Dev, QA và vận hành là bước kế tiếp.

| Mã | Câu hỏi | Câu trả lời / hệ quả đã xác nhận |
| --- | --- | --- |
| Q1 | Công việc đầu tiên và luồng ưu tiên là gì? | Người quản lý tạo repo/project, đưa ra bài toán cơ bản, chọn agent chủ động làm qua BA → Dev → QA. Nhu cầu sử dụng hỗn hợp |
| Q2 | Ai định mức chủ động và phê duyệt? | Người dùng cần tùy chọn trao đổi ban đầu hoặc giao toàn bộ, đồng thời muốn chọn quyền duyệt để có thể phát hành thuận tiện. Cách trình bày và mặc định do BA/PM đề xuất |
| Q3 | Cặp CLI phải phối hợp trước? | Codex CLI và Claude Code. OpenCode và AGY thuộc hướng mở rộng |
| Q4 | “Tạo repo” tạo tài nguyên ở đâu? | Tạo repo Git riêng trên máy chủ và đăng ký project trong cùng thao tác. Liên kết remote có thể bổ sung sau |
| Q5 | Kênh truy cập? | Web ưu tiên điện thoại, theo yêu cầu đầu bài. Dùng trình duyệt trên desktop cho tác vụ cần đọc nhiều |

| Bên liên quan | Quyền quyết định / điều cần hiểu | Cách khai thác tiếp và bằng chứng cần lấy |
| --- | --- | --- |
| Khách hàng / chủ sản phẩm | Mục tiêu kinh doanh, ranh giới “bàn giao được”, chấp nhận phạm vi | Walkthrough 30 phút với hai chế độ. Chọn mặc định, xem một gói mẫu và ghi điều còn thiếu để thực sự dùng được |
| Người quản lý trực tiếp giao việc | Chi phí chuyển ngữ cảnh, mức tin cậy khi giao tự động | Quan sát 3–5 việc thực tế có sự đồng ý. Ghi các lần chuyển terminal, câu hỏi, thời gian người dùng chủ động và tài liệu họ phải dò lại |
| Dev phụ trách tích hợp | Tài khoản CLI hợp lệ, giới hạn trên máy đích, khả năng cô lập và dừng | Workshop với QA trên repo mẫu. Thu phiên bản CLI, khả năng đọc/ghi, lỗi hết quyền, bằng chứng phục hồi và ước lượng sau thử nghiệm |
| QA / người nhận bàn giao | Như thế nào là “đạt”, phân biệt lỗi QA với lỗi sản phẩm | Lấy một thay đổi đã phát hành có tiêu chí, bản sửa và bằng chứng. Cùng tái tạo kết luận từ gói bàn giao |
| Vận hành / chủ máy | Quota, tải giờ cao điểm, dữ liệu được phép gửi cho từng nhà cung cấp | Kiểm kê hạn mức, chính sách dữ liệu, thời gian lưu và phương án thu hồi quyền. Ghi người chịu trách nhiệm khi việc bị treo |

**Kịch bản phỏng vấn.** “Lần gần nhất anh/chị giao một lỗi cho hai agent, hãy mở lại từng bước”, “Chi tiết nào phải giải thích lần thứ hai?”, “Nếu hai agent bất đồng, ai quyết định và dựa vào đâu?”, “Khi rời điện thoại, tình huống nào đáng ngắt công việc của anh/chị?”, “Gói nào đủ để người khác triển khai phiên bản?”. Xin dữ liệu đã ẩn thông tin riêng, ghi rõ quan sát, cách diễn giải và quyết định. BA gửi bản tóm tắt để người tham gia sửa trước khi thay đổi đặc tả.

## 4. Mục tiêu kinh doanh và phép đo

Các ngưỡng dưới đây là **đề xuất pilot**. Chưa có số đo nền. Trước pilot, PM đo một tập tối thiểu 10 việc thủ công tương đương về độ lớn, cùng người dùng và cùng định nghĩa hoàn thành. Với ít mẫu, báo cả tử số, mẫu số, phân bố và lý do ngoại lệ.

| Mục tiêu | Cách tính và nguồn | Tín hiệu để tiếp tục đầu tư |
| --- | --- | --- |
| G1 · Giảm công điều phối | Trung vị số phút người dùng chủ động giao, chuyển ngữ cảnh, trả lời và duyệt trên mỗi việc đã bàn giao. Đo bằng quan sát/bấm giờ có đồng ý. Tách thời gian chờ máy | Giảm ít nhất 30% so với tập nền trong 2 tuần pilot hoặc 20 việc đầu tiên. Nếu thiếu mẫu, kéo dài việc đo |
| G2 · Hai agent bàn giao đáng tin | Số gói có đủ đặc tả BA, phiên bản Dev, báo cáo QA đúng phiên bản và lịch sử bàn giao chia tổng số gói đã bàn giao. Đối chiếu từng gói với sự kiện. Đếm riêng số việc đến QA, đã bàn giao và còn bị chặn | 100% gói có đủ bằng chứng. Báo cả số việc bị chặn và lý do, tỷ lệ việc phải cứu thủ công và số lượt CLI trên mỗi việc |
| G3 · Quyết định được trên điện thoại | Test 5 người dùng đại diện. Bắt đầu từ hộp chờ, yêu cầu họ chỉ ra phiên bản, một tiêu chí QA và xác nhận quyết định. Đo tỷ lệ hoàn thành và thời gian | Ít nhất 4/5 hoàn thành trong 60 giây, không cần người hướng dẫn. Ghi riêng lỗi thao tác do ngón tay, bàn phím hoặc thông tin khó tìm |
| G4 · Bảo vệ công việc đang chạy | Số việc bàn giao sai phiên bản, chạy lặp vì bấm hai lần, ghi nhầm project hoặc làm gián đoạn terminal đang dùng vì vượt tải | 0 sự cố loại này trong pilot. SRE theo dõi thời gian xếp hàng và quota song song với tỷ lệ hoàn tất |

Chi phí pilot gồm thời gian người dùng, tài nguyên máy và mức sử dụng CLI. Khi nhà cung cấp thiếu dữ liệu usage, báo số lượt và thời gian thực đo. PM cùng chủ máy quyết định có mở rộng sau khi đối chiếu cả công tiết kiệm và chi phí phát sinh.

## 5. Phạm vi và thứ tự đầu tư

| Mốc | Phạm vi | Lý do |
| --- | --- | --- |
| MVP bắt buộc | Tạo repo Git cục bộ và project. Một người quản lý trong phạm vi tài khoản hiện có. Mẫu BA → Dev → QA, chọn CLI mặc định hoặc đổi theo vai trò. Hai chế độ đầu vào, hai chính sách cuối. Agent bàn giao và phản hồi có giới hạn, hộp chờ, dừng, xem lịch sử, xuất gói bàn giao cục bộ | Bao phủ trọn hành trình từ máy chủ chưa có project đến phiên bản có thể chuyển cho người phát hành |
| Sau khi pilot chứng minh giá trị | Thêm OpenCode, AGY theo cùng bài kiểm tra adapter. Kết nối remote, tạo PR, chính sách theo nhóm, thông báo đẩy chung, mẫu quy trình bổ sung | Các hạng mục này có phụ thuộc tài khoản, dịch vụ ngoài hoặc phân quyền mới |
| Ngoài MVP | App native, dịch vụ SaaS nhiều tổ chức, marketplace, tác vụ theo lịch, nhóm agent trò chuyện tự do, tự triển khai lên production | Có thể mở thành sản phẩm hoặc yêu cầu thay đổi riêng |

**Giả định cần duyệt.** Một chủ dự án đã xác thực là đủ cho pilot, mỗi việc gồm một thay đổi có thể kiểm thử độc lập. Đề xuất mặc định cho project mới là trao đổi với BA và duyệt kết quả. Khi chọn giao trọn, UI gợi ý tự bàn giao và vẫn cho đổi trước khi gửi. Điểm cuối MVP là bản Git cục bộ có thể phát hành qua quy trình hiện hành của khách hàng. Dev, QA và chủ máy chưa xác nhận hạn mức, thiết bị, kinh phí, lịch phát hành hoặc điều khoản tài khoản CLI của môi trường pilot. Các quyết định này được theo dõi trong [sổ review](validation.md).
