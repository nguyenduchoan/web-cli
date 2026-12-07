# Review, nghiệm thu và bàn giao

**Trạng thái v0.1.** Các mục Q1–Q5 trong [BRD](brd.md) tổng hợp đầu bài và câu trả lời trực tiếp của khách hàng. BA đã lập đặc tả và wireframe. Review kỹ thuật cùng Dev/QA, ký phạm vi, kiểm thử adapter thật, UAT sản phẩm và quyết định phát hành đang chờ thực hiện.

## 1. Review và ký phạm vi trước phát triển

BA điều hành walkthrough 45 phút. Dùng một project trắng và bài toán “Sổ công việc” trong BRD xuyên suốt cuộc họp, lấy tiêu chí giữ bộ lọc khi tải lại để kiểm tra việc bàn giao. Trong 10 phút đầu, quản lý tạo repo và chọn một trong bốn tổ hợp chính sách. 15 phút tiếp theo dành cho bàn giao đúng phiên bản, QA yêu cầu Dev sửa và duyệt từ hai thiết bị. Dev/QA/đại diện vận hành dùng 15 phút rà tính khả thi, an toàn, hạn mức và cách đo. 5 phút cuối ghi quyết định, người xử lý bất đồng và điều kiện còn thiếu.

| Quyết định | Phương án để review | Người quyết / bằng chứng cần có | Trạng thái |
| --- | --- | --- | --- |
| D1 · Phạm vi ban đầu | Repo Git cục bộ, web trên điện thoại, quy trình BA → Dev → QA, Codex + Claude | Khách hàng đã xác nhận qua trao đổi Q1, Q3, Q4, Q5 | Đã xác nhận nhu cầu |
| D2 · Tự chủ và duyệt | Hai lựa chọn độc lập. Mặc định có trao đổi và duyệt tay cho việc mới. Khi giao trọn, gợi ý tự bàn giao, tôn trọng lựa chọn cuối người dùng đã đặt | PO thao tác cả bốn tổ hợp và chọn mặc định chính thức | Đã xác nhận nhu cầu chọn, chờ duyệt thiết kế |
| D3 · Ý nghĩa “release được” | Người nhận tái tạo bản cục bộ trên repo sạch, chạy thử một tiêu chí đã được QA xác nhận và biết cách quay lại. Gói gồm nguồn Git tự chứa, manifest, bản thay đổi, báo cáo và hướng dẫn. Liên kết remote là bước sau | Trước phát triển, khách hàng và người phụ trách phát hành thử gói minh họa của wireframe và góp ý. Khi có bản ứng viên do các CLI thực hiện, họ chạy U09 với gói của sản phẩm | Chờ quyết định ranh giới và nội dung gói |
| D4 · Chi phí, năng lực máy, dữ liệu | Pilot một chủ dự án, giới hạn tại R08/N03, điều kiện dùng tài khoản CLI, dữ liệu được phép gửi ra từng dịch vụ, thời gian giữ theo N05 | Chủ máy và Dev xác nhận trên máy thử, lưu phiên bản, số liệu quota và kết quả spike | Chờ xác nhận |
| D5 · Nghiệm thu mobile | Dùng Chrome Android và Safari iOS, gồm màn hình nhỏ, mạng gián đoạn, bàn phím bật và thao tác từ hai tab | Người dùng pilot và QA xác nhận máy thử, kết quả đo nền, cách chấm G3 | Chờ xác nhận |

| Bên review | Phần cần ký | Kết luận hiện tại | Người ký, ngày và bằng chứng |
| --- | --- | --- | --- |
| Khách hàng / PO | BRD, các lựa chọn, đầu ra phát hành, ưu tiên MVP | Chờ review v0.1 | Chưa ghi |
| Đại diện Dev / vận hành | F01–F12, giới hạn, năng lực adapter, lưu trữ và rollback | Chờ review v0.1 | Chưa ghi |
| Đại diện QA | AC, U01–U16, dữ liệu, thiết bị và điều kiện pass/fail | Chờ review v0.1 | Chưa ghi |
| BA / PM | Truy vết và cập nhật biên bản theo quyết định trên | Đã chuẩn bị tài liệu | Chờ ghi phiên bản baseline sau review |

Mỗi bên ghi **Đồng ý**, **Đồng ý có điều kiện** (điều kiện, owner, mốc kiểm tra) hoặc **Cần sửa** (ID, lý do, tiêu chí có thể chấp nhận). BA sửa tài liệu, chỉ rõ AC/UAT bị ảnh hưởng và gửi lại đúng người có thẩm quyền. PO khóa phiên bản phạm vi sau khi các bất đồng ảnh hưởng MVP đã được giải quyết.

### Bằng chứng đã có cho buổi review

| Đối tượng | Kiểm tra đã thực hiện | Phạm vi của kết quả |
| --- | --- | --- |
| Wireframe trên Chrome | Mở 8 màn hình ở 6 kích thước từ 320 × 568 đến 1280 × 800, gồm điện thoại ngang. Cả 48 tổ hợp đều vừa chiều ngang và các nút, trường nhập, vùng chọn chính đạt 44 × 44 px. Bốn màn hình vẫn vừa chiều ngang khi tăng cỡ chữ lên 200% ở 320 px | Dùng kích thước trình duyệt mô phỏng. Safari iOS, Android thật, bàn phím hệ thống và quan sát người dùng thuộc U15/G3. [Ảnh ba màn hình ở 390 px](mobile-preview.png) |
| Chính sách và trao đổi | Thử cả bốn tổ hợp, đổi CLI theo vai, giữ lựa chọn duyệt do người dùng đặt, giữ nội dung khi ngắt mạng, yêu cầu sửa, dừng, chạy lại và tải biên bản. Ở tình huống QA trả về Dev, kiểm tra lịch sử v1 → sửa → v2 trước khi tự bàn giao | Các vai chạy trên dữ liệu mô phỏng. Tích hợp hai CLI thật, quyền, ngừng tiến trình và phục hồi máy chủ thuộc U05–U08, U11–U14 và U16. [Mở wireframe](wireframe.html) |
| Gói Git của wireframe | Giải nén bộ 7 tệp, kiểm tra SHA-256 trong manifest, clone từ bundle vào thư mục mới, đối chiếu commit và cây Git. Trong một bản sao khác, áp dụng patch lên mốc cơ sở cho ra cùng cây. Đã quay về mốc trước, khôi phục lại bản bàn giao và chạy lại các phép kiểm tra giao diện trên bản vừa khôi phục | Chứng minh cách người nhận khôi phục và sử dụng một tệp web từ Git cục bộ. U09 dùng gói của một công việc đã chạy bằng hai CLI và do người nhận pilot thực hiện. [Gói minh họa kèm hướng dẫn và báo cáo](goi-ban-giao-mau.zip) |
| Bản dùng thử trên Server Hub | Smoke test mở trang sau khi đăng nhập, kiểm tra bốn màn hình ở sáu kích thước, phóng chữ 200% ở 320 CSS px, đóng hộp thoại bằng Escape, cả bốn chính sách, giữ nội dung khi mất mạng và duyệt lại sau QA/Dev sửa. Kiểm tra tải JSON v2 có lịch sử bàn giao | Kiểm tra frontend trên Chrome với BA, Dev và QA mô phỏng. UAT sản phẩm bên dưới dùng project và hai CLI thật. [Smoke test của Hub](../../../scripts/smoke-hub.cjs) |

## 2. Chuẩn bị UAT

UAT diễn ra sau khi có bản chạy trên môi trường thử. QA chuẩn bị vùng lưu repo trống, một repo có tên trùng, hai project tách quyền, một đề bài đơn giản có hai tiêu chí biết trước, một mẫu QA sẽ trả lại, dữ liệu giả được phép gửi cho provider, tài khoản pilot đã xác thực, hai CLI đã xác minh và một quota thử đã thống nhất. Có bản sạch tại mốc Git gốc và một máy/trình duyệt thứ hai. Có thể tái hiện lỗi worker hoặc ghi gói trong môi trường thử theo cách có kiểm soát.

Người quản lý thực hiện các ca nghiệp vụ trên điện thoại. Dev/QA/vận hành cung cấp các tình huống lỗi có chủ đích và bằng chứng kỹ thuật. Đánh dấu từng ca **Chưa chạy / Đạt / Không đạt / Bị chặn**, kèm phiên bản web, phiên bản CLI, thiết bị, ID việc, kết quả thực tế và liên kết bằng chứng đã bỏ thông tin riêng. Toàn bộ ca dưới đây hiện **chưa chạy trên sản phẩm**.

| ID | Thiết lập và thao tác | Kết quả để chấm đạt | Người dẫn |
| --- | --- | --- | --- |
| U01 | Tạo project mới trên điện thoại, mở lại project trên thiết bị thứ hai | Có đúng một project sẵn sàng, repo cục bộ riêng và mốc Git ban đầu. Bấm giao việc mở đúng project | Quản lý |
| U02 | Gửi cùng yêu cầu tạo hai lần, ngắt bước đăng ký sau khi Git đã tạo. Thử lại, sau đó thử một yêu cầu mới có mã trùng | Cùng ý định dùng lại đúng repo. Đối soát xong thì project sẵn sàng. Ý định mới báo trùng và giữ nguyên repo ban đầu | Dev + QA |
| U03 | Chọn một CLI cho cả ba vai, thử lại bằng BA Codex, Dev Claude, QA Codex. Để bài toán trống rồi điền và gửi | Báo trường thiếu. Mã việc, tên ba vai, đầu bài và hai lựa chọn khớp bản tóm tắt. Một lần gửi có đúng một lần chạy | Quản lý |
| U04 | Chạy cùng việc theo cả bốn tổ hợp ở SRS. Đóng tab sau khi gửi, quay lại qua hộp chờ | Hai ca trao đổi chờ người chốt trước Dev. Hai ca giao trọn tự đi tiếp khi đủ điều kiện. Chỉ hai ca duyệt tay chờ sau khi QA đạt | Quản lý |
| U05 | BA gửi đặc tả v1, Dev nhận, QA hỏi Dev một chi tiết. Gửi lại tin bàn giao và cho một máy khách nhận sự kiện lệch thứ tự | Lịch sử xâu đúng luồng người gửi/nhận, phiên bản và trả lời. Chỉ có một lượt xử lý tác dụng cho mỗi tin. Máy khách đồng bộ đủ thứ tự | QA |
| U06 | QA phát hiện AC-01 chưa đạt ở v1, Dev sửa v2 và QA kiểm lại. Song song mở một việc khác cùng project | v1 và lỗi cũ vẫn truy vết được. QA kiểm đúng v2, hai việc có bản làm riêng, không đổi nhánh làm việc của nhau | QA + quản lý |
| U07 | Chạy với test chưa thực hiện được, với QA không đạt và sau khi đã dùng hết vòng sửa | Có lý do, tiêu chí, bằng chứng hoặc điều kiện còn thiếu. Không có gói cuối và không khởi động một vòng sửa vô hạn | QA |
| U08 | Hai thiết bị mở cùng bản QA. Một thiết bị yêu cầu sửa, thiết bị kia duyệt bản đã cũ. Lặp với hai lệnh duyệt đồng thời | Một quyết định hợp lệ cho đúng revision. Màn hình còn lại báo trạng thái mới. Kết quả v2 phải được QA kiểm lại | Quản lý + QA |
| U09 | Duyệt tay một việc, tự bàn giao việc khác. Gây lỗi lưu gói một lần rồi thử lại. Người nhận áp dụng gói lên bản sạch từ mốc cơ sở, dựng project web mẫu và thử lại tiêu chí bộ lọc theo hướng dẫn | Một gói toàn vẹn cho mỗi việc. Cây Git khớp phiên bản QA đã kiểm, web mở được, bộ lọc giữ đúng sau tải lại. Ghi chú chỉ ra giới hạn và cách quay lại. Đóng gói lại không tạo lượt CLI | Người nhận bàn giao |
| U10 | Tắt push, ngắt mạng khi đang trả lời BA, nhập tiếp rồi kết nối lại. Cho một tab khác giải quyết mục đó | Hộp chờ còn dùng được khi push tắt. Hiện trạng thái ngoại tuyến, giữ nội dung trong tab. Khi online, phát hiện bản cũ trước khi ghi và không tự gửi quyết định | Quản lý |
| U11 | Dừng việc đang xếp hàng và việc đang có CLI chạy. Cho một kết quả cũ đến sau đó, rồi mở lần chạy tiếp | Xếp hàng dừng ngay, việc đang chạy báo đang dừng đến lúc xác nhận. Không có bước mới hay gói công bố từ kết quả đến muộn. Hai lần chạy có lượt và lịch sử riêng | Dev + QA |
| U12 | Khởi động lại worker sau điểm đã lưu và ngay sau một thao tác ghi có kết quả chưa rõ. Tắt nhận việc mới khi vẫn có terminal cũ | Ca thứ nhất tiếp tục đúng bước, ca thứ hai bị chặn để đối soát, quyền worker cũ vô hiệu. Terminal cũ và bản đã bàn giao truy cập được. Đo mốc N04 | Vận hành |
| U13 | Giữ một slot cho PTY trên máy thử, lấp slot tự động, gửi thêm quá sức chứa hàng. Cho một việc hết lượt, một việc chạm giới hạn thời gian | Tôn trọng cả giới hạn chung và giới hạn tự động. Khi đầy có thông tin thử lại. Lượt đã cấp và thời gian chủ động có thể đối chiếu, không cấp mới sau khi hết | Vận hành + QA |
| U14 | Người dùng hoặc agent ngoài project thử xem gói và gửi quyết định. Đưa chuỗi bí mật giả vào dữ liệu thử có phân loại hạn chế | Không lộ vật liệu ngoài quyền. Chính sách dữ liệu chặn chuyển tài liệu bị hạn chế sang provider không được phép. Khóa/mẫu bí mật không xuất hiện trong log, thông báo hay bản xuất trái quyền | QA + chủ máy |
| U15 | Trên thiết bị thật, thử 320–430 CSS px, ngang/dọc, bàn phím ảo, tăng cỡ chữ và quay lại sau khi khóa màn hình. Duyệt v2 từ Hộp chờ bằng cảm ứng, bàn phím và trình đọc màn hình. Tạo tải quan sát như N02 | Trang vừa chiều ngang. Focus, tương phản và vùng chạm đạt N01. Người dùng nhận biết đúng phiên bản và dẫn chứng QA khi trạng thái cập nhật. Ghi p95, lỗi hiển thị, thời gian và tỷ lệ hoàn thành G3. [Tiêu chí UI/UX](mobile.md) | Người dùng + QA |
| U16 | Thử cả Codex và Claude trên máy pilot. Chuyển vai hai chiều, mô phỏng hết quyền, quá quota, đầu ra không hợp lệ và một provider thiếu usage | Ghi được phiên bản và quyền hiệu lực. Tình trạng adapter phản ánh lỗi, chỉ rõ vai bị ảnh hưởng. Không tự đổi provider hay coi đầu ra lỗi là QA đạt. Usage thiếu có nhãn riêng | Dev + QA |

### Điều kiện phát hành MVP cho nhóm pilot

PO xác nhận phạm vi và người dùng thử. Dev có bằng chứng cho hai adapter thật. QA xác nhận U01–U16 trên bản ứng viên hoặc ghi rõ ngoại lệ được PO và chủ rủi ro chấp thuận. Lỗi mất dữ liệu, ghi sai repo, bàn giao sai bản, chạy ngoài hạn mức hoặc vượt quyền là điều kiện dừng phát hành. Đội giữ được một gói U09 có thể tái tạo độc lập và biên bản thao tác trên điện thoại thật.

Vận hành mở dần theo project, bắt đầu từ repo mới và giữ ngân sách đã chốt. Theo dõi hàng đợi, lượt gọi, thời gian chờ người, lỗi provider và tác động đến terminal đang chạy. Khi có sự cố, dừng nhận việc mới, đợi hoặc dừng có kiểm soát, đối soát các lượt chưa rõ, giữ hiện vật và audit, rồi quay về bản ổn định. BA/PM so số liệu với G1–G4 để quyết định mở rộng. Chủ sản phẩm ký nhận bản web, chủ máy nhận hướng dẫn phục hồi, người dùng nhận hướng dẫn giao việc và tải gói.

## 3. Hỗ trợ khi đội bắt đầu triển khai

| Khi nào | Trách nhiệm BA/PM | Đầu ra cho Dev/QA |
| --- | --- | --- |
| Trước khi nhận story | Walkthrough AC cùng Dev/QA. Chốt dữ liệu mẫu, quyền, tình huống lỗi, khả năng kiểm thử, ước lượng và người giải quyết điểm mở | Story đáp ứng DoR hoặc còn phụ thuộc cụ thể |
| Khi phát sinh câu hỏi | Ghi ID story/AC, dữ kiện, lựa chọn và tác động. BA giải thích điều đã có. PM/PO quyết định nếu đổi hành vi người dùng hoặc phạm vi | Nhật ký quyết định có người quyết, ngày và liên kết đến bản sửa tài liệu |
| Khi QA tìm lỗi | So thực tế với AC hiện hành. Hành vi sai AC tạo lỗi có bước tái hiện. Nhu cầu mới vào CR. BA xác nhận lại với người dùng nếu đầu bài còn nhiều cách hiểu | Phân loại, mức độ, owner và điều kiện kiểm lại |
| Trước bàn giao | Tổ chức UAT có người dùng, rà nợ còn mở, đối chiếu bản Git và gói, ký kết quả theo phiên bản | Biên bản UAT và quyết định phát hành hoặc danh sách cần sửa |

**Ví dụ câu hỏi triển khai.** “QA báo đạt trên v1, Dev vừa có v2, bấm Duyệt sẽ nhận gì?” Áp dụng R06–R07. Máy chủ trả trạng thái mới, v2 cần bằng chứng QA của chính nó. Dev dùng AC của US06, QA tái hiện bằng U08. Nếu khách hàng muốn xử lý khác, tạo CR để đánh giá rủi ro nhận sai phiên bản.

## 4. Quản lý thay đổi

Người đề xuất ghi CR, lý do kinh doanh, ví dụ và mức khẩn cấp. BA truy vết F/R, story, AC và UAT liên quan. Dev/QA phân tích tác động lên quyền, dữ liệu hiện có, chi phí, bố cục mobile và kiểm thử hồi quy. PM đưa các phương án vào review. PO chọn tiếp nhận, dời mốc hoặc từ chối kèm lý do. Với thay đổi được chấp thuận, BA tăng phiên bản baseline, cập nhật wireframe và ca nghiệm thu, rồi kiểm tra cùng người đề xuất.

| Mã ví dụ | Nhu cầu và tác động | Phương án để PO quyết | Trạng thái |
| --- | --- | --- | --- |
| CR-MẪU | Tự tạo remote và đẩy bản QA đạt. Ảnh hưởng D1/D3, F01/F08/F12, US01/US06/US09, U02/U08/U09/U14. Cần quyền nhà cung cấp Git, xử lý tạo nửa chừng và thu hồi quyền | Giữ mốc bàn giao cục bộ cho pilot hoặc đưa tích hợp remote vào một lát cắt có UAT riêng | Tình huống minh họa |

Mỗi biên bản thật ghi **mã, người đề xuất, phiên bản gốc, quyết định, người duyệt, ngày hiệu lực, tài liệu/test thay đổi và kết quả kiểm lại**. Khi ký UAT ghi thêm người nghiệm thu, bản ứng viên, thiết bị, số ca đạt/không đạt/bị chặn, vấn đề tồn, trách nhiệm xử lý, điều kiện phát hành và liên kết gói bàn giao.
