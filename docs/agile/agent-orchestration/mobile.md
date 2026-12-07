# Đặc tả trải nghiệm web trên điện thoại

## Material UI trên Server Hub

Trang `/agent-work/` dùng React và Material UI. Thanh ứng dụng, điều hướng, biểu mẫu, nhóm lựa chọn và hộp thoại dùng component MUI. Bố cục dùng thanh điều hướng dưới trên điện thoại và thanh bên trên desktop. Form giao việc dùng mẫu hai bước của luồng Checkout. [Mẫu Dashboard và Checkout chính thức](https://mui.com/material-ui/getting-started/templates/)

Người quản lý nhập đề bài ở bước **Bài toán**. Ở bước **Cách thực hiện**, mỗi lựa chọn mô tả ngay hành động tiếp theo. Có thể chạm vào cả dòng, dùng phím mũi tên trong từng nhóm hoặc mở **Phân vai agent** để đổi từng vai hay dùng một CLI cho cả ba. Lựa chọn duyệt do người dùng đặt được giữ khi đổi cách bắt đầu. Nút Giao việc và tóm tắt cho biết khi nào phải quay lại Hộp chờ.

![Hai bước của màn hình giao việc bằng MUI ở 390 CSS px](mui-mobile-preview.png)

Chạy `npm run build` để tạo bundle riêng cho trang Điều phối. Trang lấy script qua chính Server Hub sau đăng nhập. Các mẫu và phép đo dưới đây ghi lại quyết định ở phiên bản wireframe trước khi áp dụng component MUI.

## Quyết định thiết kế ở bản wireframe

**Chọn Material Design 3 làm hướng dẫn thiết kế, WCAG 2.2 mức AA làm mục tiêu tiếp cận và bộ component hiện có của repo để dựng web.** Người quản lý thường mở điện thoại để giao một việc hoặc xử lý một quyết định. Họ cần nhận ra đúng project, phiên bản và nút hành động ngay cả khi chỉ quay lại vài phút giữa hai bước chạy. Material hướng dẫn cách tổ chức điều hướng, hành động và trạng thái. WCAG cho QA tiêu chí để kiểm tra cả hành trình bằng cảm ứng, bàn phím và trình đọc màn hình. [Material Design 3](https://m3.material.io/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

| Phương án đã xem | Mức phù hợp với repo |
| --- | --- |
| Material Design 3 với component của repo | Cả Hub HTML và Web CLI React dùng được cùng màu, kiểu chữ, trạng thái và cách điều hướng. Có thể áp dụng từng màn hình. Đây là phương án đề xuất cho MVP. [Hệ thống component của Google](https://developer.android.com/design/ui/mobile/guides/components/material-overview) |
| Material UI của MUI | Bộ component React dựng sẵn. Tài liệu MUI ghi rõ thư viện hỗ trợ Material Design 2. Phù hợp cho màn hình React cần nhiều component có sẵn. Áp dụng riêng ở Web CLI vẫn cần duy trì cách thể hiện tương ứng ở Hub HTML. [Tổng quan của MUI](https://mui.com/material-ui/getting-started/) |
| Ant Design Mobile | Bộ component React chuyên cho web di động. Đáng cân nhắc nếu sau này sản phẩm tập trung vào một frontend React và cần nhiều mẫu nhập liệu di động. Pilot chủ yếu dùng nút, radio, danh sách và hộp thoại đã có cách dựng trong repo. [Kho chính thức của Ant Design Mobile](https://github.com/ant-design/ant-design-mobile) |

### Quy ước cho các màn hình chính

| Khi người dùng cần | Quy ước để frontend triển khai |
| --- | --- |
| Quay lại một khu vực | Thanh điều hướng dưới có ba đích ngang cấp, theo thứ tự **Công việc · Hộp chờ · Agent**. Dùng liên kết có nhãn và đánh dấu trang hiện tại. Trên danh sách, **+ Giao việc** là hành động riêng ngay phía trên thanh này. Khi nhập đề bài, chân form có **Quay lại** và **Giao việc**. [Hướng dẫn điều hướng của Google](https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns) |
| Giao bài toán | Mỗi quyết định “Cách bắt đầu” và “Khi QA đạt” dùng một nhóm radio HTML có tiêu đề. Chạm cả dòng để chọn. Dòng tóm tắt cho biết khi nào quản lý phải quay lại. Mở phần phân vai khi cần đổi CLI |
| Đọc tiến độ và duyệt | Trình bày BA → Dev → QA bằng danh sách có thứ tự, đánh dấu bước hiện tại. Ở màn hình duyệt, đặt phiên bản, tiêu chí và bằng chứng trước hành động. Nút chính ghi **Duyệt v2** khi đang xem v2. **Yêu cầu sửa** là nút phụ. **Dừng việc** ở chi tiết việc và có xác nhận |
| Dùng màn hình hẹp hoặc chữ lớn | Form một cột, nội dung cuộn riêng, nút cuối nằm trong vùng an toàn của thiết bị. Tên việc và nhãn tiếng Việt dài được xuống dòng. Cỡ chữ dùng đơn vị tương đối. Trên màn hình rộng, giữ thứ tự đọc và đủ khoảng trống để đọc bằng chứng QA |

Frontend lấy màu hành động từ `--ui-accent` và `--ui-on-accent`, màu nội dung từ `--ui-text` và `--ui-muted`, màu focus từ `--ui-focus`. Dùng cặp màu trạng thái của repo cùng nhãn chữ, ví dụ “QA chưa đạt”. React sử dụng `Button`, HTML dùng lớp `ui-button`. Cả hai dùng cùng lớp cho trường nhập, bề mặt và hộp thoại. [CSS được nhúng trong wireframe](wireframe.html)

### Đối chiếu với wireframe v0.1

| Quan sát trên theme Hub tối, đo bằng Chrome | Đề xuất để dựng |
| --- | --- |
| Trên danh sách, mục thứ tư ở thanh dưới mở form. Ở form, cùng vị trí đó trở thành nút gửi | Tách khu vực điều hướng khỏi thao tác chính như ảnh dưới. Nhãn và vị trí của ba đích chính ổn định khi người dùng chuyển khu vực |
| Trong form giao việc, viền ô nhập `#344357` trên nền trang `#0c1421` đạt **1,83:1**. Nền ô so với nền trang chỉ đạt **1,04:1** | Với ô cần viền để nhận ra vùng nhập, dùng màu viền riêng. Màu thử `#71849b` đạt **4,81:1** trên nền trang và **4,61:1** trên nền ô. Viền trang trí của thẻ dùng màu hiện có. Khi dùng theme khác, đo lại với nền thực tế. [WCAG 1.4.11 về độ tương phản thành phần](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| Chữ tiêu đề trên nền trang đạt **15,70:1**, chữ của nút Giao việc trên nền nhấn đạt **8,15:1**. Ở chiều rộng 320 và 390 px, nút Giao việc cao 46 px, nút duyệt cao 44 px | Giữ cặp màu chữ/nền này. Duy trì vùng chạm tối thiểu **44 × 44 CSS px** theo quy ước sản phẩm. WCAG 2.2 AA, tiêu chí 2.5.8, dùng mức **24 × 24 CSS px** với các ngoại lệ được quy định. [WCAG 2.5.8 về vùng chạm](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |

Phác thảo dưới đây áp dụng hai thay đổi lên màn hình Công việc và Giao bài toán. Hai màn hình đã được kiểm tra vùng chạm của các nút ở chân trang và tràn ngang ở chiều rộng 320, 360, 390 và 430 CSS px. Wireframe tương tác v0.1 bên dưới là bản dùng để đối chiếu trong buổi review.

![Phác thảo trên điện thoại. Bên trái có ba đích điều hướng và nút Giao việc riêng. Bên phải có viền ô nhập rõ hơn và hai hành động Quay lại, Giao việc.](huong-thiet-ke-mobile.png)

## Hành trình ưu tiên

Từ màn hình Công việc, quản lý tạo project rồi giao bài toán ngay trong project vừa tạo. Khi quay lại, Hộp chờ đưa họ tới đúng chỗ cần quyết định. Một thay đổi chỉ cần mở terminal để chẩn đoán khi các bằng chứng nghiệp vụ chưa đủ giải thích lỗi.

Bản dùng thử đã tích hợp vào Server Hub tại `/agent-work/`. Màn hình hẹp dùng thanh điều hướng dưới và hành động theo ngữ cảnh. Từ 900 CSS px, ba đích điều hướng chuyển sang cột trái. Theme của Điều phối quy định màu hành động, viền trường nhập, trạng thái và vùng chạm.

[Mở wireframe tương tác](wireframe.html) · [Xem ba màn hình mẫu](mobile-preview.png)

Wireframe là một tệp HTML độc lập với dữ liệu mô phỏng trong tab. Có thể mở trực tiếp trên trình duyệt hoặc đặt trên một máy chủ web tĩnh phục vụ buổi review. Mở đầu có một việc chờ duyệt, một việc chờ BA và một kết quả có lịch sử QA trả về Dev. Trong việc “Đổi tên ghi chú ngay trong danh sách”, chọn “Chạy lại tình huống QA yêu cầu sửa” để xem QA trả v1, Dev giao v2 và QA kiểm lại trước khi tự bàn giao. Gói mẫu tải về là biên bản cho buổi review. Gói Git thật và cấu trúc cần triển khai được quy định ở F08.

Tiến trình của wireframe chạy trong tab đang mở. Yêu cầu công việc tiếp tục trên máy chủ khi người quản lý đóng trình duyệt được nghiệm thu bằng U04 trên bản tích hợp.

| Màn hình | Thông tin hiện đầu tiên | Hành động chính, trạng thái và lối về |
| --- | --- | --- |
| Công việc | Project đang xem, việc cần xử lý, vai hiện tại và kết quả gần nhất | Đổi project, tạo project, giao việc hoặc chọn một việc. Project mới có lời mời giao bài toán đầu tiên |
| Tạo project | Tên và mã repo gợi ý, vị trí lưu ở mức mô tả “Git riêng trên máy chủ” | Sửa mã trước khi tạo. Báo trùng ngay cạnh trường, giữ tên và chuyển vào form giao việc của project mới khi thành công |
| Giao việc | Project, mô tả bài toán, cách bắt đầu và cách bàn giao | Mặc định phù hợp để giao việc đầu tiên. Phân vai mở rộng khi cần. Tóm tắt ai làm BA/Dev/QA và khi nào người dùng phải quay lại trước nút gửi |
| Chi tiết việc | Trạng thái bằng chữ, bước hiện tại và hành động phù hợp | Xem đầu bài, trao đổi có người gửi/nhận, phiên bản và trạng thái, kết quả QA, số lượt. Dừng qua xác nhận. Có đường về danh sách cùng project |
| Hộp chờ | Mục đang cần người quản lý, lý do và phiên bản liên quan | Trả lời BA hoặc mở bản QA chờ duyệt. Khi hết việc cần quyết định, vẫn quay về xem tiến độ được |
| Chốt đầu bài | BA đã hiểu mục tiêu thế nào, câu nào chưa rõ, tiêu chí dự kiến | Nhập một lần và chốt để giao Dev. Giữ nội dung nếu mạng lỗi. Báo rõ khi người khác/tab khác đã giải quyết |
| Kết quả và bàn giao | Phiên bản được kiểm, các tiêu chí, kết luận và giới hạn | Duyệt, yêu cầu sửa kèm lý do, hoặc tải gói khi đã bàn giao. Hành động duyệt gắn với bản hiện trên màn hình |
| Agent | Hai CLI dùng được ở pilot, khả năng theo vai và tình trạng cấu hình | Đọc trạng thái để hiểu vì sao một lựa chọn bị khóa. Các adapter tương lai được tách khỏi danh sách có thể giao việc |

## Mặc định và nội dung

- Project mới đề xuất **Trao đổi với BA** và **Tôi duyệt**. Khi người dùng chọn **Giao trọn quy trình**, gợi ý **Tự bàn giao khi QA đạt** nếu họ chưa tự chọn chính sách cuối. Một lựa chọn cuối đã được người dùng chủ động đặt có ưu tiên cao hơn gợi ý.
- Đề xuất phân vai sẵn BA Codex, Dev Claude, QA Codex để thể hiện giá trị liên nhà cung cấp. Cho đổi về một CLI cho cả ba hoặc chọn từng vai trong phần mở rộng. Khi có agent hết quyền, nêu tên vai, lý do và hành động tiếp theo.
- “Đang kiểm tra” hiển thị kèm tên vai. “Chờ tôi duyệt” hiển thị kèm phiên bản. “Tạm chặn” hiển thị lý do, ai có thể xử lý và việc có còn tiêu tốn lượt chạy hay không.
- Đầu ra ưu tiên tóm tắt, tiêu chí đạt/chưa đạt, điểm còn nghi ngờ và liên kết tới hiện vật. Danh sách trao đổi hiển thị tin nghiệp vụ. Terminal và chuỗi log kỹ thuật là thông tin chẩn đoán mở theo nhu cầu.

## Tương tác và điều kiện kiểm tra

| Tình huống | Hành vi cần có ở sản phẩm |
| --- | --- |
| Tay cầm điện thoại, màn hình nhỏ | Hành động thường dùng ở vùng thấp dễ chạm, có khoảng an toàn cạnh dưới. Nút tối thiểu 44 × 44 px. Tên việc dài xuống dòng. Mục đang chọn có cả chữ và trạng thái truy cập |
| Bàn phím ảo, xoay ngang | Trường đang nhập nhìn thấy được, cuộn tới nút gửi được, bàn phím và thanh điều hướng không che nội dung cuối. Hộp thoại trả focus về nơi mở |
| Đang tải hoặc không có việc | Hiển thị trạng thái đang tải trước khi quyết định danh sách rỗng. Với project mới, hiện hành động giao việc. Hộp chờ rỗng xác nhận không có quyết định đang chờ |
| Mạng yếu hoặc nhấn hai lần | Sau khi gửi, giữ nguyên khóa ý định đến khi biết kết quả. Nếu phản hồi bị mất, cho tra cứu và thử lại. Mất mạng hiển thị lần đồng bộ gần nhất. Quyết định ngoại tuyến chưa được tự phát lại |
| Hai thiết bị hoặc link cũ | Mở đúng project sau xác thực. Nếu bản đã thay đổi, hiện phiên bản mới và lý do nút cũ hết hiệu lực. Người dùng đọc lại thay đổi trước khi quyết định |
| Trình đọc màn hình | Form có label, nhóm lựa chọn có legend, thông báo quan trọng đọc một lần. Focus sang tiêu đề khi điều hướng, vào trường sai khi gửi lỗi. Chuỗi sự kiện kỹ thuật không chiếm focus |
| Project có nhiều việc | Danh sách phân trang, giữ project và vị trí đọc khi quay lại. Điện thoại tải tóm tắt trước và chỉ tải hiện vật lớn theo yêu cầu |

Khi nghiệm thu, QA đo tương phản tối thiểu **4,5:1** cho chữ thường, **3:1** cho chữ lớn và cho dấu hiệu thị giác cần để nhận biết control hoặc trạng thái của nó. Kiểm tra reflow ở 320 CSS px và tăng cỡ chữ 200%. Dùng Tab, các phím mũi tên trong nhóm radio và Escape trong hộp thoại. Focus phải nhìn thấy được khi bàn phím ảo hoặc thanh hành động xuất hiện. Với VoiceOver trên iOS và TalkBack trên Android, kiểm tra người dùng nghe được “QA đạt, bản v2 chờ duyệt” và việc cập nhật tiến độ vẫn cho họ đọc tiếp phần bằng chứng. [Tương phản chữ](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Focus khi có lớp che](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [Thông báo trạng thái](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Buổi thử khả dụng

Giao cùng một bài toán “giữ bộ lọc sau khi tải lại” cho người quản lý trên điện thoại. Yêu cầu họ (1) tạo project mới, (2) giao cho BA Codex, Dev Claude, QA Codex, (3) chọn hỏi đầu bài nhưng tự bàn giao, (4) quay về hộp chờ và trả lời BA, (5) chỉ ra bằng chứng QA, (6) thử luồng giao trọn nhưng duyệt tay và trả lại bản sửa. Người quan sát ghi thời gian chủ động, chỗ bấm nhầm, lúc cần hướng dẫn và câu người dùng dùng để mô tả trạng thái. Ghi riêng kết quả trên thiết bị thật với kết quả kiểm tra wireframe bằng trình duyệt mô phỏng.

Mốc G3 đề xuất là **ít nhất 4/5 người** đi từ Hộp chờ đến quyết định đúng phiên bản trong **60 giây** và chỉ ra được một tiêu chí QA, tự thao tác suốt lượt thử. U15 ghi cả kết quả thiết bị thật và trường hợp phải nhờ hướng dẫn. [Mục tiêu pilot](brd.md) · [Kịch bản nghiệm thu](validation.md)
