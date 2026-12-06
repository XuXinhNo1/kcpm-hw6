# Sinh 35 ca kiểm thử API và xuất Excel

## Cách giao việc

Gửi file này cho agent cùng tên endpoint hoặc cặp phương thức HTTP và đường dẫn. Câu kích hoạt mẫu:

> Sử dụng skill này để test API cho endpoint login.

**Đầu ra của lời gọi này là một file `.xlsx` chứa đúng 35 ca cho một endpoint.** Khi nhận câu kích hoạt, hãy tự tạo file, kiểm tra nội dung rồi trả đường dẫn đến file. Dùng tiếng Việt theo mặc định. Mỗi ca dùng dữ liệu giả hoặc fixture thử nghiệm. Ở bước thiết kế này, giữ trạng thái `NOT RUN` và chỉ mô tả ca trong Excel.

## 1. Xác định endpoint và nguồn

1. Dùng đặc tả mà người dùng đính kèm hoặc tài liệu trong repo hiện tại. Nếu repo là EShop, dùng đặc tả API và phần FR, SEC liên quan. [Đặc tả API EShop](../eshop-sut/api_specification.md) · [Yêu cầu EShop](../eshop-sut/README.md)
2. Chuyển tên nghiệp vụ như `login` thành đúng phương thức và đường dẫn đã được ghi trong tài liệu. Hỏi thêm khi có nhiều endpoint cùng nghĩa hoặc nguồn hiện có chưa đủ để xác định hợp đồng API.
3. Trích định dạng request, trường bắt buộc, điều kiện xác thực, vai trò, trạng thái, dữ liệu mẫu và phản hồi đã được mô tả. Ghi nguồn theo mục tài liệu cho từng ca. Nếu người dùng chỉ gửi file này và gọi `login` mà chưa chỉ định hệ thống khác, dùng bản tóm tắt EShop ở cuối file.

## 2. Sinh đúng 35 ca

1. Đề xuất ca theo ba nhánh của sơ đồ. **Đầu vào** xét dữ liệu hợp lệ, thiếu trường, giá trị rỗng, sai kiểu và biên có căn cứ. **Trạng thái, vai trò, dữ liệu chuẩn bị** xét khác biệt nghiệp vụ trên fixture thử nghiệm. **Phản hồi** kiểm tra mã HTTP, cấu trúc và bất biến có trong hợp đồng.
2. Với mỗi ca, ghi điều kiện ban đầu, dữ liệu cụ thể, thứ tự bước và dấu hiệu có thể dùng để xác minh. Ưu tiên mỗi ca kiểm tra một điều kiện chính. Khi xét riêng một trường không hợp lệ, giữ các đầu vào khác hợp lệ để xác định nguyên nhân.
3. Đối chiếu kỳ vọng với nguồn. Với quy tắc hoặc mã HTTP chưa được tài liệu xác định, ghi **Cần làm rõ**, nêu điều cần quan sát và câu hỏi cần xác nhận. Dùng fixture đã chuẩn bị sẵn khi ca cần một trạng thái đặc biệt. Giới hạn danh mục ở kiểm thử chức năng và kiểm tra quy tắc phòng vệ bằng dữ liệu mẫu.
4. Gộp các ca cùng mục tiêu, tiền điều kiện và phép xác minh. Chọn đúng **35 ca có mục đích riêng**. Giữ cả ca đã đủ căn cứ và ca cần làm rõ trong danh mục để sinh viên rà soát. Khi tài liệu quy định một thuộc tính ở giao diện, chỉ dùng nó làm tiêu chí API nếu có nguồn xác nhận phạm vi backend.

## 3. Tạo workbook

Đặt tên file `Test_Cases_<MÃ_ENDPOINT>.xlsx`, ví dụ `Test_Cases_LOGIN.xlsx`. Nếu người dùng đưa mẫu Excel, dùng các cột tương ứng trong mẫu. Nếu cần tạo mới, dùng hai tab:

- **Tổng kết** ghi endpoint, nguồn tài liệu, tổng số 35 ca và số ca cần làm rõ.
- **Test Cases** có một hàng tiêu đề và 35 hàng dữ liệu, mỗi hàng một ca. Dùng bộ lọc và xuống dòng trong các ô có nhiều bước hoặc dữ liệu.

| Cột trong tab Test Cases | Cách điền |
| --- | --- |
| Mã ca, Endpoint | Mã có thứ tự từ `<MÃ_ENDPOINT>-001` đến `<MÃ_ENDPOINT>-035`. Endpoint ghi đủ phương thức HTTP và đường dẫn. |
| Nhóm, Mục tiêu, Nguồn | Ghi nhóm kiểm thử, mục tiêu phân biệt của ca và mục trong đặc tả hoặc yêu cầu nghiệp vụ. |
| Tiền điều kiện, Dữ liệu thử, Bước kiểm thử | Nêu trạng thái hoặc fixture cần chuẩn bị, giá trị đầu vào và các bước để người khác thực hiện. |
| Kết quả mong đợi, Ghi chú | Ghi điều kiện kiểm chứng được. Với ca **Cần làm rõ**, ghi hành vi cần quan sát và điều kiện chưa đủ căn cứ. |
| Nhãn audit, Kết quả chạy, Kết quả thực tế, Bằng chứng | Để trống nhãn audit cho sinh viên. Ghi `NOT RUN` ở kết quả chạy và để trống hai cột kết quả thực tế và bằng chứng. |

## 4. Kiểm tra trước khi giao file

- Mở lại workbook và xác nhận file có đúng 35 hàng ca, 35 mã riêng biệt và cùng endpoint đã chọn.
- Kiểm tra mỗi ca có nguồn, mục tiêu, dữ liệu thử, bước thực hiện và kỳ vọng hoặc câu hỏi cần làm rõ. So sánh mục tiêu và dữ liệu giữa những ca gần giống nhau để loại trùng.
- Kiểm tra tab Tổng kết khớp với tab Test Cases và các ô nhiều dòng đọc được. Trả link đến file Excel đã lưu, kèm tên endpoint và số ca.

## Nguồn tối thiểu đi kèm cho ví dụ EShop login

Dùng phần này nếu chỉ có README và người dùng giao endpoint `login` của EShop. Ưu tiên tài liệu đầy đủ khi repo có sẵn.

| Nguồn | Nội dung dùng để thiết kế ca |
| --- | --- |
| API Specification §1.2 | `POST /api/login` nhận JSON có `email` và `password` dạng chuỗi. Phản hồi thành công HTTP 200 có chuỗi JWT `token` và thông tin `user`. |
| FR-02 trong README EShop | Người dùng nhập email và mật khẩu. Sau một lần đăng nhập sai, bộ đếm tăng đúng một. Tài khoản bị khóa tạm thời 30 giây trong môi trường demo khi sai từ ba lần liên tiếp. Thông báo thất bại cần phù hợp và giữ kín chi tiết nguyên nhân. |
| FR-02 về giao diện | `type="email"` thuộc trường email ở giao diện. Tài liệu tóm tắt chưa xác định mã HTTP lỗi, chuẩn hóa email hoặc các trường con bắt buộc của `user`. |

Ví dụ fixture cho các ca login là một tài khoản mẫu hoạt động và một tài khoản mẫu đang bị khóa. Dùng email mẫu như `qa-login@example.test` cùng mật khẩu thử do ca khai báo. Với ca đo bộ đếm, dùng fixture có giá trị ban đầu đã biết và mô tả phép so sánh trước và sau.

## Tài liệu thiết kế

[Sơ đồ Mermaid đã xuất ảnh](generator-design.png) · [Pseudocode](generator-pseudocode.md)

Workbook là đầu ra ở bước sinh ca và là đầu vào cho bước sinh viên rà soát trong sơ đồ. Sau khi duyệt, các ca đủ điều kiện có thể được xuất sang collection. Kết quả Newman và bằng chứng được gắn theo mã ca ở lượt thực thi riêng.
