# SRS · Điều phối BA → Dev → QA

Bản 0.1 mô tả hành vi quan sát được cho MVP. Hai nhà cung cấp ưu tiên là Codex CLI và Claude Code. Các con số về tải, hạn mức và lưu giữ là đề xuất để Dev, QA, vận hành và chủ sản phẩm thử trong pilot.

## 1. Tác nhân và quyền

| Tác nhân | Hành động hợp lệ |
| --- | --- |
| Người quản lý đã xác thực | Tạo project thuộc quyền mình, giao bài toán, chọn agent và chính sách, trả lời, xem bằng chứng, yêu cầu sửa, dừng và tải gói bàn giao của project |
| BA | Đọc đầu bài và ngữ cảnh được cấp cho việc. Tạo đặc tả, tiêu chí có mã, ghi giả định, đặt câu hỏi, chuyển đầu vào cho Dev |
| Dev | Đọc đặc tả đã sẵn sàng, làm trong bản làm việc riêng, chạy kiểm tra được phép, xuất bản thay đổi và trả lời QA |
| QA | Đọc phiên bản Dev đã cố định, chạy kiểm tra trong môi trường thử riêng, gắn bằng chứng với từng tiêu chí. Gửi kết luận đạt, yêu cầu sửa hoặc báo chưa thể kiểm tra |
| Bộ điều phối | Xác thực sự kiện, ghi tiến độ bền vững, chuyển đúng vai, cấp lượt chạy, theo dõi giới hạn, xử lý tranh chấp, lập bản bàn giao |
| Người vận hành máy | Cấu hình thư mục gốc cho repo mới, CLI, quyền truy cập nhà cung cấp, hạn mức và kênh cảnh báo. Có số liệu vận hành theo quyền riêng |

Một CLI có thể đảm nhiệm nhiều vai. Mỗi vai có đầu vào, quyền và lịch sử riêng. Khi dùng cả hai CLI, bên nhận phải làm tiếp từ gói bàn giao của bên gửi. Vai Controller/Viewer trong terminal tiếp tục phục vụ phiên thủ công. Mọi hành động dự án được kiểm tra ở máy chủ theo chủ sở hữu, project và đối tượng cụ thể.

Pilot đề xuất dùng một chủ dự án trên máy thử. Quyền gắn với định danh của chủ dự án, ổn định qua đăng nhập lại và qua hai thiết bị. Hai người dùng chung một tài khoản có cùng quyền. Nếu pilot cần hai cá nhân có quyền duyệt khác nhau, PO mở lại quyết định D4 để bổ sung danh tính riêng và quyền theo project.

## 2. Luồng hiện tại và luồng đích

```mermaid
flowchart LR
    A["Chọn project đã cấu hình"] --> B["Mở phiên CLI"]
    B --> C["Người dùng đọc terminal"]
    C --> D["Chọn ngữ cảnh cần chuyển"]
    D --> E["Mở hoặc chuyển phiên để kiểm tra"]
    E --> F["Người dùng tự tập hợp kết quả"]
```

Luồng đích dưới đây thể hiện một công việc. Nhánh yêu cầu sửa sử dụng hạn mức của chính lần chạy.

```mermaid
flowchart TD
    P["Quản lý tạo repo Git và project"] --> T["Giao bài toán, chọn vai và hai chính sách"]
    T --> B["BA soạn đặc tả và tiêu chí"]
    B --> I{"Trao đổi với BA?"}
    I -->|Có| H["Quản lý trả lời và chốt đầu bài"]
    I -->|Giao trọn| A["BA ghi giả định trong phạm vi"]
    H --> D["Dev làm trên bản riêng"]
    A -->|Đủ điều kiện| D
    A -->|Thiếu quyền hoặc cần đổi phạm vi| X
    D --> Q["QA kiểm tra bản Dev đã cố định"]
    Q --> V{"Đủ bằng chứng và đạt?"}
    V -->|Cần sửa và còn lượt| D
    V -->|Thiếu điều kiện hoặc hết lượt| X["Tạm chặn và nêu cách xử lý"]
    V -->|Đạt| G{"Chính sách bàn giao?"}
    G -->|Tự bàn giao| F["Lưu gói bàn giao cho phiên bản đã kiểm tra"]
    G -->|Người quản lý duyệt| U["Hộp chờ hiện kết quả và bằng chứng"]
    U -->|Duyệt| F
    U -->|Yêu cầu sửa và còn lượt| D
    U -->|Cần sửa nhưng hết lượt| X
```

### Bốn tổ hợp người dùng có thể chọn

| Bắt đầu | Khi QA đạt | Điểm cần người quản lý trong luồng bình thường |
| --- | --- | --- |
| Trao đổi với BA | Tôi duyệt | Chốt đặc tả đầu vào một lần, duyệt đúng bản QA đã kiểm tra một lần |
| Trao đổi với BA | Tự bàn giao | Chốt đầu bài, sau đó nhận gói hoàn chỉnh |
| Giao trọn quy trình | Tôi duyệt | BA tự ghi giả định, người quản lý chỉ cần xem kết quả cuối |
| Giao trọn quy trình | Tự bàn giao | Người quản lý giao bài toán một lần và có thể đóng trình duyệt. Hệ thống chỉ dừng để xử lý ngoại lệ vượt quyền hoặc điều kiện thực hiện |

Các lựa chọn và phân vai được chụp lại khi gửi. UI hiển thị một câu xác nhận “BA sẽ … · Khi QA đạt, hệ thống sẽ …” ngay bên nút giao việc. Mọi thay đổi có ảnh hưởng đến phạm vi sau khi chạy phải gắn với lần sửa được ghi nhận hoặc lần chạy mới.

## 3. Use case

| Mã | Tác nhân, kích hoạt, điều kiện trước | Luồng chính và kết quả quan sát được | Nhánh thay thế |
| --- | --- | --- | --- |
| UC01 | Quản lý đã đăng nhập chọn Tạo project, máy chủ có vùng lưu trữ cho phép | Nhập tên và xác nhận mã repo → tạo repo Git cục bộ có mốc cơ sở → đăng ký chủ sở hữu → project sẵn sàng để giao việc | Trùng mã trả thông báo. Nếu repo đã tạo nhưng ghi project lỗi, hiển thị đang đối soát, tiếp tục đúng yêu cầu cũ |
| UC02 | Quản lý mở project sẵn sàng, có adapter phù hợp | Nhập bài toán → xác nhận ba vai, chế độ đầu vào và cách bàn giao → nhận mã việc và trạng thái xếp hàng | Thiếu bài toán, agent hết quyền, hàng đợi đầy hoặc bấm hai lần. UI giữ phần nhập và cho biết công việc nào đã được ghi nhận |
| UC03 | BA nhận việc | Xuất bản đặc tả gồm mục tiêu, giả định, tiêu chí có mã. Theo chế độ đã chọn, xin chốt đầu bài hoặc tự bàn giao cho Dev | Được hỏi trong chế độ trao đổi. Trong chế độ giao trọn, tự chọn phương án đảo ngược được trong phạm vi. Thiếu điều kiện thiết yếu thì nêu đúng quyết định đang thiếu |
| UC04 | Dev nhận đặc tả đã sẵn sàng, QA nhận bản sửa | Dev tạo phiên bản và gửi tham chiếu → QA xác nhận nhận, kiểm tra, đính bằng chứng → nếu cần, yêu cầu Dev sửa và kiểm tra lại | Gói sai phiên bản bị từ chối. Hai agent bất đồng thì ghi tiêu chí đang tranh luận, lý do và số lượt còn lại. Hết lượt chuyển tạm chặn |
| UC05 | QA đạt, chủ dự án mở kết quả hoặc chính sách tự bàn giao có hiệu lực | Lập manifest và gói cho đúng phiên bản. Với duyệt tay, hiển thị tóm tắt, tiêu chí, giới hạn, bản thay đổi và quyết định. Sau chấp thuận mới công bố gói cuối | Yêu cầu sửa phải có lý do. Quyết định từ tab cũ được trả về bản hiện tại. Lỗi đóng gói giữ lại báo cáo QA để tiếp tục |
| UC06 | Quản lý mất mạng, muốn dừng, hoặc vận hành khởi động lại worker | Hệ thống phục vụ tiến độ đã ghi. Worker thu hồi quyền bước cũ, đối soát tác dụng đã xảy ra. Yêu cầu dừng ngăn cấp bước mới và trả trạng thái thật | Chưa rõ CLI cũ đã ghi gì thì tạm chặn để đối soát. Kết quả đến muộn được lưu làm dấu vết và không được bàn giao |

## 4. Yêu cầu chức năng

| Mã | Yêu cầu nghiệm thu được |
| --- | --- |
| F01 | Tạo repo Git riêng trong vùng do chủ máy cấp, có mốc Git ban đầu và project thuộc người tạo. Mã đề xuất từ tên, cho sửa trước khi tạo, 2–48 ký tự gồm chữ thường Latin, số và gạch ngang, bắt đầu/kết thúc bằng chữ hoặc số. Cùng yêu cầu gửi lại nhận cùng project. Cùng mã nhưng ý định mới báo xung đột. Không nhận đường dẫn máy chủ từ form |
| F02 | Danh mục hiển thị loại CLI, phiên bản đã xác minh, thời điểm kiểm tra, số lượt đang hoạt động và tình trạng sẵn sàng, thiếu cấu hình, hết quota hoặc tạm dừng nhận việc. Chủ máy quản lý cấu hình runner. Người dùng chọn agent mặc định cho ba vai hoặc đổi theo vai. Chỉ nhận một vai khi adapter đáp ứng quyền và khả năng của vai đó |
| F03 | Form yêu cầu project sẵn sàng và bài toán có nội dung. Gợi ý tiêu chí đầu tiên là tùy chọn. Trước khi gửi phải thấy BA, Dev, QA, hai chính sách và hạn mức. Gửi thành công trả mã việc và lần chạy. Một khóa gửi lại với dữ liệu khác phải báo xung đột |
| F04 | Đặc tả BA gồm mục tiêu, phạm vi, giả định và các user story trong bản giao, mỗi story có tiêu chí đánh mã và điều kiện đạt. Với bài toán rộng, BA phân rã thành các phần có thể kiểm tra và ghi phụ thuộc. Nếu cần thu hẹp mục tiêu để vừa hạn mức, BA nêu phần đề nghị dời và xin quyết định. Chế độ trao đổi gom câu hỏi thành một lượt ngắn. Chế độ giao trọn chuyển tự động khi đủ điều kiện |
| F05 | Dev chỉ ghi bản làm việc riêng của lần chạy, cố định đầu ra bằng tham chiếu Git và mã phiên bản. Bàn giao kèm thay đổi, kết quả kiểm tra của Dev và điểm còn nghi ngờ. Có thể truy từ đầu ra về đặc tả BA mà Dev đã nhận |
| F06 | Cho chuyển giao, hỏi/đáp theo luồng, yêu cầu sửa và xác nhận nhận giữa các vai đã phân công. Máy chủ lưu tin trước khi phát cho bên nhận. Nội dung gắn với phiên bản, có thứ tự và được ràng buộc với đúng project, việc, lần chạy và vai |
| F07 | QA đưa kết luận cho từng tiêu chí BA của đúng phiên bản Dev. Mỗi tiêu chí có kết quả đạt, không đạt hoặc chưa kiểm tra được, dẫn chứng và cách tái kiểm. Chỉ khi tất cả tiêu chí bắt buộc đạt mới được chuyển sang bàn giao |
| F08 | Tự bàn giao hoặc chờ duyệt theo lựa chọn đã lưu. Chấp thuận gắn với đúng bản báo cáo và bản thay đổi. Gói tải về có manifest, nguồn Git đủ để dựng lại độc lập với remote, mốc cơ sở và mốc đã kiểm, bản thay đổi, đặc tả, bằng chứng QA và ghi chú phát hành. Hướng dẫn đi từ repo sạch tới kết quả kiểm tra chính, nêu giới hạn và cách quay lại. Lỗi tạo gói có thể thử tiếp trên cùng đầu ra |
| F09 | Web có danh sách theo project, hộp chờ ưu tiên việc cần xử lý, chi tiết theo vai, trao đổi và kết quả. Mở lại liên kết vào đúng việc sau đăng nhập, đồng bộ từ mốc sự kiện đã thấy. Mất mạng hiển thị dữ liệu cũ kèm thời điểm, giữ nội dung đang nhập trong tab và khóa các quyết định cần server |
| F10 | Dừng có xác nhận. Hệ thống phân biệt đang dừng, đã dừng và chưa xác định được tác dụng. Restart phục hồi từ điểm ghi nhận an toàn. Người dùng có thể mở lần chạy kế tiếp từ việc đã dừng/lỗi với liên kết ngược về lịch sử |
| F11 | Kiểm tra giới hạn số CLI đồng thời, hàng đợi, lượt gọi và thời gian xử lý. Hiển thị mức đã dùng và lý do tạm chặn. Chỉ hiển thị usage/chi phí khi adapter cung cấp dữ liệu tương ứng. Khi tài nguyên bận, xếp hàng hoặc trả thời điểm thử lại |
| F12 | Kiểm tra quyền ở mỗi thao tác và mọi lần tải hiện vật. Ghi ai giao, chính sách, phiên bản đầu vào/đầu ra, thời điểm, chuyển trạng thái và người duyệt. Thông báo chỉ dẫn về việc để đọc sau khi xác thực. Quyền terminal thủ công vẫn áp dụng cho chức năng hiện tại |

## 5. Dữ liệu và hợp đồng bàn giao

| Đối tượng | Dữ liệu tối thiểu và quan hệ |
| --- | --- |
| Project / repo | ID ổn định, chủ sở hữu, mã repo, trạng thái khởi tạo, mã yêu cầu tạo, tham chiếu repo cục bộ và mốc cơ sở. Đường dẫn vật lý thuộc máy chủ |
| Công việc / lần chạy | ID việc, project, đầu bài, chủ sở hữu. Mỗi lần chạy có ID riêng, chính sách đã chọn, ba phân vai, hạn mức, trạng thái, bước hiện tại, bản ghi cuối và lần chạy trước nếu có |
| Bước / lần thử | Vai, số lần thử, adapter và phiên bản, quyền được cấp, mã giữ quyền của worker, thời điểm, nguyên nhân kết thúc, tham chiếu đầu vào/đầu ra. Một lần chạy có tối đa một vai được cấp lượt thực thi tại một thời điểm trong MVP |
| Tin nghiệp vụ | ID tin, project, việc, lần chạy, bước, vai gửi và nhận, loại, số thứ tự do máy chủ cấp, ID tin gốc nếu trả lời, tham chiếu hiện vật, nội dung ngắn, trạng thái đã ghi/đã nhận/đã xử lý |
| Hiện vật / quyết định | Đặc tả BA, thay đổi Dev, báo cáo QA, gói cuối có ID và phiên bản bất biến. Quyết định lưu người hoặc chính sách đã quyết, phiên bản đích, lý do, thời gian và revision công việc khi quyết định |

**Ví dụ cho Dev và QA.** BA gửi Dev đặc tả v1 với AC-01 “đổi bộ lọc trạng thái rồi tải lại trang, bộ lọc vẫn giữ nguyên”. Dev gửi QA bản sửa v1 cùng mốc Git và hướng dẫn. QA trả lời đúng tin đó với AC-01 chưa đạt trên màn hình 360 px và đính bằng chứng. Dev gửi bản sửa v2. QA chạy lại trên v2, kết luận đạt với bằng chứng mới. Trên điện thoại, người quản lý thấy v2 chờ duyệt và vẫn mở được lý do v1 bị trả về.

### Gói bàn giao mẫu để duyệt phạm vi

| Thành phần | Ví dụ nội dung cần cho người nhận |
| --- | --- |
| `manifest.json` | Project “Sổ công việc”, lần chạy 07, đặc tả v1, mốc cơ sở B0, mốc đã kiểm D2, cây Git đầu ra, chính sách duyệt và quyết định. B0/D2 là ký hiệu minh họa. Bản thật lưu định danh Git đầy đủ và mã SHA-256 của các tệp đi kèm |
| `nguon.bundle` | Gói Git tự chứa mốc cơ sở và bản ứng viên. Người nhận có thể khôi phục bản đã kiểm ngay cả khi project chưa có remote. Chỉ xuất ref cần cho bản bàn giao và lịch sử Git mà người nhận được phép đọc |
| `dac-ta.md` | Story thêm việc, lọc theo trạng thái, giữ bộ lọc sau tải lại. Mỗi tiêu chí có ID, ví dụ và giả định đã thống nhất |
| `thay-doi.patch` | Phần thay đổi từ B0 đến D2, đủ tái tạo nội dung trên repo sạch tại B0. Khi mốc đích của người nhận khác B0, hiển thị khác biệt và yêu cầu kiểm tra lại trước khi tích hợp |
| `bao-cao-qa.md` và bằng chứng | AC-01, AC-02 gắn với D2, thiết bị/dữ liệu đã dùng, kết quả thực tế, bằng chứng, phạm vi chưa kiểm. Bản từng bị trả về vẫn có dấu vết |
| `ghi-chu-phat-hanh.md` | Thay đổi người dùng nhìn thấy, phần việc hoãn và cách quay về mốc trước. Với project web mẫu, ghi phiên bản công cụ, cách cài phụ thuộc, dựng và chạy từ repo sạch, thao tác thử trên điện thoại và kết quả mong đợi. Ghi tham chiếu cùng mã kiểm tra toàn vẹn nếu phạm vi đã chốt yêu cầu bàn giao bản đã build |

Người nhận thử gói “Sổ công việc” bằng cách áp dụng bản thay đổi lên bản sạch B0, đối chiếu cây nội dung với D2 rồi dựng và mở web theo hướng dẫn. Họ thêm một việc, đánh dấu hoàn thành, đổi bộ lọc và tải lại trang. Bộ lọc phải được giữ và danh sách hiện đúng trạng thái theo đặc tả. Mỗi project chọn phép thử tương ứng với thay đổi đã giao.

Để review chính cấu trúc này trước khi tích hợp CLI, dùng gói đã chuẩn bị từ wireframe. Người nhận giải nén, đọc `ghi-chu-phat-hanh.md`, khôi phục web và tự thử tình huống QA trả v1, nhận lại v2. Manifest của mẫu ghi rõ nguồn bằng chứng và để trống người ký nghiệm thu. [Tải gói minh họa](goi-ban-giao-mau.zip)

| Loại tin | Người nhận và tác dụng |
| --- | --- |
| Bàn giao | BA → Dev hoặc Dev → QA. Bên nhận xác nhận đã nhận và lấy hiện vật từ kho của cùng project. Độc lập với việc trình duyệt của chủ dự án đang mở |
| Câu hỏi / trả lời | Dev hoặc QA hỏi vai sở hữu quyết định qua cùng một luồng. BA trả lời từ phạm vi đã chốt. Quyết định làm đổi phạm vi được chuyển cho quản lý. Chỉ đánh thức một vai khi tin cần hành động |
| Yêu cầu sửa / kết luận | QA → Dev khi nêu được tiêu chí chưa đạt. QA → điều phối khi có kết luận đủ bằng chứng. Duyệt của người quản lý là lệnh riêng có kiểm tra quyền |

## 6. Vòng đời và quy tắc nghiệp vụ

Project đi từ **Đang tạo → Sẵn sàng**. Nếu một bước đã xảy ra nhưng kết quả lưu chưa rõ, project chuyển **Cần đối soát**. Người dùng thử lại bằng cùng yêu cầu. Chỉ dùng lại thư mục đã được ghi nhận thuộc chính yêu cầu đó. Thư mục có sẵn khác chủ hoặc khác ý định tạo gây xung đột và giữ nguyên dữ liệu.

| Trạng thái lần chạy | Sự kiện ra hợp lệ |
| --- | --- |
| Xếp hàng | Cấp quyền xử lý → Đang chạy. Hủy → Đã dừng nếu chưa cấp quyền |
| Đang chạy | Hoàn thành bước → xếp hàng bước kế tiếp. Cần chủ dự án → Chờ đầu bài hoặc Chờ duyệt. Thiếu điều kiện → Tạm chặn. Lỗi xác định và hết phương án → Thất bại. Dừng → Đang dừng. Đóng gói thành công theo chính sách → Đã bàn giao |
| Chờ đầu bài | Người có quyền chốt đặc tả → xếp hàng Dev. Yêu cầu cập nhật đặc tả → xếp hàng BA. Hủy → Đã dừng |
| Chờ duyệt | Duyệt bản hiện hành → xếp hàng đóng gói. Yêu cầu sửa có lý do và còn lượt → xếp hàng Dev, hết hiệu lực báo cáo cũ. Hủy → Đã dừng |
| Tạm chặn | Điều kiện được khắc phục và tác dụng cũ đã đối soát → xếp hàng bước an toàn. Hết hạn mức cố định → cho dừng và tạo lần chạy kế tiếp. Có tiến trình chưa xác định → thực hiện quy trình dừng/đối soát |
| Đang dừng | Xác nhận worker/CLI đã dừng → Đã dừng. Quá hạn mà tiến trình chưa rõ → Tạm chặn, hiện lý do và giữ khóa ghi |
| Đã bàn giao / Đã dừng / Thất bại | Lịch sử chỉ đọc. Chủ dự án có thể tạo lần chạy mới liên kết kết quả cũ |

| Quy tắc | Ứng xử và ngoại lệ |
| --- | --- |
| R01 · Sở hữu | Agent chỉ nhận tài nguyên được cấp cho vai trong lần chạy. Sao chép ID, URL hoặc nội dung chỉ dẫn từ project khác không làm phát sinh quyền |
| R02 · Chống lặp | Tạo project/việc, gửi tin, chuyển bước, duyệt và đóng gói đều có khóa ý định bền vững. Phát lại cùng nội dung trả kết quả cũ. Va chạm nội dung được báo rõ |
| R03 · Thứ tự | Số thứ tự sự kiện tăng trong từng lần chạy. Tin trùng chỉ xác nhận lại. Bên nhận bị hụt sự kiện tải lại từ điểm đã xác nhận. Tin đến sau khi bước đóng chỉ xuất hiện trong lịch sử |
| R04 · Phạm vi ghi | Một bên ghi trong bản làm việc của mỗi lần chạy. QA đọc bản cố định và dùng thư mục tạm để tạo kết quả kiểm thử. Repo chính được bảo vệ khỏi thao tác đang thử hoặc đã dừng |
| R05 · Quyền tự quyết | BA được ghi giả định đảo ngược trong phạm vi. Việc cần quyền chưa cấp, thông tin bắt buộc hoặc mở rộng phạm vi chuyển tạm chặn với quyết định cụ thể. Tin của agent được xử lý như dữ liệu |
| R06 · Chất lượng | Exit code thành công là tín hiệu kỹ thuật. Kết luận bàn giao còn đòi đúng đặc tả, phiên bản, đủ bằng chứng và chính sách duyệt. QA chưa chạy được test thì ghi nguyên nhân và chặn bàn giao |
| R07 · Bản cũ | Lệnh duyệt kèm revision mong đợi và ID bản QA. Nếu tab khác đã sửa/dừng/duyệt, trả trạng thái hiện hành. Áp dụng đúng một quyết định cho mỗi bản |
| R08 · Giới hạn | Đề xuất tối đa 8 lượt gọi CLI, 30 phút xử lý chủ động cộng dồn và 1 vòng sửa cho một lần chạy. Dừng bộ đếm thời gian khi xếp hàng hoặc chờ người. Mỗi lần gọi có thể phát sinh phí đều chiếm một lượt, kể cả khi kết quả chưa rõ. QA và người duyệt dùng chung giới hạn vòng sửa |
| R09 · Phục hồi | Chỉ tự thử lại lỗi tạm thời đã biết là an toàn, tối đa một lần có khoảng chờ và còn ngân sách. Khi restart, ngừng cấp lượt mới, ghi checkpoint, đối soát tiến trình và hiện vật. Chưa rõ tác dụng thì khóa bước và chuyển vận hành xử lý |
| R10 · Bàn giao | Gói kết quả trỏ đến thay đổi và báo cáo QA cùng phiên bản. Chỉ công bố sau khi lưu trọn gói. Một lần chạy khác hoặc retry đóng gói không thể ghi đè bản đã bàn giao |

## 7. Năng lực CLI và câu hỏi tích hợp

Danh mục nghiệp vụ dùng các khả năng “nhận đầu vào”, “trả kết quả có cấu trúc”, “cô lập quyền”, “dừng/đối soát”, “báo lỗi và usage”. Tài liệu hãng xác nhận có đường chạy bằng chương trình. Việc chứng nhận adapter trên máy pilot là đầu việc của Dev và QA.

| CLI | Bằng chứng về giao diện hãng | Phạm vi pilot |
| --- | --- | --- |
| Codex CLI | Chế độ chạy không tương tác có luồng sự kiện JSON Lines. [Tài liệu OpenAI](https://developers.openai.com/codex/noninteractive/) | Bắt buộc thử BA/Dev/QA, nhận biết hoàn tất/lỗi, giới hạn quyền và hủy tiến trình |
| Claude Code | Chế độ print nhận yêu cầu từ chương trình, hỗ trợ đầu ra có cấu trúc. [Tài liệu Anthropic](https://code.claude.com/docs/en/headless) | Bắt buộc cùng bộ kiểm tra, chứng minh nhận bàn giao từ Codex và gửi được phản hồi ngược lại |
| OpenCode | Có luồng chạy prompt ngoài giao diện terminal tương tác. [Tài liệu OpenCode](https://opencode.ai/docs/cli/) | Giai đoạn mở rộng. Đo năng lực trên đúng phiên bản trước khi cho dùng |
| AGY | Nếu tên này chỉ Google Antigravity CLI, hãng mô tả chế độ headless và đầu ra có cấu trúc. [Tài liệu Google](https://antigravity.google/docs/cli/headless/) | Giai đoạn mở rộng. Xác nhận đúng bản phân phối và tài khoản dùng cho môi trường đích |

Thử trên repo dữ liệu mẫu và tài khoản được phép. Dev ghi tên/phiên bản CLI, quyền hiệu lực, xác thực hết hạn, quota, tạm dừng, đầu ra sai định dạng, thời gian hoàn tất và khả năng tra cứu một lần gọi đã mất kết nối. Dùng bộ chuyển đổi theo CLI để ánh xạ kết quả về các sự kiện nghiệp vụ. Khi năng lực cần cho một vai chưa được xác minh, danh mục giải thích lý do vai đó chưa sẵn sàng.

## 8. Phi chức năng và ảnh hưởng hệ thống đang chạy

| Mã | Đề xuất kiểm chứng trong pilot |
| --- | --- |
| N01 · Web mobile | Mục tiêu tiếp cận WCAG 2.2 AA cho hành trình giao, theo dõi và duyệt việc. Ở 320, 360, 390, 430 CSS px và chiều ngang, trang chính không tràn ngang, chữ phóng to 200% vẫn đọc/chọn được. Vùng chạm tối thiểu 44 × 44 CSS px, có nhãn, focus và trạng thái bằng chữ. Kiểm tra tương phản, thông báo trạng thái, bàn phím và vùng an toàn trên Chrome Android, Safari iOS. [Quy ước UI/UX và cách đo](mobile.md) |
| N02 · Phản hồi | Với 20 trình duyệt quan sát, 100 việc/project và 1.000 sự kiện/việc, p95 xác nhận đã nhận thao tác dưới 2 giây, sự kiện đã lưu xuất hiện dưới 3 giây trong mạng thử RTT 150 ms. Thời gian mô hình sinh kết quả được đo riêng. Lịch sử phân trang 50 sự kiện/lần |
| N03 · Tải có giới hạn | Một lần chạy có một CLI hoạt động. Tổng CLI tự động và PTY thủ công cùng chia ngân sách máy. Đề xuất pilot tối đa 2 CLI tự động trong tổng 3 tiến trình trên máy thử, 20 việc xếp hàng. Bước chờ con người trả lại slot. Cấp lượt theo thứ tự sẵn sàng trong giới hạn chung, tránh giành lại PTY đang hoạt động. Khi đầy, API trả lý do và hướng thử lại. Màn hình vẫn đọc và dừng được việc |
| N04 · Bền vững | Thao tác báo đã nhận phải tìm lại được sau restart. Dừng cấp việc khi shutdown, thu hồi lease của worker cũ, kiểm tra tiến trình trước khi cấp lại. Đề xuất phát hiện mất worker trong 60 giây, trạng thái chờ đối soát hiển thị trong 2 phút |
| N05 · Bảo mật và dữ liệu | Áp dụng lớp xác thực Web CLI và lớp Hub khi bật. Kiểm tra cùng nguồn khi ghi. Gói gửi nhà cung cấp chỉ chứa dữ liệu cần cho vai và project đã cho phép. Khóa truy cập do máy chủ quản lý. Escape nội dung agent trên web. Audit dùng định danh và trạng thái. Đề xuất giữ trao đổi vận hành và bằng chứng tạm 30 ngày kể từ khi lần chạy kết thúc. Gói đã bàn giao giữ bản sao các bằng chứng cần để kiểm lại theo thời hạn chủ dự án xác nhận |
| N06 · Vận hành | Theo dõi độ sâu/tuổi hàng đợi, lượt gọi, lỗi provider, lần chạy chặn, tỷ lệ QA trả về, lỗi đóng gói. Có người phụ trách và liên kết về việc. Mở tính năng theo project, thử trên repo mới, có thể tắt nhận việc mới và bảo toàn kết quả đã công bố. Kiểm thử hồi quy login, nhiều phiên, reconnect và quyền Viewer |
