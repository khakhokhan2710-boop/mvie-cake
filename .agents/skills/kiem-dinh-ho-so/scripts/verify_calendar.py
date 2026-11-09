#!/usr/bin/env python3
"""
Kiểm tra lịch thứ trong tuần cho các giao dịch nhận lương.
QUY TẮC BẤT DI BẤT DỊCH: Tuyệt đối né Thứ 7 và Chủ Nhật (100% ngày làm việc hành chính).
"""
import sys
import datetime

THU_MAP = {
    0: 'Thứ Hai',
    1: 'Thứ Ba',
    2: 'Thứ Tư',
    3: 'Thứ Năm',
    4: 'Thứ Sáu',
    5: 'Thứ Bảy',
    6: 'Chủ Nhật'
}

def verify_date(date_str):
    # Formats supported: DD/MM/YYYY or DD-MM-YYYY
    clean = date_str.strip().split()[0]
    for fmt in ('%d/%m/%Y', '%d-%m-%Y'):
        try:
            dt = datetime.datetime.strptime(clean, fmt)
            weekday = dt.weekday()
            thu = THU_MAP[weekday]
            is_weekend = weekday in (5, 6)
            return {
                'date': date_str,
                'parsed': dt.strftime('%d/%m/%Y'),
                'weekday': thu,
                'valid': not is_weekend,
                'note': 'HỢP LỆ (Ngày làm việc)' if not is_weekend else 'VI PHẠM (Dính cuối tuần!)'
            }
        except ValueError:
            continue
    return {'date': date_str, 'valid': False, 'note': 'Sai định dạng ngày'}

def main():
    if len(sys.argv) < 2:
        print("Usage: verify_calendar.py <date1> [date2] ...")
        sys.exit(1)
    
    print(f"{'NGÀY':<15} | {'THỨ TRONG TUẦN':<15} | {'TRẠNG THÁI':<25}")
    print("-" * 60)
    all_valid = True
    for arg in sys.argv[1:]:
        res = verify_date(arg)
        if not res.get('valid'):
            all_valid = False
        print(f"{res['date']:<15} | {res.get('weekday', 'N/A'):<15} | {res['note']:<25}")
    
    if not all_valid:
        print("\n⚠️ CẢNH BÁO: Phát hiện ngày rơi vào Thứ Bảy hoặc Chủ Nhật! Cần điều chỉnh về Thứ Sáu trước đó.")
        sys.exit(1)
    else:
        print("\n✅ TẤT CẢ NGÀY ĐỀU LÀ NGÀY HÀNH CHÍNH (NÉ T7 & CN 100%)!")

if __name__ == '__main__':
    main()
