import { useState, useEffect, useCallback } from "react";

const ALL_QUESTIONS = [
  // === KIẾN THỨC CHUNG ===
  { id: 1, cat: "Kiến thức chung", q: "Để tắt máy tính đúng cách ta chọn:", opts: ["Tắt nguồn điện", "Bấm nút Power trên hộp máy", "Bấm nút Reset trên hộp máy", "Nhấn nút Start ở góc dưới bên trái màn hình nền và chọn mục Shutdown"], ans: 3 },
  { id: 2, cat: "Kiến thức chung", q: "Để phòng chống Virus cách tốt nhất là?", opts: ["Thường xuyên kiểm tra đĩa, đặc biệt thận trọng khi sao chép dữ liệu", "Sử dụng các chương trình cập nhật thường xuyên", "Thường xuyên lưu dữ liệu", "Sử dụng ứng dụng bảo vệ ổ đĩa"], ans: 0 },
  { id: 3, cat: "Kiến thức chung", q: "Khi đặt tên tệp hoặc thư mục trong DOS không được sử dụng các ký tự nào?", opts: [". , ? \\ / ; : = < > [ ]", "Các chữ số từ 1 đến 5", "Các chữ cái từ A đến G", "Các chữ và số đi cùng nhau"], ans: 0 },
  { id: 4, cat: "Kiến thức chung", q: "Tại sao phải định kì sử dụng công cụ chống phân mảnh đĩa cứng?", opts: ["Để ổ đĩa cứng máy tính lâu hỏng", "Để tốc độ truy xuất dữ liệu từ đĩa cứng nhanh hơn", "Để tạo ra nhiều không gian trống hơn trong đĩa cứng", "Để nén dữ liệu trong đĩa cứng tốt hơn"], ans: 1 },
  { id: 5, cat: "Kiến thức chung", q: "Virus tin học thực chất là?", opts: ["Một loại vi sinh vật sống ký sinh trên các thiết bị vật lý của máy tính", "Một kháng thể không tồn tại", "Một đoạn chương trình có kích thước lớn", "Tồn tại bên ngoài không khí"], ans: 0 },
  { id: 6, cat: "Kiến thức chung", q: "Mục đích của công việc định dạng (format) đĩa mới là gì?", opts: ["Phục hồi dữ liệu bị mất trong đĩa", "Tạo một đĩa chỉ đọc", "Tạo một đĩa để đọc và chấp nhận dữ liệu", "Làm cho nhiều người sử dụng có thể truy nhập được đĩa"], ans: 2 },
  { id: 7, cat: "Kiến thức chung", q: "Các phát biểu sau, phát biểu nào đúng về tên File?", opts: ["Tên File không được chứa khoảng trắng", "Tên File không nên có dấu tiếng Việt", "Tên File được dài trên 255 kí tự", "Tên File được chấp nhận kí tự #"], ans: 1 },
  { id: 8, cat: "Kiến thức chung", q: "Bạn nhận được email chứa tệp đính kèm lạ, bạn xử lý thế nào để đảm bảo an toàn?", opts: ["Mở tệp tin này ra để kiểm tra loại tệp tin", "Chuyển thư này cho ai đó mà bạn nghĩ có thể nhận biết được", "Quét tập tin này bằng chương trình chống virus", "Lưu bản sao tập tin này vào đĩa cứng và mở bản sao này"], ans: 2 },
  { id: 9, cat: "Kiến thức chung", q: "Câu nào dưới đây không đúng về đường lây nhiễm của virus máy tính?", opts: ["Vi rút máy tính lây nhiễm qua khi dùng chung máy tính", "Vi rút máy tính lây nhiễm khi sao chép qua đĩa mềm, đĩa CD", "Vi rút máy tính lây nhiễm khi sao chép qua mạng", "Vi rút máy tính lây nhiễm qua Internet"], ans: 0 },
  { id: 10, cat: "Kiến thức chung", q: "Ở tình huống nào dưới đây, máy tính thực thi công việc tốt hơn con người?", opts: ["Khi dịch một cuốn sách", "Khi chẩn đoán bệnh", "Khi phân tích tâm lý một con người", "Khi thực hiện một phép toán phức tạp"], ans: 3 },
  { id: 11, cat: "Kiến thức chung", q: "Virus máy tính lây lan qua những con đường nào?", opts: ["Qua thiết bị nhớ USB", "Từ các file", "Từ các ứng dụng", "Từ Ram"], ans: 0 },
  { id: 12, cat: "Kiến thức chung", q: "Phát biểu nào về hệ điều hành sau đây là không đúng?", opts: ["Hệ điều hành đảm bảo giao tiếp giữa người dùng và máy tính", "Chức năng chính của hệ điều hành là thực hiện tìm kiếm thông tin trên Internet", "Hệ điều hành cung cấp các phương tiện và dịch vụ để người sử dụng dễ dàng thực hiện chương trình", "Hệ điều hành Windows là một hệ điều hành dùng cho máy tính cá nhân của hãng Microsoft"], ans: 1 },
  { id: 13, cat: "Kiến thức chung", q: "Để mở chương trình quản lý tác vụ (Task Manager) bạn dùng tổ hợp phím:", opts: ["Ctrl + S", "Alt + F4", "Ctrl + Alt + F4", "Ctrl + Alt + Delete"], ans: 3 },
  { id: 14, cat: "Kiến thức chung", q: "Trong máy tính, thông tin tồn tại dưới các dạng tập tin nào?", opts: ["Tập tin chương trình", "Tập tin dữ liệu", "Cả hai đều đúng", "Cả hai đều sai"], ans: 2 },
  { id: 15, cat: "Kiến thức chung", q: "Khi khởi động máy tính, phần mềm nào được thực hiện trước?", opts: ["Hệ điều hành", "Phần mềm gõ tiếng Việt", "Phần mềm diệt Virus máy tính", "Phần mềm Word, Excel"], ans: 0 },
  { id: 16, cat: "Kiến thức chung", q: "Phần mềm Windows và Linux có đặc điểm nào chung?", opts: ["Cả hai đều là phần mềm ứng dụng", "Cả hai đều là thiết bị phần cứng", "Cả hai đều là hệ điều hành", "Cả hai đều là phần mềm hệ thống"], ans: 2 },
  { id: 17, cat: "Kiến thức chung", q: "Khi đang dùng máy tính, để khởi động lại hệ thống thì bạn dùng cách nào?", opts: ["Tại giao diện desktop => Alt + F4 => Restart", "Kích Start menu => Shutdown", "Bấm nút Restart trên hộp máy", "Bấm Alt + F4"], ans: 0 },
  { id: 18, cat: "Kiến thức chung", q: "Khi đang dùng máy tính, để tắt hệ thống đúng cách thì bạn dùng cách nào?", opts: ["Rút dây nguồn điện máy tính", "Kích Start menu => Shutdown", "Bấm nút Power trên hộp máy", "Bấm nút Reset trên hộp máy"], ans: 1 },
  { id: 19, cat: "Kiến thức chung", q: "Trong hệ điều hành Windows, muốn khởi chạy một chương trình nào đó thì:", opts: ["Mở My Computer và kích đôi chuột trái vào tên chương trình", "Mở và kích vào chương trình => bấm Enter", "Mở và kích chuột phải vào chương trình => Open", "Mở và kích đôi chuột trái vào tên chương trình"], ans: 0 },
  { id: 20, cat: "Kiến thức chung", q: "Khi đang mở cửa sổ thư mục, muốn trở về màn hình nền desktop thì:", opts: ["Bấm tổ hợp phím Windows + D", "Kích chuột phải lên thanh Taskbar => Show the desktop", "Cả hai cách trên đều đúng", "Cả hai cách trên đều sai"], ans: 2 },
  { id: 21, cat: "Kiến thức chung", q: "Các tập tin bị xoá bằng tổ hợp phím Shift + Delete thì:", opts: ["Có thể khôi phục bằng cách mở trong My Computer", "Có thể khôi phục bằng cách mở trong My Documents", "Có thể khôi phục bằng cách mở trong Recycle Bin", "Không thể khôi phục lại được"], ans: 3 },
  { id: 22, cat: "Kiến thức chung", q: "Trong hệ điều hành Windows, biểu tượng của thư mục thường có màu?", opts: ["Xanh", "Đỏ", "Tím", "Vàng"], ans: 3 },
  { id: 23, cat: "Kiến thức chung", q: "Trong hệ điều hành Windows, thư mục thường được tổ chức dưới dạng:", opts: ["Chuỗi", "Dây", "Cây", "Đồ thị"], ans: 2 },
  { id: 24, cat: "Kiến thức chung", q: "Để xoá một đối tượng tập tin hay thư mục trong My Computer thì bạn:", opts: ["Kích vào đối tượng đó và nhấn phím Delete", "Kích chuột phải và chọn Delete", "Kích và nhấn tổ hợp phím Ctrl + D", "Kích chọn Delete"], ans: 0 },
  { id: 25, cat: "Kiến thức chung", q: "Định dạng tập tin có đuôi *.exe là:", opts: ["Tập tin chương trình", "Tập tin dữ liệu", "Cả hai đều đúng", "Cả hai đều sai"], ans: 0 },
  { id: 26, cat: "Kiến thức chung", q: "Để chọn lần lượt từng đối tượng riêng lẻ trong My Computer, bạn phải nhấn giữ phím nào?", opts: ["Ctrl", "Shift", "Alt", "Insert"], ans: 0 },
  { id: 27, cat: "Kiến thức chung", q: "Chuỗi ký tự nào sau đây không phù hợp để đặt tên cho tập tin?", opts: ["Thuchanhword.doc", "Baibanhom.docx", "http://tttinhoc.duytan.edu.vn", "Hinhanh.bmp"], ans: 2 },
  { id: 28, cat: "Kiến thức chung", q: "Virus máy tính gây ra tác hại nào đối với người dùng?", opts: ["Tiêu tốn tài nguyên hệ thống", "Phá hủy thiết bị", "Đánh cắp thiết bị", "Phá hủy bộ nhớ"], ans: 0 },
  { id: 29, cat: "Kiến thức chung", q: "Chương trình nào sau đây không phải là chương trình diệt virus?", opts: ["Kaspersky", "Winrar", "Avast Free Antivirus", "BKAV"], ans: 1 },
  { id: 30, cat: "Kiến thức chung", q: "Thiết bị nào sau đây là thiết bị nhập?", opts: ["Bàn phím, chuột, máy scan", "Màn hình, bàn phím, chuột", "Máy in", "Máy scan"], ans: 0 },
  { id: 31, cat: "Kiến thức chung", q: "Máy tính là gì?", opts: ["Là công cụ phát hiện nói dối", "Là công cụ cho phép xử lý thông tin một cách thủ công", "Là công cụ không dùng để tính toán", "Là công cụ cho phép xử lý thông tin một cách tự động"], ans: 3 },
  { id: 32, cat: "Kiến thức chung", q: "Đĩa CDRW có chức năng gì?", opts: ["Đọc/ghi", "Đọc", "Ghi", "Lưu"], ans: 0 },
  { id: 33, cat: "Kiến thức chung", q: "RAM là viết tắt của:", opts: ["Reliable Access Memory", "Recordable Access Memory", "Random Access Memory", "Readable Access Memory"], ans: 2 },
  { id: 34, cat: "Kiến thức chung", q: "Cổng giao tiếp nào sau đây không sử dụng cho máy in?", opts: ["USB", "Parallel", "Network", "PS/2"], ans: 3 },
  { id: 35, cat: "Kiến thức chung", q: "Ổ đĩa cứng là thiết bị thuộc loại:", opts: ["Bộ nhớ trong", "Bộ nhớ ngoài", "Bộ nhớ cố định", "Bộ nhớ truy cập ngẫu nhiên"], ans: 1 },
  { id: 36, cat: "Kiến thức chung", q: "Cách nào sau đây không thể mở Task Manager?", opts: ["Nhấn tổ hợp phím: Ctrl, Alt, Del", "Nhấn tổ hợp phím: Ctrl, Shift, Esc", "Click chuột phải vào thanh Taskbar chọn TaskManager", "Chạy lệnh 'taskmanager' trong hộp thoại Run"], ans: 3 },
  { id: 37, cat: "Kiến thức chung", q: "Tổ hợp phím nào có tác dụng đóng chương trình hiện hành?", opts: ["Alt+F4", "Alt+F5", "Alt+F6", "Alt+F7"], ans: 0 },
  { id: 38, cat: "Kiến thức chung", q: "Tổ hợp phím nào có tác dụng khởi động chương trình Explorer?", opts: ["Win+E", "Win+R", "Win+T", "Win+Y"], ans: 0 },
  { id: 39, cat: "Kiến thức chung", q: "Để xem thuộc tính của file hay thư mục ta thực hiện thao tác nào?", opts: ["Chọn file hoặc thư mục cần xem sau đó nhấn tổ hợp phím Alt+Enter", "Click chuột phải chọn Properties", "Nhấn tổ hợp phím Alt+Enter", "Nhấn tổ hợp phím Ctrl+Enter"], ans: 0 },
  { id: 40, cat: "Kiến thức chung", q: "Muốn xem các chương trình đã cài đặt trong máy tính ta dùng chương trình nào trong Control Panel?", opts: ["Programs and Features", "Mouse", "Personalization", "Keyboard"], ans: 0 },
  { id: 41, cat: "Kiến thức chung", q: "Khi thao tác bảo trì máy tính người kỹ thuật viên cần phải mặc gì?", opts: ["Đồng phục bảo hộ lao động", "Đồng phục thể thao", "Đồng phục học thể dục", "Không cần đồng phục"], ans: 0 },
  { id: 42, cat: "Kiến thức chung", q: "Người kỹ thuật viên cần tuân thủ nguyên tắc gì khi thao tác sửa chữa trực tiếp với máy tính?", opts: ["Không đi chân trần khi tiếp xúc", "Không mặc áo quá nóng", "Không mặc quần dài", "Không đội nón bảo hiểm"], ans: 0 },
  { id: 43, cat: "Kiến thức chung", q: "Trước khi thao tác trực tiếp với thiết bị người kỹ thuật viên cần làm gì đầu tiên?", opts: ["Dùng bút thử điện để kiểm tra trước khi thao tác", "Mở thiết bị ra sửa ngay", "Gọi điện cho khách hàng", "Vào internet xem quy trình sửa chữa"], ans: 0 },
  { id: 44, cat: "Kiến thức chung", q: "Nguyên tắc nào sau đây có thể cải thiện tình trạng an toàn cho người kỹ thuật viên?", opts: ["5S", "4S", "3S", "2S"], ans: 0 },
  { id: 45, cat: "Kiến thức chung", q: "Khi thao tác sửa chữa thiết bị với độ cao trên 2m người kỹ thuật viên tuyệt đối phải làm gì?", opts: ["Đeo dây an toàn", "Quan sát kỹ trước khi leo lên cao", "Mang máy xuống thấp để thao tác", "Không cần làm gì"], ans: 0 },
  { id: 46, cat: "Kiến thức chung", q: "Cần phải làm gì trước khi thao tác bảo trì dữ liệu?", opts: ["Sao lưu dữ liệu", "Xóa dữ liệu", "Cắt dữ liệu", "Không cần phải làm gì"], ans: 0 },

  // === WINDOWS 10 ===
  { id: 47, cat: "Windows 10", q: "Muốn di chuyển một cửa sổ thì thao tác nào dưới đây là đúng:", opts: ["Nhắp chuột phải, chọn lệnh Move", "Trỏ chuột vào thanh tiêu đề (Title bar) và kéo đến vị trí mới", "Chọn Menu Windows; Move", "Nhấn tổ hợp phím Ctrl + M"], ans: 1 },
  { id: 48, cat: "Windows 10", q: "Thiết lập hiển thị các folder có thuộc tính ẩn ở đâu?", opts: ["Control Panel / Folder Option / General tab", "Folder Properties / General tab", "Control Panel / Folder Option / View tab", "Folder Properties / Security tab"], ans: 2 },
  { id: 49, cat: "Windows 10", q: "Thiết bị vừa là thiết bị xuất vừa là thiết bị nhập của máy tính:", opts: ["Máy in", "Bàn phím", "Màn hình", "Đĩa cd-rw/dvd-rw"], ans: 3 },
  { id: 50, cat: "Windows 10", q: "Muốn khôi phục lại đối tượng đã xóa trong Recycle Bin, ta chọn đối tượng rồi thực hiện:", opts: ["File - Copy", "File - Open", "File - Restore", "File - Move To Folder…"], ans: 2 },
  { id: 51, cat: "Windows 10", q: "Để thiết đặt lại hệ thống, ta chọn chức năng:", opts: ["Control Panel", "Control Windows", "Control System", "Control Desktop"], ans: 0 },
  { id: 52, cat: "Windows 10", q: "Chương trình dùng để quản lí các tệp và thư mục là:", opts: ["Accessories", "Windows Explorer", "Internet Explorer", "Control Panel"], ans: 1 },
  { id: 53, cat: "Windows 10", q: "Chương trình nào như một máy tính bỏ túi tích hợp trong Windows?", opts: ["Notepad", "Calculator", "MS Word", "MS Excel"], ans: 1 },
  { id: 54, cat: "Windows 10", q: "Muốn cài đặt máy in, ta thực hiện:", opts: ["File - Printer and Faxes, rồi chọn mục Add a printer", "Window - Printer and Faxes, rồi chọn mục Add a printer", "Start - Printer and Faxes, rồi chọn mục Add a printer", "Tools - Printer and Faxes, rồi chọn mục Add a printer"], ans: 2 },
  { id: 55, cat: "Windows 10", q: "Để chọn một lúc các file hoặc folder nằm không kề nhau trong danh sách:", opts: ["Giữ phím Ctrl và nháy chuột vào từng mục muốn chọn", "Nháy chuột ở mục đầu, ấn và giữ Shift nháy chuột ở mục cuối", "Giữ phím Alt và nháy chuột vào từng mục muốn chọn", "Giữ phím Tab và nháy chuột vào từng mục muốn chọn"], ans: 0 },
  { id: 56, cat: "Windows 10", q: "Để thoát khỏi một chương trình trong ứng dụng của Windows, ta dùng tổ hợp phím:", opts: ["Alt – F4", "Ctrl – F5", "Shift – F4", "Alt – F5"], ans: 0 },
  { id: 57, cat: "Windows 10", q: "Bộ nhớ RAM và ROM là bộ nhớ gì?", opts: ["Secondary memory", "Receive memory", "Primary memory", "Random access memory"], ans: 2 },
  { id: 58, cat: "Windows 10", q: "Trong Windows, khi xoá file hoặc folder thì nó được lưu trong Recycle Bin, muốn xoá hẳn ta bấm tổ hợp phím nào:", opts: ["Shift+Del", "Alt+Del", "Ctrl+Del", "Windows+Del"], ans: 0 },
  { id: 59, cat: "Windows 10", q: "Thuộc tính nào dưới đây dùng để hiển thị thanh công việc (Taskbar) trên các cửa sổ chương trình?", opts: ["Lock the Taskbar", "Auto-Hide the Taskbar", "Keep the Taskbar on top of other Windows", "Show the clock"], ans: 1 },
  { id: 60, cat: "Windows 10", q: "Để phục hồi tất cả các đối tượng trong Recycle Bin ta nháy phải chuột tại Recycle Bin và chọn lệnh:", opts: ["Delete", "Restore", "Redo", "Undo Delete"], ans: 1 },
  { id: 61, cat: "Windows 10", q: "Nhấn giữ phím nào khi muốn chọn nhiều đối tượng liên tiếp nhau?", opts: ["Ctrl", "Alt", "Tab", "Shift"], ans: 3 },
  { id: 62, cat: "Windows 10", q: "Để dán các tệp/thư mục sau khi đã thực hiện lệnh copy, ta mở ổ đĩa, thư mục muốn chứa bản sao và:", opts: ["Vào bảng chọn Edit chọn Paste", "Nhấn tổ hợp phím Ctrl + V", "Nháy phải chuột tại vùng trống bên trong ổ đĩa, thư mục cha chọn Paste", "Các ý trên đều đúng"], ans: 3 },
  { id: 63, cat: "Windows 10", q: "Trên hệ điều hành Windows, để chuyển đổi cửa sổ chương trình cần làm việc ta:", opts: ["Nháy chọn biểu tượng chương trình tương ứng trên thanh công việc (Taskbar)", "Nhấn giữ phím Alt + C", "Nháy vào một vị trí muốn kích hoạt", "Nháy vào một vị trí bất kỳ"], ans: 0 },
  { id: 64, cat: "Windows 10", q: "Trong các phần mềm sau, phần mềm nào là phần mềm ứng dụng?", opts: ["Windows XP", "Microsoft Word", "Linux", "Unix"], ans: 1 },
  { id: 65, cat: "Windows 10", q: "Muốn khôi phục đối tượng đã xóa, ta mở cửa sổ Recycle Bin, chọn đối tượng muốn khôi phục và:", opts: ["Nhấp chọn Edit và Restore", "Nhấp chọn Edit và Delete", "Nhấp chọn File và Restore", "Nhấp chọn File và Delete"], ans: 0 },
  { id: 66, cat: "Windows 10", q: "Muốn đổi tên cho thư mục/tệp tin trong hệ điều hành Windows, ta chọn thư mục/tệp tin cần đổi tên và thực hiện thao tác nào?", opts: ["Nhấp chọn File và chọn Rename và nhập tên mới và nhấn phím Enter", "Nhấn phím F2 và nhập tên mới và nhấn phím Enter", "Nhấp chọn chuột phải tại thư mục/tệp tin và nhập tên mới và nhấn phím Enter", "Các ý trên đều đúng"], ans: 3 },
  { id: 67, cat: "Windows 10", q: "Để xoá các tệp/thư mục đang chọn ta thực hiện cách nào?", opts: ["Vào bảng chọn Edit và UnDelete và Yes", "Nhấn tổ hợp phím Ctrl + Delete và Yes", "Nhấn phím Delete và Yes", "Các ý trên đều đúng"], ans: 3 },
  { id: 68, cat: "Windows 10", q: "Trong hệ điều hành Windows, muốn đóng (thoát) cửa sổ chương trình ứng dụng đang làm việc ta:", opts: ["Nhấn tổ hợp phím Ctrl + F3", "Nhấn phím F11", "Nhấn tổ hợp phím Alt + F4", "Nhấn tổ hợp phím Alt + Q"], ans: 2 },
  { id: 69, cat: "Windows 10", q: "Để quản lý tệp, thư mục ta thường dùng chương trình nào?", opts: ["Internet Explorer", "Windows Explorer", "Microsoft Word", "Microsoft Excel"], ans: 1 },
  { id: 70, cat: "Windows 10", q: "Muốn thay đổi các thông số khu vực như múi giờ, đơn vị tiền tệ... ta sử dụng chương trình nào?", opts: ["Microsoft Paint", "System Tools", "Control Panel", "Caculator"], ans: 2 },
  { id: 71, cat: "Windows 10", q: "Muốn chọn tất cả các đối tượng trong cửa sổ thư mục hiện tại, ta dùng phím (tổ hợp phím) nào?", opts: ["Shift + F4", "Ctrl + A", "Alt + H", "F11"], ans: 1 },

  // === MS WORD ===
  { id: 72, cat: "MS Word 2013", q: "Tổ hợp phím Ctrl + O dùng để:", opts: ["Mở một Document mới", "Mở một Document đã có", "Đóng Document đang mở", "Đóng và lưu Document đang mở"], ans: 1 },
  { id: 73, cat: "MS Word 2013", q: "Tổ hợp phím nào cho phép chọn tất cả văn bản đang soạn thảo?", opts: ["Ctrl + A", "Ctrl + End", "Alt + A", "Alt + End"], ans: 0 },
  { id: 74, cat: "MS Word 2013", q: "Trong Bảng (Table), để tách một ô thành nhiều ô, ta thực hiện:", opts: ["LayOut - Cells", "Design - Cells", "LayOut - Split Cells", "Design - Split Cells"], ans: 2 },
  { id: 75, cat: "MS Word 2013", q: "Muốn định dạng các đoạn văn bản theo kiểu danh sách, ta thực hiện:", opts: ["Home - Bullets and Numbering", "View - Bullets and Numbering", "Insert - Bullets and Numbering", "Review - Bullets and Numbering"], ans: 0 },
  { id: 76, cat: "MS Word 2013", q: "Để chèn tiêu đề trang (đầu trang và chân trang), ta thực hiện:", opts: ["Insert - Header and Footer", "View - Header and Footer", "Home - Header and Footer", "Review - Header and Footer"], ans: 0 },
  { id: 77, cat: "MS Word 2013", q: "Để soạn thảo một công thức toán học, ta thường dùng:", opts: ["Insert - Word Art", "Insert - Equation", "Insert - Chart", "Insert - Shapes"], ans: 1 },
  { id: 78, cat: "MS Word 2013", q: "Một đối tượng sử dụng loại Wraps text nào để văn bản lấp đầy các khoảng trong xung quanh nó?", opts: ["Square", "Tight", "Through", "Top and Bottom"], ans: 2 },
  { id: 79, cat: "MS Word 2013", q: "Để định dạng lại trang giấy in, ta thực hiện:", opts: ["File - Print", "Page Layout - Page Setup", "File - Page Setup", "Page Layout - Print"], ans: 1 },
  { id: 80, cat: "MS Word 2013", q: "Để chuyển đổi giữa chế độ gõ chèn và chế độ gõ đè; ta bấm:", opts: ["Tab", "Shift + Del", "Insert", "Shift + Insert"], ans: 2 },
  { id: 81, cat: "MS Word 2013", q: "Trong Word, để tạo chỉ số trên (m²), bôi đen chỉ số 2 rồi thực hiện tổ hợp phím nào?", opts: ["Ctrl + Shift + =", "Ctrl + =", "Shift + =", "Ctrl + Shift"], ans: 0 },
  { id: 82, cat: "MS Word 2013", q: "Trong Word, để tạo chỉ số dưới (H₂), bôi đen chỉ số 2 rồi thực hiện tổ hợp phím nào?", opts: ["Ctrl + Shift + =", "Ctrl + =", "Shift + =", "Ctrl + Shift"], ans: 1 },
  { id: 83, cat: "MS Word 2013", q: "Trong Word, khi đã bôi đen một đoạn văn bản in nhạt, muốn đoạn văn bản này đậm lên, bạn dùng tổ hợp phím nào?", opts: ["Ctrl + P", "Ctrl + X", "Ctrl + C", "Ctrl + B"], ans: 3 },
  { id: 84, cat: "MS Word 2013", q: "Trong Word, con trỏ đang ở ô cuối cùng trên dòng số 5, muốn thêm một dòng mới ở cuối bảng, bạn thực hiện cách nào?", opts: ["Tab", "Kích chuột phải -> Insert", "Kích chuột phải -> Insert Cells", "Chọn Insert Rows Below"], ans: 0 },
  { id: 85, cat: "MS Word 2013", q: "Trong Word để dãn khoảng cách giữa các dòng là 1,5 line, sau khi bôi đen các dòng văn bản ta thực hiện:", opts: ["Ctrl + Shift + 5", "Paragraph/Line Spacing -> chọn 1,5 lines", "Ctrl + Shift + F5", "Ctrl + Shift + F6"], ans: 1 },
  { id: 86, cat: "MS Word 2013", q: "Trong Word để ngắt trang ta dùng tổ hợp phím nào?", opts: ["Alt + Enter", "Alt + Shift", "Shift + Enter", "Ctrl + Enter"], ans: 3 },
  { id: 87, cat: "MS Word 2013", q: "Trong Word, ta có thể tạo chữ in hoa bằng công cụ Drop Cap cho trường hợp nào?", opts: ["Chữ cái đầu của mỗi đoạn trong văn bản", "Một số chữ cái đầu của đoạn đầu tiên trong văn bản", "Chữ cái đầu dòng trên Table", "Chữ cái đầu đoạn văn bảng trong Text box"], ans: 0 },
  { id: 88, cat: "MS Word 2013", q: "File BangdiemSV dùng làm dữ liệu trộn thư, File BangdiemSV không thể dùng được ở dạng nào?", opts: ["BangdiemSV.xls", "BangdiemSV.txt", "BangdiemSV.doc", "BangdiemSV.pdf"], ans: 3 },
  { id: 89, cat: "MS Word 2013", q: "Trong Word, khi đã bôi đen một đoạn văn bản, muốn tăng kích cỡ của chữ bạn dùng tổ hợp phím nào?", opts: ["Ctrl + ]", "Ctrl + }", "Ctrl + {", "Ctrl + ["], ans: 0 },
  { id: 90, cat: "MS Word 2013", q: "Trong Word, khi đã bôi đen một đoạn văn bản, muốn giảm kích cỡ của chữ bạn dùng tổ hợp phím nào?", opts: ["Ctrl + ]", "Ctrl + }", "Ctrl + {", "Ctrl + ["], ans: 3 },
  { id: 91, cat: "MS Word 2013", q: "Trong Word, một đoạn văn bản có chỉ mục nếu muốn xuống dòng mà không muốn dòng đó có chỉ mục thì dùng tổ hợp phím nào?", opts: ["Alt + Enter", "Shift + Enter", "Ctrl + Enter", "Alt + F4"], ans: 1 },
  { id: 92, cat: "MS Word 2013", q: "Trong Word, khi đã bôi đen một đoạn văn bản gõ chữ thường, muốn định dạng thành chữ IN HOA bạn dùng tổ hợp phím nào?", opts: ["Shift + F1", "Shift + F2", "Shift + F3", "Shift + F4"], ans: 2 },
  { id: 93, cat: "MS Word 2013", q: "Trong Word, bôi đen một đoạn văn bản rồi nhấn Ctrl + B tiếp đến là Ctrl + I, cụm từ được bôi đen sẽ:", opts: ["In nghiêng", "In đậm", "Có gạch chân", "In đậm và nghiêng"], ans: 3 },
  { id: 94, cat: "MS Word 2013", q: "Trong Word, để định dạng chữ cái lớn đầu đoạn văn bản ta thực hiện:", opts: ["Home/Drop Cap", "Insert/Drop Cap", "View/Drop Cap", "Tool/Drop Cap"], ans: 1 },
  { id: 95, cat: "MS Word 2013", q: "Trong Word, để định dạng canh biên trái, biên phải, định dạng trang in ngang, dọc… ta thực hiện:", opts: ["Page Layout/Page Setup", "File/Print", "View/Print Layout", "File/Options"], ans: 0 },
  { id: 96, cat: "MS Word 2013", q: "Trong Word, để sửa lại nội dung một văn bản đã có và lưu nó với tên mới đồng thời tập tin cũ vẫn giữ nguyên, ta thực hiện:", opts: ["File/Save As", "File/Save", "File/Page Setup", "File/Save & Send"], ans: 0 },
  { id: 97, cat: "MS Word 2013", q: "Trong Word, để di chuyển đoạn văn bản đã được chọn, ta thực hiện cặp thao tác nào?", opts: ["Copy và Paste", "Cut và Paste", "Copy và Cut", "Alt + M"], ans: 1 },
  { id: 98, cat: "MS Word 2013", q: "Trong Word, để sao chép đoạn văn bản đã được chọn, ta thực hiện cặp thao tác nào?", opts: ["Copy và Paste", "Cut và Paste", "Copy và Cut", "Edit\\Options"], ans: 0 },
  { id: 99, cat: "MS Word 2013", q: "Trong Word, công cụ Format Painter có chức năng gì?", opts: ["Vẽ hình", "Tô màu", "Sao chép định dạng", "Cắt văn bản"], ans: 2 },

  // === MS EXCEL ===
  { id: 100, cat: "MS Excel 2013", q: "Tổ hợp phím nào cho phép ngay lập tức đưa con trỏ về ô đầu tiên (ô A1) của bảng tính?", opts: ["Ctrl+Home", "Shift+Ctrl+Home", "Alt + Home", "Shift + Alt + Home"], ans: 0 },
  { id: 101, cat: "MS Excel 2013", q: "Tại ô A2 có sẵn giá trị số không (0); Tại ô B2 gõ vào công thức =5/A2 thì nhận được kết quả:", opts: ["#N/A", "#NAME?", "#VALUE!", "#DIV/0!"], ans: 3 },
  { id: 102, cat: "MS Excel 2013", q: "Điều kiện logic trong hàm IF khi cần so sánh khác nhau thì sử dụng kí hiệu nào?", opts: ["#", "><", "<>", "~"], ans: 2 },
  { id: 103, cat: "MS Excel 2013", q: "Khi viết sai tên hàm trong tính toán, chương trình thông báo lỗi?", opts: ["#N/A", "#NAME?", "#VALUE!", "#DIV/0!"], ans: 1 },
  { id: 104, cat: "MS Excel 2013", q: "Để tham chiếu dữ liệu từ bảng khác ta dùng hàm:", opts: ["Vlookup", "Hlookup", "Index", "Cả 3 đều đúng"], ans: 3 },
  { id: 105, cat: "MS Excel 2013", q: "Khi dữ liệu cần tham chiếu nằm trên 1 hàng ở bảng tham chiếu, ta dùng hàm:", opts: ["Vlookup", "Hlookup", "Index", "Cả 3 đều đúng"], ans: 1 },
  { id: 106, cat: "MS Excel 2013", q: "Khi dữ liệu cần tham chiếu nằm trên 1 cột ở bảng tham chiếu, ta dùng hàm:", opts: ["Vlookup", "Hlookup", "Index", "Cả 3 đều đúng"], ans: 0 },
  { id: 107, cat: "MS Excel 2013", q: "Trong khi làm việc với Excel, để nhập vào công thức tính toán cho một ô, trước hết ta phải gõ:", opts: ["Dấu chấm hỏi (?)", "Dấu bằng (=)", "Dấu hai chấm (:)", "Dấu đô la ($)"], ans: 1 },
  { id: 108, cat: "MS Excel 2013", q: "Trong bảng tính Excel, nếu trong một ô tính có các kí hiệu #####, điều đó có nghĩa là gì?", opts: ["Chương trình bảng tính bị nhiễm virus", "Công thức nhập sai và Excel thông báo lỗi", "Hàng chứa ô đó có độ cao quá thấp nên không hiển thị hết chữ số", "Cột chứa ô đó có độ rộng quá hẹp nên không hiển thị hết chữ số"], ans: 3 },
  { id: 109, cat: "MS Excel 2013", q: "Câu nào sau đây sai? Khi nhập dữ liệu vào bảng tính Excel thì:", opts: ["Dữ liệu kiểu số sẽ mặc nhiên căn thẳng lề trái", "Dữ liệu kiểu kí tự sẽ mặc nhiên căn thẳng lề trái", "Dữ liệu kiểu thời gian sẽ mặc nhiên căn thẳng lề phải", "Dữ liệu kiểu ngày tháng sẽ mặc nhiên căn thẳng lề phải"], ans: 0 },
  { id: 110, cat: "MS Excel 2013", q: "Trong bảng tính Excel, để sửa dữ liệu trong một ô tính mà không cần nhập lại, ta thực hiện:", opts: ["Nháy chuột chọn ô tính cần sửa, rồi bấm phím F2", "Nháy chuột chọn ô tính cần sửa, rồi bấm phím F4", "Nháy chuột chọn ô tính cần sửa, rồi bấm phím F10", "Nháy chuột chọn ô tính cần sửa, rồi bấm phím F12"], ans: 0 },
  { id: 111, cat: "MS Excel 2013", q: "Trong bảng tính Excel, để lọc dữ liệu tự động, sau khi chọn khối cần lọc, ta thực hiện:", opts: ["Format - Filter - AutoFilter", "Insert - Filter - AutoFilter", "Data - Filter - AutoFilter", "View - Filter - AutoFilter"], ans: 2 },
  { id: 112, cat: "MS Excel 2013", q: "Khi đang làm việc với Excel, có thể di chuyển từ sheet này sang sheet khác bằng cách sử dụng phím nào?", opts: ["Page Up ; Page Down", "Ctrl - Page Up ; Ctrl - Page Down", "Ctrl - Page - A", "Shift - Page - F"], ans: 1 },
  { id: 113, cat: "MS Excel 2013", q: "Trong Excel, để xuống dòng trong một ô, ta sử dụng tổ hợp phím:", opts: ["Alt + Enter", "Spacebar + Enter", "Shift + Enter", "Ctrl + Enter"], ans: 0 },
  { id: 114, cat: "MS Excel 2013", q: "Các địa chỉ sau đây là địa chỉ gì: $A1, B$5, C6, $L9, $DS7?", opts: ["Địa chỉ tương đối", "Địa chỉ tuyệt đối", "Địa chỉ hỗn hợp", "Địa chỉ mặt định"], ans: 2 },
  { id: 115, cat: "MS Excel 2013", q: "Khi gõ công thức xong, rồi Enter, máy hiện ra #N/A có nghĩa là:", opts: ["Không tìm thấy tên hàm", "Giá trị tham chiếu không tồn tại", "Không tham chiếu đến được", "Tập hợp rỗng"], ans: 3 },
  { id: 116, cat: "MS Excel 2013", q: "Khi gõ công thức xong, rồi Enter, máy hiện ra #REF! có nghĩa là:", opts: ["Không tìm thấy tên hàm", "Giá trị tham chiếu không tồn tại", "Không tham chiếu đến được", "Tập hợp rỗng"], ans: 1 },
  { id: 117, cat: "MS Excel 2013", q: "Trong MS Excel, hàm nào dùng để đếm các ô rỗng trong 1 danh sách?", opts: ["COUNTIF", "COUNT", "COUNTBLANK", "COUNTA"], ans: 2 },
  { id: 118, cat: "MS Excel 2013", q: "Trong MS Excel, hàm tính tổng có nhiều điều kiện là hàm:", opts: ["SUMIFS", "SUMIF", "DSUM", "SUM"], ans: 0 },
  { id: 119, cat: "MS Excel 2013", q: "Trong MS Excel, hàm đếm có nhiều điều kiện là hàm:", opts: ["COUNTIF", "COUNTIFS", "DCOUNT", "COUNTA"], ans: 1 },
  { id: 120, cat: "MS Excel 2013", q: "Trong bảng tính Excel, hàm nào sau đây cho phép tính tổng các giá trị kiểu số thỏa mãn một điều kiện cho trước?", opts: ["SUM", "COUNTIF", "COUNT", "SUMIF"], ans: 3 },
  { id: 121, cat: "MS Excel 2013", q: "Để thiết lập chế độ lưu tự động trên Excel dự phòng khi có sự cố xảy ra, ta cần?", opts: ["Vào Tool/Options, chọn thẻ Save, tích vào ô Save AutoRecover info every", "Vào File/Save để lưu", "Vào File/Options để lưu", "Nhấn tổ hợp phím Ctrl + S"], ans: 0 },
  { id: 122, cat: "MS Excel 2013", q: "Để khởi động Excel ta chọn:", opts: ["Nhấp đúp trỏ chuột lên biểu tượng lối tắt của Excel", "Nhấp chọn Program", "Từ màn hình Dos, gõ Excel", "Nhấn chọn Start"], ans: 0 },
  { id: 123, cat: "MS Excel 2013", q: "Để thoát khỏi Excel ta chọn:", opts: ["Nhấn tổ hợp phím Ctrl + F4", "Chọn Edit\\Close", "Nhấn tổ hợp phím Alt + F4", "Nhấn tổ hợp phím Alt + F5"], ans: 2 },
  { id: 124, cat: "MS Excel 2013", q: "Trong Excel muốn bật tắt thanh công cụ ta chọn:", opts: ["Chọn Tool, Option, General", "Chọn View, Formular Bar", "Chọn View, Toolbars, đánh dấu chọn hoặc không chọn các thanh công cụ", "Nhấn tổ hợp phím Ctrl + T"], ans: 2 },
  { id: 125, cat: "MS Excel 2013", q: "Trong Excel để mở tập tin có trong đĩa ta dùng:", opts: ["Chọn File", "Tổ hợp phím Ctrl + N", "Tổ hợp phím Ctrl + O", "Chọn Open"], ans: 2 },
  { id: 126, cat: "MS Excel 2013", q: "Trong Excel để lưu một tập tin vào đĩa ta dùng:", opts: ["Tổ hợp phím Ctrl + S", "Tổ hợp phím Alt + S", "Tổ hợp phím Alt + Shift + S", "Cả ba câu trên đều sai"], ans: 0 },
  { id: 127, cat: "MS Excel 2013", q: "Nhấn phím F12 là để:", opts: ["Thực hiện lệnh Open", "Thực hiện lệnh Save As", "Thực hiện lệnh Close", "Thực hiện lệnh Print"], ans: 1 },
  { id: 128, cat: "MS Excel 2013", q: "Trong Excel để đóng một tập tin ta dùng:", opts: ["Tổ hợp phím Alt + F", "Chọn Tab Close", "Tổ hợp phím Ctrl + W", "Nhấn Alt + F7"], ans: 2 },
  { id: 129, cat: "MS Excel 2013", q: "Theo mặc định ký tự dạng chuỗi được:", opts: ["Canh phải trong ô", "Canh trái trong ô", "Canh đều hai bên", "Canh giữa trong ô"], ans: 1 },
  { id: 130, cat: "MS Excel 2013", q: "Theo mặc định ký tự dạng số được:", opts: ["Canh phải trong ô", "Canh trái trong ô", "Canh đều hai bên", "Canh giữa trong ô"], ans: 0 },
  { id: 131, cat: "MS Excel 2013", q: "Chèn dấu (') trước khi nhập liệu vào ô là để:", opts: ["Canh chỉnh dữ liệu trong ô bên trái", "Canh chỉnh dữ liệu trong ô bên phải", "Canh giữa dữ liệu trong ô", "Canh đều hai bên dữ liệu trong ô"], ans: 0 },
  { id: 132, cat: "MS Excel 2013", q: "Để chọn toàn bộ bảng tính ta:", opts: ["Nhấn tổ hợp phím Ctrl + A", "Nhấn tổ hợp phím Ctrl + Shift + A", "Nhấn tổ hợp phím Shift + A", "Nhấn tổ hợp phím Shift + F2"], ans: 0 },
  { id: 133, cat: "MS Excel 2013", q: "Trong Excel, để chèn hàng vào một bảng tính ta di chuyển đến vị trí hàng cần thêm rồi:", opts: ["Chọn Format, Cells", "Chọn Format, Column", "Chọn Insert, Row", "Chọn Insert, Columns"], ans: 2 },
  { id: 134, cat: "MS Excel 2013", q: "Để xóa dữ liệu trong một ô hoặc khối ô trong bảng tính Excel ta chọn:", opts: ["Chọn ô (hoặc khối ô) cần xóa, rồi nhấn phím Delete", "Không cần chọn ô (hoặc khối ô), chỉ cần nhấn phím Delete", "Chọn ô (hoặc khối ô) cần xóa, rồi nhấn phím Insert", "Chọn ô (hoặc khối ô) cần xóa, rồi nhấn phím bất kỳ"], ans: 0 },
  { id: 135, cat: "MS Excel 2013", q: "Trong Excel để sắp xếp cơ sở dữ liệu ta chọn:", opts: ["Tool, Sort", "Format, Sort", "Table, Sort", "Data, Sort"], ans: 3 },
  { id: 136, cat: "MS Excel 2013", q: "Các hàm sau đây hàm nào dùng để đếm giá trị?", opts: ["Sum", "Rank", "Count", "Int"], ans: 2 },
  { id: 137, cat: "MS Excel 2013", q: "Nếu chưa định dạng, số 5 sẽ nằm bên nào của ô?", opts: ["Phải", "Trái", "Giữa", "Phụ thuộc vào định dạng"], ans: 0 },
  { id: 138, cat: "MS Excel 2013", q: "Nếu chưa định dạng, số 5.5 sẽ nằm bên nào của ô?", opts: ["Phải", "Trái", "Giữa", "Phụ thuộc vào định dạng"], ans: 0 },
  { id: 139, cat: "MS Excel 2013", q: "Nếu chưa định dạng, chữ 'hello' sẽ nằm bên nào của ô?", opts: ["Trái", "Phải", "Giữa", "Phụ thuộc vào định dạng"], ans: 0 },
  { id: 140, cat: "MS Excel 2013", q: "Nếu chưa định dạng, chữ '2017 hello' sẽ nằm bên nào của ô?", opts: ["Trái", "Phải", "Giữa", "Phụ thuộc vào định dạng"], ans: 0 },

  // === POWERPOINT ===
  { id: 141, cat: "PowerPoint 2013", q: "Muốn trình diễn tài liệu được soạn thảo, ta thực hiện:", opts: ["File - View Show", "Window - View Show", "Slide Show - View Show", "Tools - View Show"], ans: 2 },
  { id: 142, cat: "PowerPoint 2013", q: "Để thêm một Slide mới vào, ta thực hiện:", opts: ["Home - New Slide", "Design - New Slide", "Slide Show - New Slide", "Insert - New Slide"], ans: 3 },
  { id: 143, cat: "PowerPoint 2013", q: "Để thay đổi thiết kế của Slide, ta thực hiện:", opts: ["Home - Themes", "Design - Themes", "Slide Show - Themes", "Insert - Themes"], ans: 1 },
  { id: 144, cat: "PowerPoint 2013", q: "Để thiết lập hiệu ứng cho đối tượng trong 1 slide, ta thực hiện:", opts: ["Transition - chọn hiệu ứng", "Design - chọn hiệu ứng", "Slide Show - chọn hiệu ứng", "Animations - chọn hiệu ứng"], ans: 3 },
  { id: 145, cat: "PowerPoint 2013", q: "Một đối tượng trong 1 slide có thể thiết lập bao nhiêu hiệu ứng?", opts: ["1", "Nhiều", "3", "2"], ans: 1 },
  { id: 146, cat: "PowerPoint 2013", q: "Muốn xóa bỏ hiệu ứng trình diễn, ta chọn đối tượng cần xóa bỏ hiệu ứng và thực hiện:", opts: ["Animations, rồi chọn delete", "Animations - Animation Pane, rồi chọn Remove", "Animation Pane, rồi chọn delete", "Animation Pane, rồi chọn Remove"], ans: 1 },
  { id: 147, cat: "PowerPoint 2013", q: "Để chạy Slide ta cần chọn:", opts: ["Bấm F5", "view/ slide show", "Cả hai đều đúng", "Cả hai đều sai"], ans: 2 },
  { id: 148, cat: "PowerPoint 2013", q: "Để tạo hiệu ứng chuyển tiếp giữa các slide ta vào slide show chọn:", opts: ["Slide transition", "View show", "Custom animation", "Slide Master"], ans: 0 },
  { id: 149, cat: "PowerPoint 2013", q: "Để lưu các slide ta phải:", opts: ["Nhấn Ctrl + S", "file / save", "Cả hai đúng", "Cả hai sai"], ans: 2 },
  { id: 150, cat: "PowerPoint 2013", q: "Số lượng các slide của 1 bài trình chiếu:", opts: ["Tùy ý", "Từ 1 đến 3 Slide", "Từ 3 Slide trở lên", "Số Slide không được vượt quá 100"], ans: 0 },
  { id: 151, cat: "PowerPoint 2013", q: "Tạo hiệu ứng hoạt hình cho slide ta vào slide show chọn:", opts: ["custom animation", "preset animation", "custom show", "Cả 3 đều sai"], ans: 0 },
  { id: 152, cat: "PowerPoint 2013", q: "Để thực thi các slide:", opts: ["F5", "Slide show", "Ctrl + F5", "Alt + F5"], ans: 0 },
  { id: 153, cat: "PowerPoint 2013", q: "Trong trình soạn thảo trình chiếu MS Powerpoint, mục Design cho phép bạn:", opts: ["Chèn và định dạng Picture cho trang trình chiếu", "Chèn và định dạng Shape cho trang trình chiếu", "Thiết kế và định dạng Theme, Background, Style cho trang trình chiếu", "Thêm và định dạng Hiệu ứng của đối tượng trang trình chiếu"], ans: 2 },
  { id: 154, cat: "PowerPoint 2013", q: "Trong trình soạn thảo trình chiếu MS Powerpoint, mục Transitions cho phép bạn:", opts: ["Thêm và định dạng Hiệu ứng lật trang cho trang trình chiếu", "Chèn và định dạng Shape cho trang trình chiếu", "Thiết kế và định dạng Theme, Background, Style cho trang trình chiếu", "Thêm và định dạng Hiệu ứng các đối tượng trang trình chiếu"], ans: 0 },
  { id: 155, cat: "PowerPoint 2013", q: "Với mỗi đối tượng trong PowerPoint, bạn có thể thêm bao nhiêu Hiệu ứng cho đối tượng đó?", opts: ["Một", "Hai", "Ba", "Rất nhiều"], ans: 3 },
  { id: 156, cat: "PowerPoint 2013", q: "Trong bảng quản lý các Hiệu ứng (Animation Pane), bạn có thể:", opts: ["Thay đổi thứ tự xuất hiện cho các hiệu ứng", "Thiết lập hiệu ứng", "Copy hiệu ứng", "Copy hiệu ứng cho Slide"], ans: 0 },
  { id: 157, cat: "PowerPoint 2013", q: "Chuyên mục nào sau đây không nằm trong phần hiệu ứng Animations của MS Powerpoint?", opts: ["Xuất hiện (Entrance)", "Nội dung động (Dynamic Content)", "Làm nổi bật (Emphasis)", "Biến mất (Exit)"], ans: 1 },
  { id: 158, cat: "PowerPoint 2013", q: "Để bắt đầu chạy trình chiếu từ đầu thì bạn bấm:", opts: ["F5", "Shift + F5", "F12", "F7"], ans: 0 },
  { id: 159, cat: "PowerPoint 2013", q: "Để bắt đầu chạy trình chiếu từ Slide đang chọn thì bạn bấm:", opts: ["F5", "Shift + F5", "Ctrl + N", "Ctrl + M"], ans: 1 },
  { id: 160, cat: "PowerPoint 2013", q: "Để Copy Slide đang chọn xuống ngay phía dưới slide đó thì bạn bấm:", opts: ["Ctrl + W", "Ctrl + M", "Ctrl + D", "Ctrl + S"], ans: 2 },
  { id: 161, cat: "PowerPoint 2013", q: "Để thoát khỏi chế độ trình chiếu slide thì bạn bấm:", opts: ["F5", "Shift + F5", "Esc", "F12"], ans: 2 },
  { id: 162, cat: "PowerPoint 2013", q: "Sau khi đã thiết kế xong bài trình diễn, cách làm nào sau đây không phải để trình chiếu ngay bài trình diễn đó?", opts: ["Chọn Slide Show -> Custom Show", "Chọn Slide Show -> View Show", "Chọn View -> Slide Show", "Nhấn phím F5"], ans: 0 },
  { id: 163, cat: "PowerPoint 2013", q: "Thao tác chọn File -> Close dùng để:", opts: ["Lưu tập tin hiện tại", "Mở một tập tin nào đó", "Đóng tập tin hiện tại", "Thoát khỏi Powerpoint"], ans: 2 },
  { id: 164, cat: "PowerPoint 2013", q: "Sau khi đã chọn một đoạn văn bản, cách nào sau đây không phải để xóa đoạn văn bản đó?", opts: ["Chọn Edit -> Cut", "Nhấn tổ hợp phím Alt + X", "Nhắp chuột trái vào nút lệnh Cut trên thanh công cụ", "Nhấn phím Delete"], ans: 1 },
  { id: 165, cat: "PowerPoint 2013", q: "Đang trình chiếu một bài trình diễn, muốn dừng trình diễn ta nhấn phím:", opts: ["Tab", "Esc", "Home", "End"], ans: 1 },

  // === LAN/INTERNET ===
  { id: 166, cat: "LAN/Internet", q: "Dạng mạng nào dưới đây là kết nối point to point?", opts: ["Star", "Ring", "Bus", "Router"], ans: 0 },
  { id: 167, cat: "LAN/Internet", q: "Dạng mạng nào dưới đây các trạm phân chia chung một đường truyền chung?", opts: ["Star", "Ring", "Bus", "Router"], ans: 2 },
  { id: 168, cat: "LAN/Internet", q: "Dạng mạng nào dưới đây tín hiệu được truyền đi trên vòng theo một chiều duy nhất?", opts: ["Star", "Ring", "Bus", "Router"], ans: 1 },
  { id: 169, cat: "LAN/Internet", q: "Dạng cáp nào dưới đây có tốc độ truyền tín hiệu cao nhất?", opts: ["Cáp đồng trục", "Cáp xoắn đôi", "Cáp quang", "Cáp Router"], ans: 2 },
  { id: 170, cat: "LAN/Internet", q: "Khi sử dụng mạng máy tính ta sẽ được các lợi ích gì?", opts: ["Chia sẻ tài nguyên ( ổ cứng, cơ sở dữ liệu, máy in… )", "Quản lý không tập trung", "Xử lý thông tin không chính xác", "Quản lý hóa dữ liệu"], ans: 0 },
  { id: 171, cat: "LAN/Internet", q: "Mạng nối nhiều máy tính với nhau trong phạm vi một tòa nhà gọi là?", opts: ["LAN", "WAN", "MAN", "INTERNET"], ans: 0 },
  { id: 172, cat: "LAN/Internet", q: "Mạng diện rộng, dùng để kết nối máy tính trong nội bộ các quốc gia hay giữa các quốc gia trong cùng một châu lục gọi là?", opts: ["LAN", "WAN", "MAN", "INTERNET"], ans: 1 },
  { id: 173, cat: "LAN/Internet", q: "Đặc điểm mạng LAN?", opts: ["Mạng nối các máy tính trong phạm vi 1 tòa nhà", "Tốc độ liệu cao", "Tỷ lệ dữ liệu", "Máy tính trong phạm vi cho phép"], ans: 0 },
  { id: 174, cat: "LAN/Internet", q: "Hệ điều hành nào dưới đây dành cho máy chủ?", opts: ["Windows XP", "Windows 7", "Windows Server 2008", "Windows 8"], ans: 2 },
  { id: 175, cat: "LAN/Internet", q: "Đặc điểm của mạng hình sao?", opts: ["Tất cả các trạm chưa được kết nối thiết bị trung tâm", "Dễ dàng bổ sung hay loại bỏ bớt máy tính", "Dễ dàng giải quyết đường truyền", "Tất cả các trạm chưa được kết"], ans: 1 },
  { id: 176, cat: "LAN/Internet", q: "Đặc điểm của mạng dạng đường thẳng:", opts: ["Tất cả các nút mạng kết nối vào nút mạng trung tâm", "Tất cả kết nối trên cùng một đường truyền vật lý", "Tất cả các nút mạng đều kết nối trực tiếp với nhau", "Mỗi nút mạng kết nối với 2 nút mạng còn lại"], ans: 1 },
  { id: 177, cat: "LAN/Internet", q: "Dịch vụ DHCP dùng để?", opts: ["Cấp địa chỉ IP cho máy trạm", "Phân giải tên miền và địa chỉ IP", "Truyền file qua mạng", "Gửi thư điện tử"], ans: 0 },
  { id: 178, cat: "LAN/Internet", q: "Dịch vụ DNS dùng để?", opts: ["Cấp địa chỉ IP cho máy trạm", "Phân giải tên miền và địa chỉ IP", "Truyền file qua mạng", "Gửi thư điện tử"], ans: 1 },
  { id: 179, cat: "LAN/Internet", q: "Khi soạn thảo Email muốn đính kèm tập tin chúng ta chọn?", opts: ["Send", "Copy", "Attachment", "File/save"], ans: 2 },
  { id: 180, cat: "LAN/Internet", q: "Phần mềm nào dưới đây không phải là trình duyệt?", opts: ["Cốc Cốc", "Firefox", "Safari", "VLC Player"], ans: 3 },
  { id: 181, cat: "LAN/Internet", q: "Nút BACK trên trình duyệt dùng để?", opts: ["Trở lại trang trước", "Đi đến trang kế tiếp", "Truy cập lịch sử duyệt web", "Về trang chủ"], ans: 0 },
  { id: 182, cat: "LAN/Internet", q: "Để điều khiển máy tính từ xa trong mạng LAN, ta thường sử dụng phần mềm nào?", opts: ["Remote Desktop Connection", "Team Viewer", "Chrome", "VLC Player"], ans: 0 },
  { id: 183, cat: "LAN/Internet", q: "WWW viết tắt của?", opts: ["Word Wide Web", "World Wide Web", "Wed wide world", "Win Word Wed"], ans: 1 },
  { id: 184, cat: "LAN/Internet", q: "Những phần mềm nào dùng để duyệt web?", opts: ["Chrome", "Hệ điều hành", "Ứng dụng văn phòng", "Hệ thống mạng"], ans: 0 },
  { id: 185, cat: "LAN/Internet", q: "HTTP là gì?", opts: ["Giao thức truyền siêu văn bản", "Ngôn ngữ soạn thảo web", "Tên của trang web", "Địa chỉ của trang web"], ans: 0 },
  { id: 186, cat: "LAN/Internet", q: "Đèn Link của Router ADSL không sáng. Lỗi này có thể là lỗi nào?", opts: ["Hỏng dây điện thoại", "Hỏng dây Cable", "Hỏng đầu RJ45", "Hỏng Switch"], ans: 0 },
  { id: 187, cat: "LAN/Internet", q: "Đèn Data của Router ADSL không sáng. Lỗi này có thể là lỗi nào?", opts: ["Kết nối về ISP bị lỗi", "Hỏng dây điện thoại", "Hỏng đầu RJ45", "Hỏng dây Cable"], ans: 0 },
  { id: 188, cat: "LAN/Internet", q: "Icon Lan (nằm dưới system bar) bị dấu chéo đỏ. Lỗi này có thể là lỗi nào?", opts: ["Hỏng cable", "Hỏng dây điện thoại", "Kết nối về ISP bị lỗi", "Hỏng Switch"], ans: 0 },
  { id: 189, cat: "LAN/Internet", q: "Icon Lan (nằm dưới system bar) bị dấu chấm thang vàng. Lỗi này có thể là lỗi nào?", opts: ["Lỗi thiết lập địa chỉ IP", "Hỏng cable", "Hỏng dây điện thoại", "Kết nối về ISP bị lỗi"], ans: 0 },
  { id: 190, cat: "LAN/Internet", q: "Laptop có thể vừa sử dụng card mạng có dây và không dây được hay không?", opts: ["Được", "Không", "Được, nhưng phải của hãng LinkSys", "Được, nhưng thiết bị phải do ISP cấp"], ans: 0 },
];

// Seeded random number generator
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function generateExam(seed, n = 80) {
  const rng = seededRandom(seed);
  const pool = [...ALL_QUESTIONS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n).map((q, idx) => {
    // Shuffle options
    const rng2 = seededRandom(seed + idx * 7919);
    const order = [0, 1, 2, 3].sort(() => rng2() - 0.5);
    return {
      ...q,
      shuffledOpts: order.map(i => q.opts[i]),
      correctShuffled: order.indexOf(q.ans),
    };
  });
}

const EXAMS = [
  { id: 1, title: "Đề 1", seed: 42, questions: generateExam(42) },
  { id: 2, title: "Đề 2", seed: 137, questions: generateExam(137) },
  { id: 3, title: "Đề 3", seed: 911, questions: generateExam(911) },
];

const CAT_COLORS = {
  "Kiến thức chung": "#f59e0b",
  "Windows 10": "#3b82f6",
  "MS Word 2013": "#10b981",
  "MS Excel 2013": "#06b6d4",
  "PowerPoint 2013": "#f97316",
  "LAN/Internet": "#8b5cf6",
};

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export default function QuizApp() {
  const [screen, setScreen] = useState("home");
  const [activeExam, setActiveExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [reviewQ, setReviewQ] = useState(0);

  const startExam = useCallback((exam) => {
    setActiveExam(exam);
    setAnswers({});
    setCurrentQ(0);
    setTimeLeft(60 * 60);
    setSubmitted(false);
    setShowReview(false);
    setScreen("quiz");
  }, []);

  useEffect(() => {
    if (screen !== "quiz" || submitted) return;
    const t = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(t); handleSubmit(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [screen, submitted]);

  const handleSubmit = useCallback(() => setSubmitted(true), []);

  const score = activeExam ? activeExam.questions.reduce((acc, q, i) => acc + (answers[i] === q.correctShuffled ? 1 : 0), 0) : 0;
  const pct = activeExam ? Math.round((score / activeExam.questions.length) * 100) : 0;

  const q = activeExam?.questions[currentQ];
  const answered = activeExam ? Object.keys(answers).length : 0;

  if (screen === "home") {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", fontFamily: "'Segoe UI', sans-serif" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>📚</div>
          <h1 style={{ color: "#fff", fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: -1 }}>Trắc Nghiệm Tin Học</h1>
          <p style={{ color: "#a5b4fc", margin: "8px 0 0", fontSize: 16 }}>{ALL_QUESTIONS.length} câu hỏi · Mỗi đề 80 câu · 60 phút</p>
        </div>

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", maxWidth: 900 }}>
          {EXAMS.map(exam => (
            <div key={exam.id} onClick={() => startExam(exam)} style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: "32px 40px", cursor: "pointer", transition: "all 0.2s", minWidth: 220, textAlign: "center" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.14)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{["📝", "📋", "✏️"][exam.id - 1]}</div>
              <div style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>{exam.title}</div>
              <div style={{ color: "#a5b4fc", fontSize: 14, marginTop: 6 }}>80 câu hỏi ngẫu nhiên</div>
              <div style={{ marginTop: 20, background: "linear-gradient(90deg, #6366f1, #8b5cf6)", color: "#fff", borderRadius: 10, padding: "10px 24px", fontWeight: 700, fontSize: 15 }}>Bắt đầu thi →</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          {Object.entries(CAT_COLORS).map(([cat, color]) => (
            <span key={cat} style={{ background: color + "33", border: `1px solid ${color}66`, color: color, borderRadius: 20, padding: "4px 14px", fontSize: 13, fontWeight: 600 }}>{cat}</span>
          ))}
        </div>
      </div>
    );
  }

  if (submitted && !showReview) {
    const pass = pct >= 50;
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Segoe UI', sans-serif" }}>
        <div style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 24, padding: "48px 56px", textAlign: "center", maxWidth: 480, width: "100%" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>{pct >= 80 ? "🏆" : pct >= 50 ? "✅" : "📉"}</div>
          <h2 style={{ color: "#fff", fontSize: 28, margin: 0, fontWeight: 800 }}>Kết quả thi</h2>
          <p style={{ color: "#a5b4fc", margin: "6px 0 24px" }}>{activeExam.title} — {activeExam.questions.length} câu</p>

          <div style={{ background: pass ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)", border: `2px solid ${pass ? "#10b981" : "#ef4444"}`, borderRadius: 16, padding: "24px 32px", marginBottom: 24 }}>
            <div style={{ color: pass ? "#10b981" : "#ef4444", fontSize: 52, fontWeight: 900 }}>{score}/{activeExam.questions.length}</div>
            <div style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>{pct}%</div>
            <div style={{ color: pass ? "#6ee7b7" : "#fca5a5", fontSize: 15, marginTop: 4 }}>{pass ? "ĐẠT ✓" : "CHƯA ĐẠT ✗"}</div>
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setShowReview(true)} style={{ background: "rgba(99,102,241,0.3)", border: "1px solid #6366f1", color: "#a5b4fc", borderRadius: 12, padding: "12px 24px", cursor: "pointer", fontWeight: 700, fontSize: 15 }}>Xem lại đáp án</button>
            <button onClick={() => setScreen("home")} style={{ background: "linear-gradient(90deg,#6366f1,#8b5cf6)", border: "none", color: "#fff", borderRadius: 12, padding: "12px 24px", cursor: "pointer", fontWeight: 700, fontSize: 15 }}>Về trang chủ</button>
          </div>
        </div>
      </div>
    );
  }

  if (submitted && showReview) {
    const rq = activeExam.questions[reviewQ];
    const userAns = answers[reviewQ];
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", fontFamily: "'Segoe UI', sans-serif", padding: 0 }}>
        <div style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <button onClick={() => setShowReview(false)} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.3)", color: "#a5b4fc", borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontSize: 14 }}>← Kết quả</button>
          <span style={{ color: "#fff", fontWeight: 700 }}>Xem lại — Câu {reviewQ + 1}/{activeExam.questions.length}</span>
          <span style={{ color: "#10b981", fontWeight: 700 }}>{score}/{activeExam.questions.length} đúng</span>
        </div>

        <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 24px" }}>
          <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 20, padding: "28px 32px", marginBottom: 20 }}>
            <span style={{ background: CAT_COLORS[rq.cat] + "33", color: CAT_COLORS[rq.cat], borderRadius: 20, padding: "3px 12px", fontSize: 13, fontWeight: 600 }}>{rq.cat}</span>
            <p style={{ color: "#fff", fontSize: 18, fontWeight: 600, marginTop: 16, lineHeight: 1.6 }}>{reviewQ + 1}. {rq.q}</p>
            {rq.shuffledOpts.map((opt, i) => {
              const isCorrect = i === rq.correctShuffled;
              const isUser = i === userAns;
              let bg = "rgba(255,255,255,0.05)";
              let border = "1px solid rgba(255,255,255,0.1)";
              let color = "#cbd5e1";
              if (isCorrect) { bg = "rgba(16,185,129,0.2)"; border = "1px solid #10b981"; color = "#6ee7b7"; }
              else if (isUser && !isCorrect) { bg = "rgba(239,68,68,0.2)"; border = "1px solid #ef4444"; color = "#fca5a5"; }
              return (
                <div key={i} style={{ background: bg, border, borderRadius: 12, padding: "14px 18px", marginTop: 10, color, fontSize: 15, display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{["A", "B", "C", "D"][i]}.</span>
                  <span>{opt}</span>
                  {isCorrect && <span style={{ marginLeft: "auto", fontSize: 20 }}>✅</span>}
                  {isUser && !isCorrect && <span style={{ marginLeft: "auto", fontSize: 20 }}>❌</span>}
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button onClick={() => setReviewQ(Math.max(0, reviewQ - 1))} disabled={reviewQ === 0} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", borderRadius: 12, padding: "12px 28px", cursor: reviewQ === 0 ? "not-allowed" : "pointer", opacity: reviewQ === 0 ? 0.4 : 1, fontWeight: 700 }}>◀ Trước</button>
            <button onClick={() => setReviewQ(Math.min(activeExam.questions.length - 1, reviewQ + 1))} disabled={reviewQ === activeExam.questions.length - 1} style={{ background: "linear-gradient(90deg,#6366f1,#8b5cf6)", border: "none", color: "#fff", borderRadius: 12, padding: "12px 28px", cursor: reviewQ === activeExam.questions.length - 1 ? "not-allowed" : "pointer", opacity: reviewQ === activeExam.questions.length - 1 ? 0.4 : 1, fontWeight: 700 }}>Tiếp ▶</button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz screen
  const pctTime = (timeLeft / 3600) * 100;
  const timeColor = timeLeft < 300 ? "#ef4444" : timeLeft < 600 ? "#f59e0b" : "#10b981";

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(12px)", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", position: "sticky", top: 0, zIndex: 10 }}>
        <div>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 17 }}>{activeExam.title}</span>
          <span style={{ color: "#a5b4fc", fontSize: 14, marginLeft: 10 }}>Câu {currentQ + 1}/{activeExam.questions.length}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: "#a5b4fc", fontSize: 14 }}>{answered}/{activeExam.questions.length} đã làm</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18 }}>⏱️</span>
            <span style={{ color: timeColor, fontWeight: 800, fontSize: 18, fontVariantNumeric: "tabular-nums" }}>{formatTime(timeLeft)}</span>
          </div>
          <button onClick={handleSubmit} style={{ background: "linear-gradient(90deg,#6366f1,#8b5cf6)", border: "none", color: "#fff", borderRadius: 10, padding: "9px 20px", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>Nộp bài</button>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 4, background: "rgba(255,255,255,0.1)" }}>
        <div style={{ height: "100%", width: `${(answered / activeExam.questions.length) * 100}%`, background: "linear-gradient(90deg,#6366f1,#8b5cf6)", transition: "width 0.3s" }} />
      </div>

      <div style={{ display: "flex", maxWidth: 1100, margin: "0 auto", padding: "24px 16px", gap: 24 }}>
        {/* Question */}
        <div style={{ flex: 1 }}>
          <div style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 20, padding: "28px 32px" }}>
            <span style={{ background: CAT_COLORS[q.cat] + "33", color: CAT_COLORS[q.cat], borderRadius: 20, padding: "3px 14px", fontSize: 13, fontWeight: 600 }}>{q.cat}</span>
            <p style={{ color: "#fff", fontSize: 19, fontWeight: 600, lineHeight: 1.7, marginTop: 18 }}>{currentQ + 1}. {q.q}</p>
            {q.shuffledOpts.map((opt, i) => {
              const selected = answers[currentQ] === i;
              return (
                <div key={i} onClick={() => { if (!submitted) setAnswers(prev => ({ ...prev, [currentQ]: i })); }}
                  style={{ background: selected ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.05)", border: selected ? "2px solid #6366f1" : "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "16px 20px", marginTop: 12, cursor: "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 14 }}
                  onMouseEnter={e => { if (!selected) e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                  onMouseLeave={e => { if (!selected) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}>
                  <span style={{ width: 32, height: 32, borderRadius: "50%", background: selected ? "#6366f1" : "rgba(255,255,255,0.1)", color: selected ? "#fff" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>{["A", "B", "C", "D"][i]}</span>
                  <span style={{ color: selected ? "#e0e7ff" : "#cbd5e1", fontSize: 15, lineHeight: 1.5 }}>{opt}</span>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 20, justifyContent: "space-between" }}>
            <button onClick={() => setCurrentQ(Math.max(0, currentQ - 1))} disabled={currentQ === 0} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", borderRadius: 12, padding: "12px 28px", cursor: currentQ === 0 ? "not-allowed" : "pointer", opacity: currentQ === 0 ? 0.4 : 1, fontWeight: 700 }}>◀ Trước</button>
            <button onClick={() => setCurrentQ(Math.min(activeExam.questions.length - 1, currentQ + 1))} disabled={currentQ === activeExam.questions.length - 1} style={{ background: "linear-gradient(90deg,#6366f1,#8b5cf6)", border: "none", color: "#fff", borderRadius: 12, padding: "12px 28px", cursor: currentQ === activeExam.questions.length - 1 ? "not-allowed" : "pointer", opacity: currentQ === activeExam.questions.length - 1 ? 0.4 : 1, fontWeight: 700 }}>Tiếp ▶</button>
          </div>
        </div>

        {/* Navigator */}
        <div style={{ width: 220, flexShrink: 0 }}>
          <div style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: 16 }}>
            <p style={{ color: "#a5b4fc", fontSize: 13, fontWeight: 700, margin: "0 0 12px", textTransform: "uppercase", letterSpacing: 1 }}>Bảng câu hỏi</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
              {activeExam.questions.map((_, i) => {
                const isCurrent = i === currentQ;
                const isDone = answers[i] !== undefined;
                return (
                  <button key={i} onClick={() => setCurrentQ(i)} style={{ aspectRatio: "1", borderRadius: 8, border: isCurrent ? "2px solid #6366f1" : isDone ? "1px solid #10b98166" : "1px solid rgba(255,255,255,0.1)", background: isCurrent ? "#6366f1" : isDone ? "rgba(16,185,129,0.25)" : "rgba(255,255,255,0.05)", color: isCurrent ? "#fff" : isDone ? "#6ee7b7" : "#94a3b8", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <div style={{ marginTop: 16, borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 12 }}>
              {[{ label: "Đang xem", color: "#6366f1" }, { label: "Đã làm", color: "#10b981" }, { label: "Chưa làm", color: "#475569" }].map(({ label, color }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: color }} />
                  <span style={{ color: "#94a3b8", fontSize: 12 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
